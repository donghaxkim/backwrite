import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
import { respell } from '../src/datesolve.js'

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
/** Run in several time zones: Toronto has daylight saving, UTC has none, Kolkata is half an hour off. */
const zones = f => { const was = process.env.TZ; try { for (const z of ['America/Toronto', 'UTC', 'Asia/Kolkata']) { process.env.TZ = z; f(z) } } finally { if (was === undefined) delete process.env.TZ; else process.env.TZ = was } }
const edits = (name, src, value, expect) => test(name, () => zones(z => {
  const p = run(src); assert.equal(p.mismatch(), null, z)
  const r = p.edit(0, value); assert.ok(r.ok, z + ': ' + r.reason)
  for (const e of [].concat(expect)) assert.ok(r.source.includes(e), z + '\n' + r.source)
  assert.equal(String(plain(r.source)[0]), String(value), z)
}))
const refuses = (name, src, value, says, kind = 'date') => test(name, () => zones(z => { const r = run(src).edit(0, value); assert.equal(r.ok, false, z + '\n' + r.source); assert.equal(r.kind, kind, r.reason); assert.match(r.reason, says) }))

const due = 'const start = new Date(2026, 0, 15);\nconst days = 30;\nconst due = new Date(start);\ndue.setDate(due.getDate() + days);\nconst pad = n => String(n).padStart(2, "0");\n'
const iso = 'console.log(`${due.getFullYear()}-${pad(due.getMonth() + 1)}-${pad(due.getDate())}`);'
edits('the day of a text made of three parts', due + iso, '2026-02-15', 'days = 31')
edits('two parts at once, when one number moves both', due + iso, '2026-03-02', 'days = 46')
edits('days between two dates', due + 'console.log(Math.round((due - start) / 86400000) + " days");', '45 days', 'days = 45')
edits('days between, over a clock change', due + 'console.log(Math.round((due - start) / 86400000));', 120, 'days = 120')
test('a copy moves without its original', () => zones(() => { const r = run(due + 'console.log(start.getDate() + " to " + due.getDate());').edit(0, '15 to 17'); assert.ok(r.ok, r.reason); assert.match(r.source, /days = 33/); assert.equal(plain(r.source)[0], '15 to 17') }))
edits('a two digit month becomes one digit', 'const d = new Date(2025, 10, 5);\nconst p = n => String(n).padStart(2, "0");\nconsole.log(p(d.getDate()) + "." + p(d.getMonth() + 1));', '05.03', '2025, 2, 5')

edits('date text: the day', 'const d = new Date("2026-03-14");\nconsole.log(d.toISOString().slice(0, 10));', '2026-03-05', '"2026-03-05"')
edits('date text: every part at once', 'const d = new Date("2026-03-14");\nconsole.log(d.toISOString().slice(0, 10));', '2027-11-02', '"2027-11-02"')
edits('date text: the time', 'const d = new Date("2026-03-14T09:30");\nconsole.log(d.toLocaleString("en-GB"));', '14/03/2026, 14:45:00', '"2026-03-14T14:45"')
edits('date text: an offset is kept', 'const d = new Date("2026-03-14T22:30:00-05:00");\nconsole.log(d.toISOString());', '2026-03-16T03:30:00.000Z', '"2026-03-15T22:30:00-05:00"')
edits('date text: words', 'const d = new Date("March 14, 2026");\nconsole.log(d.toDateString());', 'Thu Apr 02 2026', '"April 2, 2026"')
edits('date text split into numbers', 'const [y, m, d] = "2026-03-14".split("-").map(Number);\nconsole.log(new Date(y, m - 1, d).toDateString());', 'Sun Mar 08 2026', '"2026-03-08"')
edits('date text in a list, through a formatter', 'const f = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });\nconst list = [{ due: "2026-05-01T12:00" }, { due: "2026-06-01T12:00" }];\nlist.map(x => new Date(x.due)).forEach(d => console.log(f.format(d)));', 'May 9, 2026', '{ due: "2026-05-09T12:00" }')
edits('the source of a later date, not the 24 * 60 formula', 'const d = new Date(new Date("2026-03-20T12:00").getTime() + 24 * 60 * 60 * 1000);\nconsole.log(d.toDateString());', 'Mon Mar 23 2026', '"2026-03-22T12:00"')
test('respell keeps the style, or gives up', () => { const to = +new Date(2026, 3, 2); assert.equal(respell('3/14/2026', to), '4/2/2026'); assert.equal(respell('14 Mar 2026', to), '2 Apr 2026'); assert.equal(respell('2026-03-14', to + 1), null) })

