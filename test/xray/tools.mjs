// Runs programs of the X-ray exam in the same kind of sandboxed frame as the playground, plus the two baselines.
import { build } from 'esbuild'
import { chromium } from 'playwright-core'
const root = new URL('../../', import.meta.url).pathname
const code = async (contents, globalName) => (await build({ stdin: { contents, resolveDir: root }, bundle: true, format: 'iife', globalName, write: false, legalComments: 'none' })).outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
export const wait = ms => new Promise(r => setTimeout(r, ms))
/** Lives inside the frame. */
function harness() {
  // Chart libraries that a page loads from elsewhere are not here. These stand in for them and draw nothing.
  const none = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : k === 'prototype' ? t.prototype : none(), apply: none, construct: none, set: () => true })
  const start = () => { document.dispatchEvent(new Event('DOMContentLoaded')); window.dispatchEvent(new Event('load')) }
  for (const k of ['Chart', 'ApexCharts', 'feather', 'lucide', 'bootstrap', 'echarts', 'AOS']) window[k] = none()
  for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(window, k, { configurable: true, value: storage() })
  window.X = {
    ray(html, js, how) { document.body.innerHTML = html || ''; const app = backwrite.live(js, {}), p = app.program, bad = p.error ? String(p.error.message) : p.mismatch(), t = performance.now(), r = p.xray(how); return { bad, ...JSON.parse(JSON.stringify(r)), els: r.numbers.filter(n => n.el?.isConnected).length, ms: Math.round(performance.now() - t) } },
    /** What a plain run shows: the printed lines, then the texts on the page. */
    plain(html, js, fire) {
      document.body.innerHTML = html || ''; const out = [], c = console.log; console.log = (...a) => out.push(a.join(' '))
      let error = null; try { new Function(js)(); if (fire) start() } catch (e) { error = String(e.message) } console.log = c
      const w = document.createTreeWalker(document.body, 4); let n; while ((n = w.nextNode())) if (n.data.trim() && !n.parentNode.closest('script,style,template,option')) out.push(n.data)
      return { error, out }
    },
  }
}
export async function open(css = '') {
  const engine = await code('export * from "./src/index.js"; import { storage } from "./src/saved.js"; window.storage = storage', 'backwrite')
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-features=IsolateSandboxedIframes', '--disable-site-isolation-trials'] }), p = await (await b.newContext({ viewport: { width: 1280, height: 900 }, offline: true })).newPage()
  const frame = async (css = '') => {
    await p.goto('about:blank'); await p.setContent('<style>body{margin:0}iframe{border:0;width:1280px;height:900px;display:block}</style><iframe sandbox="allow-scripts"></iframe>')
    await p.evaluate(h => { document.querySelector('iframe').srcdoc = h }, `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data:; font-src data:"><style>${css.replace(/<\/style/gi, '')}</style></head><body></body><script>${engine}</script><script>(${harness})()</script></html>`)
    for (let i = 0; i < 200; i++) { const f = p.frames()[1]; if (f && await f.evaluate(() => !!window.X).catch(() => false)) return f; await wait(30) }
    throw new Error('the frame did not start')
  }
  return { b, p, frame }
}
