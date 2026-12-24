// What finding, fetching and running share.
process.env.LONG ||= process.env.AI || '/tmp/backwrite-ai'
import fs from 'fs'
export const { order, sha, readJSON, wait, library, SILENT, HIDDEN, minified, PACKAGES_BEFORE } = await import('../long/common.mjs')
export const DIR = process.env.LONG; fs.mkdirSync(DIR, { recursive: true })