edits('a timestamp keeps the time of day', 'const t = 1773496800000;\nconsole.log(new Date(t).toUTCString());', 'Mon, 16 Mar 2026 14:00:00 GMT', String(1773496800000 + 2 * 864e5))
edits('Date.UTC and days in milliseconds', 'const a = Date.UTC(2026, 2, 1), n = 20;\nconsole.log(new Date(a + n * 86400000).toISOString().slice(0, 10));', '2026-03-28', 'n = 27')
edits('Date.parse', 'const a = Date.parse("2026-03-01T00:00:00Z");\nconsole.log(new Date(a).toISOString());', '2026-03-04T00:00:00.000Z', '"2026-03-04T00:00:00Z"')
edits('toLocaleDateString', 'const d = new Date(2026, 0, 5);\nconsole.log("On " + d.toLocaleDateString("en-US"));', 'On 1/6/2026', '2026, 0, 6')
edits('the year', 'const d = new Date(2026, 0, 5);\nconsole.log(d.getFullYear());', 2031, '2031, 0, 5')
edits('minutes added', 'const d = new Date(2026, 0, 5, 9, 0), mins = 90;\nd.setMinutes(d.getMinutes() + mins);\nconst p = n => String(n).padStart(2, "0");\nconsole.log(p(d.getHours()) + ":" + p(d.getMinutes()));', '10:45', 'mins = 105')
edits('a year read twice', 'const born = new Date("1990-05-17T12:00"), on = new Date("2026-05-17T12:00");\nconsole.log(on.getFullYear() - born.getFullYear());', 40, '-05-17T12:00')

edits('days between two dates written as text', 'const a = new Date("2026-03-01"), b = new Date("2026-03-20");\nconsole.log(`${(b - a) / 86400000} days left`);', '30 days left', 'b = new Date("2026-03-31")')
edits('a timestamp from date text', 'const b = new Date("2034-10-14T00:00:00Z");\nconsole.log(+b);', Date.UTC(2034, 9, 20), '"2034-10-20T00:00:00Z"')
const week = 'const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];\nconst d = new Date(2026, 0, 15);\n'
edits('weekday and day together move the date', week + 'console.log(`${names[d.getDay()]} ${d.getDate()}`);', 'Fri 16', '2026, 0, 16')
edits('another weekday moves the date, not the list of names', week + 'console.log(names[d.getDay()]);', 'Fri', '2026, 0, 16')
edits('a new word renames the entry', week + 'console.log(names[d.getDay()] + " " + d.getDate());', 'Thurs 15', '"Thurs"')
edits('a month name moves the date', 'const names = ["Jan", "Feb", "Mar"];\nconst d = new Date(2026, 0, 15);\nconsole.log(names[d.getMonth()] + " " + d.getDate());', 'Mar 15', '2026, 2, 15')
edits('the text around a date', 'const d = new Date(2026, 0, 5);\nconsole.log("On " + d.toDateString());', 'By Mon Jan 05 2026', '"By "')

refuses('a weekday that does not fit the day', week + 'console.log(d.toDateString());', 'Fri Jan 15 2026', /comes from a date, `new Date\(2026, 0, 15\)` \(line 2\).*have to agree/)
refuses('a day that does not exist', 'const d = new Date("2026-02-14");\nconsole.log(d.toISOString().slice(0, 10));', '2026-02-31', /have to agree/)
refuses('day and month written as separate numbers', 'const d = new Date(2026, 0, 15);\nconsole.log(d.toLocaleDateString("en-US"));', '3/20/2026', /more than one part/)
refuses('a year from the clock is not faked with month 12', 'const d = new Date(new Date().getFullYear(), 0, 15);\nconsole.log(d.toDateString());', 'Fri Jan 15 2027', /current date and time/)
refuses('days after today', 'const n = 5;\nconst d = new Date();\nd.setDate(d.getDate() + n);\nconsole.log(d.toDateString());', 'Sun Jan 11 2026', /current date and time, `new Date\(\)`/)
refuses('days after Date.now()', 'const n = 5;\nconst d = new Date(Date.now() + n * 86400000);\nconsole.log(d.toISOString().slice(0, 10));', '2026-01-08', /current date and time, `Date\.now\(\)`/)
refuses('a countdown', 'const d = new Date("2026-05-17T00:00:00Z");\nconsole.log(Math.ceil((d - Date.now()) / 86400000));', 40, /current date and time/)
refuses('years until a date', 'const d = new Date(2030, 4, 17);\nconsole.log(d.getFullYear() - new Date().getFullYear());', 9, /current date and time/)
refuses('the current date as text', 'console.log(new Date().toISOString().slice(0, 10));', '2030-01-01', /current date and time/)
refuses('a whole date', 'const d = new Date(2026, 0, 5);\nconsole.log(d);', 'x', /whole date/)
test('an impossible month is never written, even when nothing else is free', () => zones(() => { const r = run('const y = [1, 2].length + 2024;\nconst d = new Date(y, 0, 15);\nconsole.log(d.getFullYear() + "-" + d.getMonth());', { locked: l => l.value === 2024 }).edit(0, '2027-0'); assert.equal(r.ok, false, r.source) }))

