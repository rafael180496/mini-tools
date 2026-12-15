// Qué sentencia está tocando el cursor.
//
// **Para qué.** Explain y Explain Analyze mandaban el archivo ENTERO. En una
// consola de trabajo real eso casi nunca es lo que uno quiere: la pestaña tiene
// diez consultas guardadas de la sesión y lo que se está mirando es una. El
// planner, encima, recibe el script completo y devuelve el plan de la última —
// así que el plan que se leía ni siquiera era el de la consulta que uno tenía
// bajo el cursor.
//
// **Cómo se decide el objetivo**, en este orden:
//   1. Lo que esté seleccionado, si hay algo. Una selección explícita es la
//      instrucción más clara que puede dar el usuario.
//   2. La sentencia donde está el cursor, delimitada por `;`.
//
// **Por qué no alcanza con partir por `;` a lo bruto.** Un punto y coma dentro
// de una cadena (`WHERE nota = 'a;b'`) o dentro de un comentario no termina
// nada, y cortar ahí parte la consulta al medio y produce un error de sintaxis
// que no está en el texto que el usuario escribió. Este recorrido saltea
// cadenas, identificadores citados y las dos formas de comentario.
//
// Lo que NO cubre, a propósito: los bloques PL/SQL, donde el `;` es parte del
// cuerpo y el separador real es el `/` de SQL*Plus. Partirlos bien es trabajo
// del separador del backend (backend/query/splitter.go), que ya lo hace para
// EJECUTAR. Acá, si el cursor cae en un bloque, se manda el pedazo que sale —
// y para eso está la regla 1: seleccionar a mano manda siempre.

export interface StatementSpan {
    text: string
    from: number
    to: number
}

// statementAt devuelve la sentencia que contiene `pos`.
export function statementAt(doc: string, pos: number): StatementSpan {
    // Cortes: la posición justo después de cada `;` que separa de verdad.
    const cuts: number[] = [0]

    let i = 0
    let quote: string | null = null
    while (i < doc.length) {
        const c = doc[i]

        if (quote) {
            // `''` adentro de una cadena es una comilla escapada, no el final:
            // tratarla como cierre invertiría el estado y todo lo que sigue se
            // leería al revés.
            if (c === quote && doc[i + 1] === quote) {
                i += 2
                continue
            }
            if (c === quote) quote = null
            i++
            continue
        }

        if (c === '-' && doc[i + 1] === '-') {
            const nl = doc.indexOf('\n', i)
            i = nl < 0 ? doc.length : nl
            continue
        }
        if (c === '/' && doc[i + 1] === '*') {
            const end = doc.indexOf('*/', i + 2)
            i = end < 0 ? doc.length : end + 2
            continue
        }
        if (c === "'" || c === '"' || c === '`') {
            quote = c
            i++
            continue
        }
        if (c === ';') {
            cuts.push(i + 1)
        }
        i++
    }
    cuts.push(doc.length)

    // El tramo que contiene el cursor. El `<=` del final es lo que hace que el
    // cursor pegado al `;` cuente como la sentencia que acaba de terminar y no
    // como la siguiente, que todavía está vacía.
    for (let n = 0; n < cuts.length - 1; n++) {
        const from = cuts[n]
        const to = cuts[n + 1]
        if (pos >= from && pos <= to) {
            const text = doc.slice(from, to)
            // Un tramo en blanco —el cursor quedó en las líneas vacías después
            // del último `;`— no es una sentencia: se usa la anterior, que es
            // lo que la persona acaba de escribir.
            if (text.trim()) return {text, from, to}
            if (n > 0) {
                const prevFrom = cuts[n - 1]
                return {text: doc.slice(prevFrom, from), from: prevFrom, to: from}
            }
            return {text, from, to}
        }
    }

    return {text: doc, from: 0, to: doc.length}
}

// --- Qué ejecuta Ctrl/Cmd+Enter sin selección -------------------------------
//
// `statementAt` solo mira los `;`. En una consola de trabajo eso no alcanza:
// lo normal es tener una consulta debajo de otra, separadas por un renglón en
// blanco y SIN punto y coma — y entonces el tramo entre dos `;` se traga tres
// consultas. Antes, para no caer en eso, Ctrl+Enter mandaba solo el RENGLÓN del
// cursor, y una consulta escrita en dos renglones fallaba (Oracle recibía
// `FROM tabla` y contestaba ORA-00900).
//
// `sqlTargetAt` decide como DataGrip:
//   1. Un bloque PL/SQL (DECLARE/BEGIN/CREATE PROCEDURE…) se manda entero,
//      hasta su `/` o su `END;` de columna 0 — sus `;` y renglones en blanco
//      son parte del cuerpo.
//   2. Si no, la sentencia es el tramo entre `;` RECORTADO al párrafo (los
//      renglones no vacíos contiguos) que contiene el cursor.
//   3. Con el cursor en un renglón vacío (o en el `/`), se usa la sentencia de
//      arriba: es la que se acaba de escribir.
//
// Una selección sigue mandando siempre: eso lo resuelve quien llama.

