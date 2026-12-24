// What a refused date edit says, and that the date it suggests really can be typed.
process.env.TZ = 'UTC'
import { test } from 'node:test'
import assert from 'node:assert/strict'
const { run } = await import('../src/core.js')

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a.map(String)) }); return out }
const edit = (src, i, to) => { const p = run(src); return p.edit(i, to) }
const allows = (name, src, i, to) => test(name, () => { const r = edit(src, i, to); assert.ok(r.ok, r.reason); assert.equal(plain(r.source)[i], String(to)) })
const refuses = (name, src, i, to, says) => test(name, () => { const r = edit(src, i, to); assert.equal(r.ok, false); assert.equal(r.kind, 'date'); assert.match(r.reason, says); assert.equal(r.source, src) })

const party = 'const party = new Date("14 March 2026 18:30 UTC");\nconsole.log(party.toDateString());\nconsole.log(party.toISOString());\nconsole.log(party.toLocaleTimeString("en-US"));\nconsole.log(party.getDate());\nconsole.log(party.getMonth());\nconsole.log(party.toUTCString());'

test('a day whose weekday was left behind: the text to type is given, and it works', () => {
  const r = edit(party, 0, 'Sat Mar 15 2026'); assert.equal(r.kind, 'date')
  const say = r.reason.match(/reads “([^”]*)” here, so type that instead/)?.[1]; assert.equal(say, 'Sun Mar 15 2026')
  const s = edit(party, 0, say); assert.ok(s.ok, s.reason); assert.equal(plain(s.source)[0], say)
})
refuses('another year, same weekday', party, 0, 'Sat Mar 14 2027', /Its parts have to agree\. A date like that reads “Sun Mar 14 2027”/)
refuses('another weekday: the nearest one', party, 0, 'Mon Mar 14 2026', /reads “Mon Mar 16 2026”/)
refuses('a weekday nobody has', party, 0, 'Zebra Mar 14 2026', /“Zebra” is not a day of the week/)
refuses('a month nobody has', party, 0, 'Sat Zeb 14 2026', /“Zeb” is not a month/)
refuses('written without its zero', party, 5, 'Mon, 2 Mar 2026 18:30:00 GMT', /reads “Mon, 02 Mar 2026 18:30:00 GMT”/)
refuses('month 13', party, 1, '2026-13-14T18:30:00.000Z', /the month, which goes from 1 to 12/)
refuses('hour 24', party, 1, '2026-03-14T24:30:00.000Z', /the hour, which goes from 0 to 23/)
refuses('60 seconds', party, 1, '2026-03-14T18:30:60.000Z', /the seconds, which go from 0 to 59/)
refuses('hour 13 with PM', party, 2, '13:30:00 PM', /the hour, which goes from 1 to 12/)
refuses('day 38', party, 3, 38, /the day of the month, which goes from 1 to 31/)
refuses('a month counted from 0', party, 4, 12, /the month, which goes from 0 to 11/)
refuses('the time zone', party, 5, 'Sat, 14 Mar 2026 18:30:00 XYZ', /“GMT” is not the day, the month or any other part/)
refuses('less than the program writes', party, 1, '2026-03-14T18:30Z', /always written like “2026-03-14T18:30:00\.000Z”/)
refuses('30 February', 'const d = new Date(2026, 1, 14);\nconsole.log(d.toLocaleDateString("en-US"));', 0, '2/30/2026', /That month has only 28 days/)
refuses('a changed month that is too short', 'const d = new Date(2026, 0, 14);\nconsole.log(d.toLocaleDateString("en-US"));', 0, '4/31/2026', /That month has no day 31/)

allows('month and year', party, 0, 'Thu May 14 2026')
allows('the hour', party, 2, '7:30:00 PM')
allows('AM and PM', party, 2, '6:30:00 AM')
allows('seconds in a time written without them', party, 1, '2026-03-14T18:30:07.000Z')
allows('a time zone with one digit', 'const d = new Date("December 31, 1999, 23:15:30 GMT-3:00");\nconsole.log(d.getUTCFullYear());', 0, 2002)
allows('a year written with two digits', 'const d = new Date("July 4, 76 10:00");\nconsole.log(d.getFullYear());', 0, 2076)

const months = 'const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];\nconst now = new Date();\nconsole.log(M[now.getMonth()] + " " + now.getFullYear());'
refuses('today: month and year at once', months, 0, 'May 2031', /current date and time, `new Date\(\)` \(line 2\)/)
refuses('today: a month that is in the list already', months, 0, 'May 2026', /current date and time/)
test('today: another word for a month', () => { const r = edit(months, 0, 'Jen 2026'); assert.ok(r.ok, r.reason); assert.match(r.source, /\["Jen", "Feb"/) })
refuses('a clock, with its zero', 'let h = new Date().getHours();\nh = h < 10 ? "0" + h : h;\nconsole.log(h + ":00");', 0, '9:00', /current date and time/)
