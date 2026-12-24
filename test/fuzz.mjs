// Programs made by chance, run plain and with every step followed. Both have to print the same.
// Usage: node test/fuzz.mjs [first seed] [how many] [seconds]      A program that differs is made shorter before it is shown.
import { run } from '../src/index.js'
import { compile } from '../src/compile.js'
import { random } from './natives.mjs'

// How an engine words its own errors, with the code in them, is not compared.
const HEAD = `const show = (x, d = 0) => {
  if (typeof x === "string") return JSON.stringify(x); if (typeof x === "bigint") return x + "n"; if (typeof x === "symbol") return String(x);
  if (typeof x === "function") return "fn:" + x.name + x.length; if (x === null || typeof x !== "object") return Object.is(x, -0) ? "-0" : String(x);
  if (d > 3) return "..."; if (x instanceof Error) return x.name + ":" + (/is not (a function|iterable|a constructor)|not a function or its return|[Cc]annot (read|convert|set|assign)|Spread syntax/.test(x.message) ? "" : x.message); if (x instanceof Date) return "D" + x.getTime(); if (x instanceof RegExp) return String(x) + x.lastIndex;
  if (x instanceof Map) return "Map{" + [...x].map(([k, v]) => show(k, d + 1) + "=>" + show(v, d + 1)) + "}"; if (x instanceof Set) return "Set{" + [...x].map(v => show(v, d + 1)) + "}";
  if (Array.isArray(x)) { const o = []; for (let i = 0; i < x.length; i++) o.push(i in x ? show(x[i], d + 1) : "_"); for (const k of Object.keys(x)) if (!/^\\d+$/.test(k)) o.push(k + "=" + show(x[k], d + 1)); return "[" + o + "]"; }
  return (x.constructor && x.constructor !== Object ? x.constructor.name : "") + "{" + Object.keys(x).map(k => k + ":" + show(x[k], d + 1)) + "}";
};
const log = (...a) => console.log(a.map(x => show(x)).join(" "));
const attempt = f => { try { return f() } catch (e) { return e instanceof Error ? e.name : "threw " + show(e) } };
class Box { #n; static made = 0; constructor(n, tag = "b") { this.#n = n; this.tag = tag; Box.made++ } get n() { return this.#n } set n(v) { this.#n = v } add(k) { this.#n += k; return this } static of(...a) { return new this(...a) } valueOf() { return this.#n } toString() { return this.tag + this.#n } *[Symbol.iterator]() { yield this.tag; yield this.#n } has(o) { return #n in o } }
class Sub extends Box { extra = this.tag + "!"; constructor(n) { super(n, "s") } get n() { return super.n * 2 } set n(v) { super.n = v } add(k) { return super.add(k + 1) } toJSON() { return { sub: this.n } } }
const tag = (s, ...v) => s.raw.join("|") + v.map(x => show(x)).join("/") + s.length;
function* count(a, b) { try { for (let i = a; i < b; i++) { const got = yield i; if (got) i += got } } finally { log("closed", a) } return "end" }
`
/** One program, as a list of statements. */
export function make(seed) {
  const r = random(seed), int = n => Math.floor(r() * n), pick = l => l[int(l.length)], chance = p => r() < p
  let id = 0; const fresh = p => p + ++id
  let scope = [], loops = 0, inFn = 0
  const vars = t => scope.filter(v => v.t === t), usable = (t, w) => vars(t).filter(v => !w || !v.k)
  const v = (t, or) => { const l = vars(t); return l.length && chance(0.75) ? pick(l).n : or() }
  const NUM = ['0', '1', '2', '3', '7', '-1', '-0', '0.5', '1.25', '10', '100', '255', '1e3', 'NaN', 'Infinity', '0x1f'], STR = ['"a"', '"abc"', '"b,c,a"', '"x1y22"', '""', '"12"', "'Hello World'", '"-3.5"', '" pad "', '"\\u00e9\\ud83d\\ude00z"', '`t`', '"aXbXc"']
  const small = () => String(int(5) - 1), RE = ['/[a-c]/g', '/(\\d)(\\d)?/', '/x|b/i', '/(?<l>[a-z])(?<d>\\d+)/', '/\\W+/', '/^/gm', '/(.)(?=.)/g', '/,/y']
  const num = (d = 0) => d > 3 ? pick(NUM) : pick([
    () => pick(NUM), () => v('num', () => pick(NUM)), () => v('num', () => pick(NUM)),
    () => `(${num(d + 1)} ${pick(['+', '-', '*', '/', '%', '**', '|', '&', '^', '<<', '>>', '>>>'])} ${num(d + 1)})`, () => `(${num(d + 1)} ${pick(['+', '-'])} ${num(d + 1)} * ${num(d + 1)})`,
    () => `${pick(['-', '+', '~'])}(${num(d + 1)})`, () => `Math.${pick(['round', 'floor', 'ceil', 'abs', 'sign', 'trunc', 'sqrt', 'fround'])}(${num(d + 1)})`, () => `Math.${pick(['max', 'min', 'hypot', 'atan2'])}(${num(d + 1)}, ${num(d + 1)})`,
    () => `Math.max(...${arr(d + 1)}.filter(Number.isFinite))`, () => `${str(d + 1)}.${pick(['length', `indexOf(${str(d + 1)})`, `charCodeAt(${small()})`, `search(${pick(RE)})`, `lastIndexOf(${str(d + 1)})`, `localeCompare(${str(d + 1)})`])}`,
    () => `${arr(d + 1)}.${pick(['length', `indexOf(${num(d + 1)})`, `reduce((a, b) => a + b, ${num(d + 1)})`, `findIndex(x => x > ${num(d + 1)})`, `lastIndexOf(${num(d + 1)})`, `push(${num(d + 1)})`])}`, () => `parseInt(${str(d + 1)}${pick(['', ', 16', ', 2'])})`, () => `Number(${pick([str, num, bool])(d + 1)})`, () => `(${bool(d + 1)} ? ${num(d + 1)} : ${num(d + 1)})`,
    () => `(${num(d + 1)} ${pick(['||', '&&', '??'])} ${num(d + 1)})`, () => { const l = usable('num', 1); return l.length ? `(${pick([`${pick(l).n}++`, `--${pick(l).n}`, `${pick(l).n} ${pick(['+=', '-=', '*=', '=', '%=', '|=', '||=', '??='])} ${num(d + 1)}`])})` : pick(NUM) },
    () => v('box', () => 'new Box(4)') + pick(['.n', ' + 1', ' * 2', `.add(${small()}).n`]), () => `(${num(d + 1)}, ${num(d + 1)})`, () => `${arr(d + 1)}.at(${small()})`, () => `new Date(2026, ${int(14)}, ${int(33)}).${pick(['getDate()', 'getMonth()', 'getDay()', 'getFullYear()'])}`,
    () => `(${v('fn', () => '(x => x * 2)')})(${num(d + 1)}, ${num(d + 1)})`, () => `Number(BigInt(${int(50)}) ${pick(['*', '+', '**', '%'])} ${1 + int(9)}n)`, () => `new Sub(${num(d + 1)}).${pick(['n', 'add(2).n', 'extra.length'])}`, () => `${obj(d + 1)}.${pick(['a', 'b', 'nope?.x', 'a?.toFixed?.(1)'])}`,
  ])()
  const str = (d = 0) => d > 3 ? pick(STR) : pick([
    () => pick(STR), () => v('str', () => pick(STR)), () => v('str', () => pick(STR)), () => `(${str(d + 1)} + ${pick([str, num, bool])(d + 1)})`, () => '`' + pick(['', 'n: ', '$']) + '${' + pick([num, str, arr])(d + 1) + '}' + pick(['', ' px', '\\n']) + '`',
    () => `${str(d + 1)}.${pick(['toUpperCase()', 'trim()', `slice(${small()}, ${num(d + 1)})`, `substring(${small()}, ${num(d + 1)})`, `substr(${small()}, ${small()})`, `at(${small()})`, `charAt(${num(d + 1)})`, `padStart(${int(9)}, "-+")`, `padEnd(${int(9)})`, `repeat(${int(4)})`, `replace(${pick(RE)}, "[$&$1]")`, `replace(${pick(RE)}, (m, ...a) => m + a.length)`, `replaceAll("a", ${str(d + 1)})`, `split(${pick([pick(RE), '""', '","', '"a", 2'])}).join(${str(d + 1)})`, `concat(${num(d + 1)}, ${str(d + 1)})`, 'normalize("NFD")', `[${small()}]`, 'toString()'])}`,
    () => `(${num(d + 1)}).${pick(['toFixed(' + int(4) + ')', 'toString()', 'toString(2)', 'toPrecision(3)', 'toLocaleString("en-US")', 'toExponential(1)'])}`, () => `${arr(d + 1)}.join(${pick(['', '"-"', str(d + 1)])})`, () => `String(${pick([num, str, arr, obj, bool])(d + 1)})`, () => `JSON.stringify(${pick([obj, arr, str])(d + 1)}${pick(['', ', null, 1', ', (k, v) => typeof v === "number" ? v + 1 : v'])})`, () => `typeof ${pick([num, str, obj, arr])(d + 1)}`,
    () => 'tag`a${' + num(d + 1) + '}b\\n${' + str(d + 1) + '}`', () => 'String.raw`\\t${' + num(d + 1) + '}`', () => v('box', () => 'new Sub(3)') + pick(['.tag', ' + ""', '.toString()']), () => `(${bool(d + 1)} ? ${str(d + 1)} : ${str(d + 1)})`, () => `(${str(d + 1)}.match(${pick(RE)}) || ["none"])${pick(['[0]', '.length + ""', '.join("/")'])}`, () => `[...${str(d + 1)}].reverse().join("")`, () => `encodeURIComponent(${pick(['"a b"', '"x&" + ' + num(d + 1)])})`, () => `String.fromCharCode(${60 + int(40)}, ${num(d + 1)})`,
  ])()
  const bool = (d = 0) => d > 3 ? pick(['true', 'false']) : pick([() => pick(['true', 'false', 'null']), () => `(${num(d + 1)} ${pick(['<', '>', '<=', '>=', '===', '!==', '==', '!='])} ${pick([num, num, str])(d + 1)})`, () => `(${str(d + 1)} ${pick(['<', '===', '==', '!=='])} ${str(d + 1)})`, () => `!${pick([num, str, bool])(d + 1)}`, () => `${str(d + 1)}.${pick(['includes', 'startsWith', 'endsWith'])}(${str(d + 1)})`, () => `${pick(RE)}.test(${str(d + 1)})`, () => `${arr(d + 1)}.${pick(['includes(' + num(d + 1) + ')', 'some(x => x > 1)', 'every(x => x)'])}`, () => `(${pick(['"a"', '"n"', num(d + 1)])} in ${pick([obj, arr])(d + 1)})`, () => `(${v('box', () => '[]')} instanceof Box)`, () => `(${v('set', () => 'new Set([1, 2])')}).has(${num(d + 1)})`, () => `Object.is(${num(d + 1)}, ${num(d + 1)})`, () => `(${bool(d + 1)} ${pick(['&&', '||'])} ${bool(d + 1)})`])()
  const arr = (d = 0) => d > 3 ? '[1, 2]' : pick([() => v('arr', () => '[3, 1, 2]'), () => v('arr', () => '[5, , 6]'), () => `[${Array.from({ length: int(5) }, () => pick([() => num(d + 1), () => num(d + 1), () => str(d + 1), () => '', () => `...${arr(d + 1)}`])()).join(', ')}${chance(0.1) ? ', ,' : ''}]`,
    () => `${arr(d + 1)}.${pick([`map((x, i) => ${pick(['x', 'i', '[x, i]', 'x + i', 'x * 2'])})`, 'filter(x => x > 1)', `slice(${small()}, ${small()})`, `splice(${small()}, ${int(3)}${chance(0.5) ? ', ' + num(d + 1) : ''})`, 'reverse()', 'sort()', 'sort((a, b) => b - a)', `concat(${arr(d + 1)}, ${num(d + 1)})`, `fill(${num(d + 1)}, ${small()}, ${small()})`, `copyWithin(${small()}, ${small()})`, 'flat()', 'flatMap(x => [x, x])', 'toSorted()', `with(0, ${num(d + 1)})`, 'toReversed()', `toSpliced(${small()}, 1, 9)`])}`,
    () => `Array.from({ length: ${int(5)} }, (_, i) => ${pick(['i', 'i * 2', '"k" + i'])})`, () => `${str(d + 1)}.split(${pick(['""', '","', pick(RE)])})`, () => `Object.${pick(['keys', 'values', 'entries'])}(${obj(d + 1)})`, () => `[...${v('map', () => 'new Map([[1, 2]])')}${pick(['', '.keys()', '.values()'])}]`, () => `[...${v('set', () => 'new Set([3, 3, "3"])')}]`, () => `[...count(${int(3)}, ${int(6)})]`, () => `[...${v('box', () => 'new Box(1)')}]`, () => `[...${str(d + 1)}.matchAll(/[a-z]/g)].map(m => m.index)`, () => `Array.of(${num(d + 1)}, ${str(d + 1)})`, () => `Array.prototype.map.call(${str(d + 1)}, c => c + c)`])()
  const obj = (d = 0) => d > 3 ? '({ a: 1 })' : pick([() => v('obj', () => '({ a: 1, b: "two" })'), () => v('obj', () => '({ a: 1, b: "two" })'), () => `({ a: ${pick([num, str, arr])(d + 1)}, [${str(d + 1)}]: ${num(d + 1)}, get g() { return this.a }, ...${obj(d + 1)} })`, () => `({ b: ${num(d + 1)}, a: ${obj(d + 1)} })`, () => `Object.assign({ a: ${num(d + 1)} }, ${obj(d + 1)}, ${str(d + 1)})`, () => `Object.fromEntries([["a", ${num(d + 1)}], [${str(d + 1)}, ${str(d + 1)}]])`, () => `JSON.parse(JSON.stringify(${obj(d + 1)}))`, () => `structuredClone(${pick(['{ a: ' + num(d + 1) + ', l: ' + arr(d + 1) + ' }', '{ a: "q" }'])})`, () => `Object.freeze({ a: ${num(d + 1)} })`, () => `Object(${obj(d + 1)})`, () => `new Proxy({ a: ${num(d + 1)} }, { get: (t, k) => k in t ? t[k] : k === "b" ? ${num(d + 1)} : undefined })`])()
  const any = d => pick([num, str, bool, arr, obj])(d)
  const TYPES = { num, str, arr, obj, bool }
  const body = (n, more = []) => { const was = scope; scope = [...scope, ...more]; const out = Array.from({ length: n }, () => stmt()).join('\n'); scope = was; return out }
  const guard = (k, max) => `if (++${k} > ${max}) break;`
  function stmt() {
    const deep = loops + inFn > 2, declare = (t, code, k) => { const n = fresh(t[0]); const how = k ? 'const' : pick(['let', 'let', 'const']); const s = `${how} ${n} = ${code};`; scope.push({ t, n, k: how === 'const' }); return s }
    const L = [
      () => `log(${any()}, ${any()});`, () => `log(attempt(() => ${any()}));`, () => { const t = pick(['num', 'num', 'str', 'arr', 'obj']); return declare(t, TYPES[t]()) },
      () => { const l = usable('num', 1); return l.length ? `${pick(l).n} ${pick(['=', '+=', '-=', '*='])} ${num()};` : `log(${num()});` }, () => { const l = usable('str', 1); return l.length ? `${pick(l).n} ${pick(['=', '+='])} ${str()};` : `log(${str()});` },
      () => vars('arr').length ? `${pick(vars('arr')).n}[${pick([small(), num(2)])}] ${pick(['=', '+='])} ${num()};` : ';', () => vars('obj').length ? `attempt(() => { ${pick(vars('obj')).n}${pick(['.a', '.b', `[${str(2)}]`, `["k" + ${num(2)}]`])} ${pick(['=', '+=', '??='])} ${any(1)} });` : ';', () => vars('obj').length ? `log(delete ${pick(vars('obj')).n}.a, ${pick(vars('obj')).n});` : ';',
      () => declare('box', pick([`new Box(${num()})`, `Sub.of(${num()})`, 'Box.of(2, "q")']), 1), () => declare('map', `new Map([[${num()}, ${str()}], [${str()}, ${num()}]])`, 1), () => declare('set', `new Set([${num()}, ${num()}, ${str()}])`, 1),
      () => vars('map').length ? `${pick(vars('map')).n}.${pick([`set(${pick([num, str])()}, ${any()})`, `delete(${num()})`])}; log(${pick(vars('map')).n}.get(${pick([num, str])()}));` : ';', () => vars('set').length ? `${pick(vars('set')).n}.${pick(['add', 'delete'])}(${num()}); log(${pick(vars('set')).n}.size);` : ';',
      () => { const a = fresh('n'), b = fresh('n'), c = fresh('a'); const s = pick([`let [${a}, ${b} = ${num()}, ...${c}] = ${arr()};`, `let { a: ${a} = ${num()}, b: ${b}, ...${c} } = ${obj()};`, `let ${a} = ${num()}, ${b} = ${num()}, ${c} = [${a}]; [${a}, ${b}] = [${b}, ${a}]; ({ a: ${a} } = { a: ${b} });`]); return s + ` log(${a}, ${b}, ${c});` },
      () => vars('box').length ? `{ const b = ${pick(vars('box')).n}; b.n ${pick(['=', '+='])} ${num()}; log(b.n, b + 1, \`\${b}\`, b > ${num()}, b.has(b), JSON.stringify([b])); }` : ';',
      () => { const n = fresh('f'), p = fresh('n'), q = fresh('n'); inFn++; const inner = body(deep ? 0 : 1, [{ t: 'num', n: p }, { t: 'num', n: q }]), e = pick([num, str])(1); inFn--; const s = pick([`function ${n}(${p}, ${q} = ${num(2)}) { ${inner} return ${e} }`, `const ${n} = (${p}, ${q}) => { ${inner} return ${pick([p + ' * 2', q, e])} };`, `const ${n} = function (${p}, ...rest) { let ${q} = rest.length; ${inner} return arguments.length + ${p} };`, `let ${n} = (k => (${p}, ${q}) => k += ${p})(${num(2)});`]).replaceAll('log(', 'void ('); scope.push({ t: 'fn', n, k: true }); return s },
      () => { if (deep) return ';'; const i = fresh('i'), g = fresh('g'); loops++; const b = body(1 + int(2), [{ t: 'num', n: i, k: true }]), lab = fresh('L'); loops--; return `let ${g} = 0; ` + pick([`for (let ${i} = ${int(3)}; ${i} < ${2 + int(5)}; ${i}${pick(['++', ' += 2'])}) { ${guard(g, 9)} ${b} ${chance(0.3) ? `if (${bool(2)}) ${pick(['break', 'continue'])};` : ''} }`, `${lab}: for (const ${i} of ${arr()}) { ${guard(g, 8)} for (const q of [1, 2]) { if (q === ${1 + int(3)}) ${pick(['break', 'continue'])} ${lab}; ${b} } }`, `for (const ${i} in ${pick([arr, obj])()}) { ${guard(g, 8)} ${b} }`, `{ let ${i} = 0; while (${i}++ < ${int(5)}) { ${guard(g, 9)} ${b} } }`, `{ let ${i} = ${int(4)}; do { ${guard(g, 9)} ${b} } while (--${i} > 0); }`, `for (var ${i} = 0, z = ${int(4)}; ${i} < z; ${i}++) { ${guard(g, 9)} ${b} }`]) },
      () => { if (deep) return ';'; loops++; const [a, b, c] = [body(1), body(1), body(1)]; loops--; const e = fresh('e'); return `try { ${a} ${pick([`throw ${pick([`new TypeError(${str()})`, num(), str(), obj()])};`, 'null.x;', `if (${bool()}) throw new Error("e" + ${num()});`, ''])} } catch (${e}) { log("caught", ${e}); ${b} } ${chance(0.5) ? `finally { ${c} }` : ''}` },
      () => { if (deep) return ';'; loops++; const s = `switch (${pick([num, str])()}) { case ${num()}: ${body(1).replace(/\b(let|const) /g, 'var ')} ${pick(['break;', ''])} case ${str()}: log("two"); default: log("other"); case 2: log("after"); }`; loops--; return `{ ${s} }` },
      () => `if (${bool()}) { ${deep ? '' : body(1)} } else { ${deep ? '' : body(1)} }`, () => { const g = fresh('g'); return `{ const ${g} = count(${int(3)}, ${3 + int(4)}); log(${g}.next(), ${g}.next(${int(3)}), ${pick([`${g}.return(${num()})`, `[...${g}]`, `attempt(() => ${g}.throw(new RangeError("r")))`])}, ${g}.next()); }` },
      () => `log(attempt(() => { const o = { *g() { yield* [${num()}, ${num()}] }, async *h() {}, get [${str(2)} + "k"]() { return ${num()} }, set v(x) { this._v = x * 2 }, m() { return super.toString === Object.prototype.toString } }; o.v = ${num()}; return [[...o.g()], o, o.m()] }));`,
      () => `(async () => { try { const x = await ${pick([num(), `Promise.resolve(${any()})`, `Promise.all([${num()}, Promise.resolve(${str()})])`, `Promise.reject(new Error(${str()}))`, `Promise.allSettled([${num()}, Promise.reject(${num()})])`])}; log("late", x); for await (const y of [${num()}, Promise.resolve(${str()})]) log("y", y); } catch (e) { log("late error", e) } finally { log("done") } })();`,
      () => `log(attempt(() => { const c = class ${fresh('C')} extends ${pick(['Array', 'Map', 'Error', 'Box', 'Object'])} { static s = ${num()}; f = ${num()}; static { this.t = ${num()} } }; const x = new c(${pick(['', '2', ''])}); return [c.s, c.t, x.f, x instanceof c, c.name.length > 0] }));`, () => `log(((a, { b = ${num()}, c: [d] = [${num()}] } = {}, ...r) => [a, b, d, r])(${num()}, ${pick(['undefined', '{ b: ' + num() + ' }', '{ c: ' + arr() + ' }'])}, ${num()}));`,
      () => `{ const f = ${pick(['Math.max', 'String.prototype.slice', '((a, b) => [a, b])', '[].concat', 'parseInt'])}; log(attempt(() => f.${pick(['call', 'bind'])}(${str()}, ${num()}, ${num()})${''}), attempt(() => f.apply(${str()}, [${num()}, ${num()}]))); }`, () => `log(attempt(() => { const d = new Date(2026, ${int(12)}, ${int(40)}, ${int(30)}); d.set${pick(['Date', 'Month', 'Hours'])}(${num(2)}); return [d, d.toISOString().slice(0, ${int(20)}), d - new Date(2026, 0, 1)] }));`,
    ]
    return pick(L)()
  }
  const list = []; for (let i = 0; i < 14; i++) list.push(stmt())
  if (chance(0.5)) list.splice(int(14), 0, names(r))
  return list
}
/** Few names, used again and again for counting, comparing, picking from lists, and other things: which of them need no trail? See src/unseen.js. */
function names(r) {
  const int = n => Math.floor(r() * n), pick = l => l[int(l.length)], N = ['i', 'j', 'k', 'n', 'm'], name = () => pick(N); let left = 40
  const e = (d = 0) => d > 2 ? pick(['0', '1', '2', name(), name()]) : pick([name, name, () => String(int(5)), () => `${e(d + 1)} ${pick(['+', '-', '*', '%', '>>', '&', '|'])} ${pick([name(), String(1 + int(4))])}`, () => `Math.${pick(['floor', 'max', 'min', 'abs'])}(${e(d + 1)}, ${e(d + 1)})`, () => 'xs.length', () => `xs[${e(d + 1)}]`, () => `(${e(d + 1)} ${pick(['<', '>=', '===', '!='])} ${e(d + 1)} ? ${e(d + 1)} : ${e(d + 1)})`, () => `(${name()}${pick(['++', '--'])})`, () => `(${name()} = ${e(d + 1)})`, () => `-(${e(d + 1)})`, () => `(${e(d + 1)} || ${e(d + 1)})`, () => `f(${e(d + 1)})`, () => `(${e(d + 1)}, ${e(d + 1)})`, () => `s[${e(d + 1)}]`, () => `(() => ${e(d + 1)})()`, () => pick(['"q"', 'undefined', 's', 'null', '1n'])])()
  const c = () => `${e(1)} ${pick(['<', '>', '<=', '===', '!=='])} ${e(1)}`
  const st = d => { if (--left < 0 || d > 3) return `out.push(${pick([name(), 'f(' + name() + ')'])});`; const b = () => Array.from({ length: 1 + int(3) }, () => st(d + 1)).join(' ')
    return pick([() => `${name()} ${pick(['=', '+=', '-=', '%=', '||=', '**='])} ${e()};`, () => `if (${c()}) { ${b()} }`, () => `out.push(${e()});`, () => `xs[${e(1)}] = ${e()};`, () => `o[${e(1)}] = ${e()};`, () => `${name()}++;`, () => `{ let ${name()} = ${e()}; ${b()} }`, () => `{ const ${name()} = ${e()}; ${b()} }`, () => `for (${pick(['let', 'var', 'let'])} ${name()} = ${int(3)}, g${d} = 0; g${d} < 6 && ${c()}; g${d}++, ${pick(N)}++) { ${b()} }`, () => `for (const ${name()} of xs.slice(0, 3)) { ${b()} }`, () => `for (${name()} in o) { ${b()} }`, () => `[${name()}, ${name()}] = [${e(1)}, ${e(1)}];`, () => `(function (${name()}) { ${b()} })(${e()});`, () => `later.push(() => ${name()});`, () => `var v${int(3)} = ${e()}; out.push(v${int(3)});`, () => `function g${int(2)}(${name()}) { return ${e(1)} } out.push(g${int(2)}?.(${e(1)}));`, () => `try { ${b()} } catch (${name()}) { ${b()} }`, () => pick(['f = x => x + 1;', 'n += "z";', 'out.push(typeof i, `${j}`);'])])() }
  return `log(attempt(() => { const out = [], later = [], xs = [4, 2, 7, 1], o = { a: 1 }, s = "hey"; ${pick(['let', 'const'])} f = x => x * 2; let i = 0, j = 1, k = 2, n = xs.length, m = 5; var v0, v1 = 3, v2; const t = attempt(() => { ${Array.from({ length: 6 }, () => st(0)).join(' ')} }); return [t, out, later.map(q => q()), xs, o, i, j, k, n, m] }));`
}
export const text = list => HEAD + list.join('\n') + '\nlog("end", Box.made);'
const wait = ms => new Promise(r => setTimeout(r, ms))
async function plain(src) { const out = []; let error = null; try { new Function('console', src)({ log: x => out.push(String(x)) }) } catch (e) { error = e?.name ?? 'threw' } await wait(0); await wait(0); return { out, error } }
/** What is different, in words; null when nothing is. 'odd' when the program can't be read at all. */
export async function differ(src) {
  const a = await plain(src); if (a.error === 'SyntaxError') return 'odd'
  let p; try { p = run(src, { verify: false }) } catch (e) { return 'not read: ' + e.message }
  // An output is known by its place in the code, with and without labels.
  const [x, y] = [compile(src), compile(src, true)].map(c => JSON.stringify(c.sites.map(q => [q.start, q.end]))); if (x !== y) return 'places are numbered differently with labels'
  await wait(0); await wait(0); const b = p.logged.map(o => String(o.value)), e = p.error && (p.error.thrown !== undefined ? 'threw' : p.error.name); p.dispose()
  if ((a.error ?? null) !== (e ?? null) && !(a.error && e)) return `error: ${a.error} / ${p.error?.stack?.slice(0, 500) ?? null}`
  for (let i = 0; i < Math.max(a.out.length, b.length); i++) if (a.out[i] !== b[i]) return `line ${i + 1}\n   plain  ${a.out[i]?.slice(0, 400)}\n   traced ${b[i]?.slice(0, 400)}`
  return null
}
/** Leave out whatever isn't needed for the difference. */
export async function shorten(list) { for (let more = true; more;) { more = false; for (let i = list.length; i--;) { const l = list.filter((x, j) => j !== i), d = await differ(text(l)); if (d && d !== 'odd') { list = l; more = true } } } return list }
process.on('unhandledRejection', () => {})
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const [, , first = 1, many = 500, seconds = 1e9] = process.argv, end = Date.now() + seconds * 1000; let bad = 0, odd = 0, done = 0
  for (let s = +first; s < +first + +many && Date.now() < end; s++) {
    const list = make(s); let d; done++
    d = await differ(text(list)); if (d === 'odd') { odd++; continue }
    if (d) { bad++; const l = bad <= 12 ? await shorten(list) : list; if (bad <= 12) console.log(`\n== seed ${s}: ${await differ(text(l))}\n${l.join('\n')}`); else console.log('== seed ' + s) }
  }
  console.log(`\n${done} programs, ${bad} differ, ${odd} could not be read by the language itself`); process.exit(bad ? 1 : 0)
}