const BLANK_LINE = /^\s*$/
const SLASH_LINE = /^\s*\/\s*$/
// `BEGIN;` (Postgres), `BEGIN TRANSACTION`/`TRAN`/`WORK`/`TRY` y `DECLARE @x`
// (SQL Server) NO abren un bloque: son sentencias sueltas. Tomarlos como
// apertura mandaba desde ahí hasta el final del archivo.
const PLSQL_OPENER =
    /^\s*(?:DECLARE\b(?!\s*@)|BEGIN\b(?!\s*;|\s+(?:TRAN|TRANSACTION|WORK|TRY|CATCH|DISTRIBUTED)\b)|CREATE\s+(?:OR\s+REPLACE\s+)?(?:(?:NON)?EDITIONABLE\s+)?(?:PROCEDURE|FUNCTION|PACKAGE|TRIGGER|TYPE)\b)/i
// El END que cierra un bloque de nivel superior: en columna 0. Los END de
// bloques anidados, IF y LOOP van sangrados en cualquier script legible.
const TOP_LEVEL_END = /^END\b[^;]*;\s*$/i

export function sqlTargetAt(doc: string, pos: number): StatementSpan {
    const lines = doc.split('\n')
    const starts: number[] = []
    let acc = 0
    for (const l of lines) {
        starts.push(acc)
        acc += l.length + 1
    }
    const lineEnd = (i: number) => starts[i] + lines[i].length
    const isGap = (i: number) => BLANK_LINE.test(lines[i]) || SLASH_LINE.test(lines[i])

    let cur = 0
    while (cur + 1 < lines.length && starts[cur + 1] <= pos) cur++

    // 3. Renglón vacío: la sentencia de arriba; si no hay, la de abajo.
    let at = pos
    if (isGap(cur)) {
        let k = cur - 1
        while (k >= 0 && isGap(k)) k--
        if (k >= 0) {
            cur = k
            at = lineEnd(k)
        } else {
            k = cur + 1
            while (k < lines.length && isGap(k)) k++
            if (k >= lines.length) return {text: '', from: pos, to: pos}
            cur = k
            at = starts[k]
        }
    }

    // 1. ¿Dentro de un bloque PL/SQL? Se sube hasta un `/` o el END de un
    // bloque anterior, quedándose con la apertura más alta encontrada (un
    // BEGIN dentro de un DECLARE pertenece al DECLARE).
    let opener = -1
    for (let i = cur; i >= 0; i--) {
        if (i < cur && (SLASH_LINE.test(lines[i]) || TOP_LEVEL_END.test(lines[i]))) break
        if (PLSQL_OPENER.test(lines[i])) opener = i
    }
    if (opener >= 0) {
        // Sin terminador (`/` o `END;` de columna 0) no es un bloque que se
        // pueda delimitar: se cae al párrafo en vez de mandar hasta el final.
        let end = -1
        for (let i = cur; i < lines.length; i++) {
            if (SLASH_LINE.test(lines[i])) {
                end = i - 1
                break
            }
            if (TOP_LEVEL_END.test(lines[i])) {
                end = i
                break
            }
        }
        if (end >= 0) return trimSpan(doc, starts[opener], lineEnd(Math.max(end, opener)))
    }

    // 2. Tramo entre `;`, recortado al párrafo.
    let paraFrom = cur
    while (paraFrom > 0 && !isGap(paraFrom - 1)) paraFrom--
    let paraTo = cur
    while (paraTo + 1 < lines.length && !isGap(paraTo + 1)) paraTo++

    const span = statementAt(doc, at)
    let from = Math.max(span.from, starts[paraFrom])
    let to = Math.min(span.to, lineEnd(paraTo))
    if (from >= to) {
        from = starts[paraFrom]
        to = lineEnd(paraTo)
    }
    return trimSpan(doc, from, to)
}

function trimSpan(doc: string, from: number, to: number): StatementSpan {
    while (from < to && /\s/.test(doc[from])) from++
    while (to > from && /\s/.test(doc[to - 1])) to--
    return {text: doc.slice(from, to), from, to}
}
