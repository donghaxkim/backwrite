// The same, for "import test from 'node:test'", where the thing imported by default is the test itself.
export * from './expect.js'
export { test as default } from './expect.js'
