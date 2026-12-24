// The mechanical "small use" of a module that has tests: its own test file is run with these stand-ins, which print each value
// that a test looks at, instead of checking it.
const before = [], after = []
function show(x) { console.log(typeof x === 'object' && x !== null || typeof x === 'boolean' ? JSON.stringify(x) : x) }
function see(x) { if (typeof x !== 'function') return show(x); try { x() } catch (e) { console.log(e.message) } }
const names = ['toBe', 'toEqual', 'toStrictEqual', 'toBeTruthy', 'toBeFalsy', 'toBeNull', 'toBeUndefined', 'toBeDefined', 'toBeNaN', 'toContain', 'toContainEqual', 'toHaveLength', 'toHaveProperty', 'toMatch', 'toMatchObject', 'toBeCloseTo', 'toBeGreaterThan', 'toBeGreaterThanOrEqual', 'toBeLessThan', 'toBeLessThanOrEqual', 'toBeInstanceOf', 'toThrow', 'toThrowError', 'toMatchSnapshot',
  'equal', 'equals', 'eql', 'above', 'below', 'least', 'most', 'closeTo', 'lengthOf', 'instanceof', 'instanceOf', 'match', 'property', 'include', 'includes', 'members', 'throw', 'throws', 'a', 'an']
export function expect(x) { see(x); const m = {}; for (const n of names) m[n] = () => {}; for (const w of ['not', 'to', 'be', 'been', 'is', 'that', 'have', 'has', 'with', 'deep', 'and', 'true', 'false', 'null', 'undefined', 'ok', 'exist', 'empty', 'NaN']) m[w] = m; return m }
export function describe(name, f) { f() }
export function test(name, f) { for (const b of before) b(); f(); for (const a of after) a() }
export const it = test, suite = describe
export function beforeEach(f) { before.push(f) }
export function afterEach(f) { after.push(f) }
export function beforeAll(f) { f() }
export function afterAll() {}
describe.each = undefined
export function assert(x) { see(x) }
for (const n of ['equal', 'strictEqual', 'deepEqual', 'deepStrictEqual', 'notEqual', 'notStrictEqual', 'notDeepEqual', 'ok', 'throws', 'match']) assert[n] = see
assert.strict = assert
export const { equal, strictEqual, deepEqual, deepStrictEqual, notEqual, ok, throws } = assert
export default assert
