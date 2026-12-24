// A project is kept as one long text: every file after a line that says its name. Whoever works on the text needs to know
// nothing of files, and this finds out again which one a place is in. See project.js.
const MARK = '\u0000\u0001'
/** Between two files. Two line breaks, and nothing that a person types. */
export const heading = name => `\n${MARK}${name}${MARK}\n`
const HEAD = /\n\u0000\u0001([^\u0000]*)\u0000\u0001\n/g

/** All files in the text, in order: [{ name, start, end }]. */
export function split(text) {
  const out = []
  for (const m of text.matchAll(HEAD)) { if (out.length) out[out.length - 1].end = m.index; out.push({ name: m[1], start: m.index + m[0].length, end: text.length }) }
  return out
}
/** Where a place is: { file, from }, `file` undefined when the text is just one program. */
export function fileAt(text, at) {
  const e = text.lastIndexOf(MARK + '\n', at - 1), s = e < 0 ? -1 : text.lastIndexOf(MARK, e - 1)
  return s < 0 ? { from: 0 } : { file: text.slice(s + 2, e), from: e + 3 }
}
/** `line 3`, or `line 3 of data.js`. */
export const onLine = w => `line ${w.line}${w.file ? ' of ' + w.file.replace(/^(.*\/)?node_modules\//, '') : ''}`