test('odd uses of Date behave exactly as they do without Backwrite', () => zones(z => {
  for (const code of [
    'const d = new Date("nope"); console.log(String(d), d.getTime(), d.toJSON()); try { d.toISOString() } catch (e) { console.log(e.name, e.message) }',
    'const d = new Date(2026, 0, 31); console.log(d.setMonth(1), d.setHours(1, 2, 3, 4), d.setDate(), d.getDay()); d.setFullYear(2020); console.log(+d)',
    'class Day extends Date { next() { return new Day(+this + 864e5) } } const d = new Day(2026, 0, 5); console.log(d.next().toDateString(), d.next() instanceof Day, d.getDate())',
    'const d = new Date(2026, 0, 5); console.log(d instanceof Date, typeof d, Object.keys(d).length, Object.prototype.toString.call(d), JSON.stringify({ d }), new Date(d) - d, d == +d, d + 1, d - 1, `${d}`)',
    'const a = new Date(2026, 0, 5), b = new Date(2025, 0, 5); console.log([a, b].sort((x, y) => x - y).map(d => d.getFullYear()).join(), a > b, Math.max(a, b), Math.min(a, b), Number(a), +b)',
    'console.log(new Date(null).getTime(), new Date(undefined).getTime(), new Date(true).getTime(), new Date(99, 0).getFullYear(), new Date("2026", "1").getMonth(), new Date(2026, undefined).getTime(), new Date({ valueOf: () => 5 }).getTime(), new Date([2026]).getTime())',
    'for (const f of [() => new Date(1n), () => new Date(2026, 1n), () => new Date(Symbol()), () => Date.prototype.getDate.call({}), () => Date.prototype.setDate.call({}, 1), () => Date.prototype.getTime.call(5)]) try { console.log(f()) } catch (e) { console.log(e.name, e.message) }',
    'const get = Date.prototype.getDate; Date.prototype.getDate = function () { return get.call(this) + 100 }; try { console.log(new Date(2026, 0, 5).getDate()) } finally { Date.prototype.getDate = get }',
    'const say = Date.prototype.toString; Date.prototype.toString = function () { return "day" }; try { console.log(`${new Date(2026, 0, 5)}`, new Date(2026, 0, 5) + "!") } finally { Date.prototype.toString = say }',
    'class Day extends Date { toString() { return "day " + this.getDate() } } const d = new Day(2026, 0, 5); console.log(`${d}`, d + "!", d - 1, String(d))',
    'const d = new Date(2026, 0, 5), c = structuredClone(d), s = new Set([d]); c.setDate(9); console.log(c.getDate(), d.getDate(), s.has(d), Object.is(d.valueOf(), d.getTime()), Date.UTC(), Date.UTC(2026), Date.length, d.toLocaleDateString(undefined, { month: "short" }))',
    'const f = new Intl.DateTimeFormat("en-US"); console.log(f.format(new Date(2026, 0, 5)), f.format(5), f.formatToParts(new Date(2026, 0, 5)).map(p => p.type + p.value).join("|"), [new Date(2026, 0, 6)].map(f.format)[0]); try { f.format(new Date(NaN)) } catch (e) { console.log(e.name) }',
    'const d = new Date(2026, 2, 8, 1, 30); for (let i = 0; i < 4; i++) { d.setMinutes(d.getMinutes() + 45); console.log(d.getHours(), d.getMinutes(), d.getTimezoneOffset(), String(d)) }',
  ]) { const p = run(code); assert.equal(p.mismatch(), null, z + ' ' + code); assert.deepEqual(p.logs, plain(code).map(String), z + ' ' + code) }
}))
test('random dates: what the program would print with another number is reached exactly', () => zones(z => {
  let s = 11, ok = 0, n = 0; const R = k => (s = (s * 48271) % 2147483647) % k, of = l => l[R(l.length)], p2 = x => String(x).padStart(2, '0')
  for (let i = 0; i < 150; i++) {
    const y = 1995 + R(40), m = R(12), d = 1 + R(25), k = 1 + R(80), make = x => of1(x)
    const first = of([0, 1, 2]), step = of([k => `b.setDate(b.getDate() + ${k});`, k => `b.setTime(b.getTime() + ${k} * 86400000);`, k => `b.setUTCDate(b.getUTCDate() - ${k});`, () => ''])
    const show = of(['b.toISOString()', 'b.toLocaleDateString("en-US")', 'String(b)', 'b.getFullYear() + "/" + P(b.getMonth() + 1) + "/" + P(b.getDate())', 'b.getTime()', 'b.toLocaleDateString("en-US", { dateStyle: "full" })'])
    const of1 = ([d, k]) => `const P = n => String(n).padStart(2, "0");\nconst a = ${[`new Date(${y}, ${m}, ${d})`, `new Date("${y}-${p2(m + 1)}-${p2(d)}")`, `new Date(${Date.UTC(y, m, d)})`][first]};\nconst b = new Date(a);\n${step(k)}\nconsole.log(${show});`
    const src = make([d, k]), want = plain(make([d + 1 + R(3), k]))[0], r = run(src).edit(0, want); n++
    if (!r.ok) continue
    ok++; assert.equal(String(plain(r.source)[0]), String(want), z + '\n' + src + '\n=>\n' + r.source)
  }
  assert.ok(ok > n * 0.95, `${z}: ${ok} of ${n}`)
}))
