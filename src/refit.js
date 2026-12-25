// Typing over a text that has line breaks and spaces in it, which only stand in the HTML and are not seen.
const SPACE = /[ \t\n\f\r]/
/** The text as it is seen, without the spaces and line breaks that only stand in the HTML. */
export const seen = text => text.replace(/[ \t\n\f\r]+/g, ' ').replace(/^ | $/g, '')
/** `typed` instead of what is seen of `was`: the same change in the text itself, with its spaces and line breaks as they were. */
export function refit(was, typed) {
  const now = seen(was); if (now === was || was === typed) return typed
  typed = seen(typed)
  const lead = /^[ \t\n\f\r]*/.exec(was)[0].length, at = []; let i = lead
  for (const c of now) { for (let n = 0; n < c.length; n++) at.push(i++); if (c === ' ') while (SPACE.test(was[i] ?? '')) i++ }
  at.push(was.length - (/[ \t\n\f\r]*$/.exec(was)[0].length)); let s = 0, e = 0
  while (s < now.length && s < typed.length && now[s] === typed[s]) s++
  while (e < now.length - s && e < typed.length - s && now[now.length - 1 - e] === typed[typed.length - 1 - e]) e++
  return was.slice(0, s ? at[s - 1] + 1 : lead) + (s && now[s - 1] === ' ' ? was.slice(at[s - 1] + 1, at[s]) : '') + typed.slice(s, typed.length - e) + was.slice(at[now.length - e])
}
