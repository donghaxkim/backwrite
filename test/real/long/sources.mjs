// The searches, fixed before anything was downloaded. "node sources.mjs" asks GitHub (its own "best match" order, first 40 of each)
// and writes repos.json to the LONG folder. Left out: authors of every earlier exam, forks, repositories over 60 MB, and mostly-TypeScript ones.
import fs from 'fs'; import { execFileSync } from 'child_process'; import { DIR, readJSON, wait } from './common.mjs'
export const TOPICS = {
  console: {
    algorithms: ['javascript algorithms', 'data structures javascript', 'algorithms data structures es6', 'sorting algorithms javascript', 'graph algorithms javascript', 'coding interview javascript solutions'],
    benchmarks: ['javascript benchmark suite', 'are-we-fast-yet benchmarks', 'octane benchmark javascript', 'language benchmarks nbody spectral norm javascript', 'programming language benchmark javascript'],
    simulation: ['simulation javascript', 'genetic algorithm javascript', 'neural network from scratch javascript', 'game of life javascript node', 'elevator simulation javascript', 'discrete event simulation javascript', 'bank simulation javascript oop'],
    interpreters: ['interpreter written in javascript', 'lisp interpreter javascript', 'brainfuck interpreter javascript', 'forth interpreter javascript', 'toy programming language javascript', 'compiler javascript tiny', 'virtual machine javascript bytecode'],
    parsers: ['parser combinator javascript', 'markdown parser javascript', 'expression parser javascript', 'json parser javascript from scratch', 'recursive descent parser javascript', 'template engine javascript small', 'tokenizer javascript'],
    emulators: ['chip8 emulator javascript', '6502 emulator javascript', 'cpu emulator javascript', 'intcode computer javascript', 'gameboy emulator javascript'],
    games: ['text adventure javascript', 'sudoku solver javascript', 'tic tac toe minimax javascript', 'chess engine javascript', 'poker hand evaluator javascript', 'card game javascript node', 'roguelike javascript console', 'battleship javascript logic tests'],
    packages: ['ascii table javascript', 'statistics library javascript', 'matrix library javascript', 'finite state machine javascript', 'date formatting library javascript', 'event emitter library javascript', 'functional programming utility library javascript', 'units conversion javascript library', 'big number library javascript', 'text wrapping library javascript', 'validation library javascript', 'priority queue javascript library'],
    business: ['invoice calculator javascript node', 'inventory management javascript node console', 'payroll javascript', 'shopping cart javascript class tests', 'tax calculator javascript', 'scheduling algorithm javascript'],
  },
  pages: {
    games: ['javascript game vanilla', 'canvas game javascript', 'tetris javascript', 'snake game vanilla javascript', 'minesweeper javascript', 'memory game javascript', '2048 game javascript', 'chess game vanilla javascript', 'solitaire javascript', 'idle clicker game javascript', 'tower defense javascript canvas', 'roguelike javascript browser'],
    dashboards: ['dashboard vanilla javascript charts', 'admin dashboard html css javascript', 'kpi dashboard svg javascript', 'analytics dashboard vanilla js', 'weather dashboard static javascript', 'finance dashboard vanilla javascript'],
    d3: ['d3 examples', 'd3 bar chart', 'd3 visualization project', 'd3 force layout example', 'd3 v7 charts', 'd3 line chart example', 'd3 treemap example'],
    calculators: ['calculator vanilla javascript', 'mortgage calculator javascript', 'scientific calculator javascript', 'bmi calculator javascript', 'compound interest calculator javascript', 'unit converter javascript', 'loan amortization javascript', 'salary calculator javascript'],
    documents: ['invoice generator javascript', 'resume builder vanilla javascript', 'cv generator javascript', 'receipt generator javascript', 'quotation generator javascript', 'certificate generator javascript', 'resume website javascript data'],
    apps: ['todo app vanilla javascript', 'shopping cart vanilla javascript', 'ecommerce frontend vanilla javascript', 'kanban board vanilla javascript', 'expense tracker javascript', 'notes app vanilla javascript', 'habit tracker vanilla javascript', 'inventory app vanilla javascript localstorage', 'restaurant menu javascript', 'food ordering javascript vanilla'],
    interpreters: ['interpreter playground javascript', 'emulator javascript browser debugger', 'markdown editor vanilla javascript', 'regex tester javascript', 'logic gate simulator javascript', 'turing machine simulator javascript', 'cpu simulator javascript'],
    simulations: ['simulation javascript canvas', 'physics simulation javascript', 'elevator simulator javascript', 'epidemic simulation javascript', 'solar system javascript', 'pathfinding visualizer javascript', 'sorting visualizer javascript', 'traffic simulation javascript'],
    tools: ['calendar vanilla javascript', 'quiz app vanilla javascript', 'timetable generator javascript', 'data table vanilla javascript', 'gantt chart javascript', 'periodic table javascript', 'world clock javascript', 'color palette generator javascript', 'text adventure javascript browser', 'interactive story javascript'],
  },
}
if (process.argv[1]?.endsWith('sources.mjs')) {
  const S = new URL('../../strangers/', import.meta.url).pathname, used = new Set(['acmeism', 'mdn'])
  for (const f of [...['list', 'list-fresh', 'list-drag'].map(x => S + x + '.json'), new URL('../candidates-pages.json', import.meta.url).pathname]) for (const r of readJSON(f)) used.add(r.author.toLowerCase())
  const out = [], seen = new Set()
  for (const [kind, topics] of Object.entries(TOPICS)) for (const [topic, qs] of Object.entries(topics)) for (const q of qs) {
    let res; for (let k = 0; k < 4 && !res; k++) { try { res = JSON.parse(execFileSync('gh', ['api', '-X', 'GET', 'search/repositories', '-f', 'q=' + q, '-F', 'per_page=40'], { encoding: 'utf8', maxBuffer: 1e8, stdio: ['ignore', 'pipe', 'ignore'] })) } catch { await wait(20000) } } await wait(2200)
    let n = 0; for (const r of res?.items || []) { const key = kind + r.full_name; if (seen.has(key) || used.has(r.owner.login.toLowerCase()) || r.size > 60000 || r.fork || r.language === 'TypeScript') continue; seen.add(key); n++; out.push({ kind, topic, query: q, repo: r.full_name, author: r.owner.login, licence: r.license?.spdx_id || 'none stated', stars: r.stargazers_count, branch: r.default_branch, kb: r.size }) }
    console.log(kind, topic, '|', q, '|', res?.items?.length ?? 'error', '| new', n)
  }
  fs.writeFileSync(DIR + '/repos.json', JSON.stringify(out, null, 1)); console.log(out.length, 'repositories')
}
