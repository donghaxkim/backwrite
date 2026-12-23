# backwrite

Edit the output. Your code rewrites itself.

```js
const qty = 3;
const price = 180;
document.body.innerHTML = `<h2>$${qty * price}</h2>`;
```

Click the `$540` on the page, type `$600`, and `price = 180` becomes `price = 200`. Drag a bar in a chart, and the number behind it changes. The program is ordinary JavaScript with no special code in it, and there is no AI involved.

**Try it:** open `dist/playground.html` in a browser. It is one file and works offline.

## Use it

```js
import { live } from "backwrite";

live(source, {
  root: document.querySelector("#output"),   // defaults to document.body
  onEdit: r => console.log(r.source, r.changes),
});
```

After a drag, `r.choices` lists the other changes that would have put the shape in the same place. Call `pick(i)` on what `live` returned to use one instead. With `choose: "ask"`, a drag previews as you move, then puts the code back and reports `r.ask` until you pick. If the shape moved in two directions, each choice has an `axis`, and you are asked about one direction at a time.

Without a page:

```js
import { run } from "backwrite";

const program = run(`const price = 180; console.log("$" + 3 * price)`);
const result = program.edit(0, "$600");      // output 0 is the first thing logged

result.ok       // true
result.source   // const price = 200; ...
result.choices  // every other change that would also work
result.also     // other outputs that changed
result.reason   // when it can't: why, in a sentence
result.where    // and where: { line, start, end, text } in your source, when known
result.kind     // and a short code: "count", "date", "locked"...
```

Options for both:

| Option | What it does |
|---|---|
| `choose: "ask"` | Never pick between several possible changes; return them instead |
| `choose: list => item` | Pick with your own rule |
| `locked: literal => boolean` | Numbers and text that must not change |
| `maxLoops` | Stop runaway loops (default 2,000,000) |

### When an edit can't be done

The reason names the cause and its line, such as "This is a count of `list` (line 3). It changes when there are more or fewer of them."

| `kind` | Cause |
|---|---|
| `count` | A length or size |
| `comparison` | A yes/no answer |
| `branch` | A check decided this, or the edit would make it go the other way |
| `date`, `random` | Dates, the clock, random numbers |
| `lost` | It passed through something Backwrite can't work backwards through, such as `JSON.parse` |
| `name` | The name of a property, not its value |
| `outside` | It came from outside the code |
| `fixed` | `true`, `false`, or a constant such as `Math.PI` |
| `limit` | A maximum or minimum is in the way |
| `locked` | Everything that could change it is locked |
| `number` | Text was typed where a number is needed |
| `several` | The edit changes more than one part at once |
| `none`, `unknown`, `moved`, `unsafe`, `gone` | General refusals, with no `where` |

To find the cause, a refused edit runs your program again, off to one side. This is skipped with `verify: false`, and in a page for code that uses saved data such as `localStorage`. Outputs made later, by a timer or a click, get the general message.

## How it works

1. Every operation is rewritten to remember which numbers and text in the source it used.
2. When you edit an output, backwrite follows that trail backwards and solves for each number that could produce it.
3. It writes the shortest number that shows what you typed.
4. It reruns the program and checks the output. It also runs your original, unmodified program and checks that the two agree. If anything differs, it undoes the edit and says why.

## Limits

- Plain scripts only. No `import`, TypeScript, React or other frameworks.
- It changes one number or piece of text at a time. It never adds or removes code.
- Counts and lengths (`list.length`), yes/no results and data from outside have no trail back.
- Several changes often give the same result. It makes a reasonable guess, shows the others, and can be told to ask.
- "Exact" means the output reads as you typed it. If the program shows two decimals, the number behind it may have more.
- Dragging works on HTML and SVG shapes, not canvas. SVG paths can't be dragged.
- An edit reruns the program from the start, so anything a user had clicked or typed is lost.
- Code that measures the page (such as `getBoundingClientRect`) skips the comparison with the original program.
- Tested in Chrome only so far.
- **This runs the code you give it.** Only run code you trust. The playground runs code in a sandboxed frame.

## Tests

`npm install && npm test` (the browser tests need Google Chrome).

Results on 23 December 2026:

| Check | Result |
|---|---|
| First exam, 65 edits, written before the engine | 61 as expected on the first run, 65 after tuning |
| Second exam, 31 edits, written after tuning | 29 on the first run, 30 now |
| Random formulas, checked without backwrite | 1,341 accepted, all correct; 156 refused |
| Same behaviour as plain code: tutorial snippets from 30 Seconds of Code | 223 of 224 (the other prints a random ID) |
| Same behaviour: test262 language tests | 10,452 pass, 74 fail (99.3%). A further 10,172 were not run: they need modules, async, `eval` or other things outside version 1, or don't run in this setup |
| Browser tests in Chrome | 24 of 24 |

## Credit

The idea belongs to a line of research led by [Sketch-n-Sketch](https://ravichugh.github.io/sketch-n-sketch/) (Ravi Chugh, Mikaël Mayer, Brian Hempel and others). [Carbide](https://alpha.trycarbide.com/) ran JavaScript backwards in 2016, [g9.js](https://github.com/bijection/g9) made drawings draggable, and [Marx](https://arxiv.org/abs/2611.38201) (2026) traces JavaScript values for editing by hand. backwrite's aim is narrower: a small library for ordinary scripts.

MIT licence.
