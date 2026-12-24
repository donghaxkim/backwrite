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

It is not on npm yet. Copy `dist/backwrite.js` into your project and import it from there.

```js
import { live } from "./backwrite.js";

live(source, {
  root: document.querySelector("#output"),   // defaults to document.body
  onEdit: r => console.log(r.source, r.changes),
});
```

After a drag, `r.choices` lists the other changes that would have put the shape in the same place. Call `pick(i)` on what `live` returned to use one instead. With `choose: "ask"`, a drag previews as you move, then puts the code back and reports `r.ask` until you pick. If the shape moved in two directions, each choice has an `axis`, and you are asked about one direction at a time.

Without a page:

```js
import { run } from "./backwrite.js";

const program = run(`const price = 180; console.log("$" + 3 * price)`);
const result = program.edit(0, "$600");      // output 0 is the first thing logged

result.ok       // true
result.source   // const price = 200; ...
result.choices  // every other change that would also work
result.also     // other outputs that changed: [{ key, from, to }], where `to` is undefined for one that is gone
                // and `from` for a new one
result.note     // the gone and new ones in words, such as “High!” is no longer shown.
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
| `maxLoops` | Stop runaway loops (default 20,000,000; a run is also stopped after about 4.5 seconds of work) |

### When something close by can be done

Some edits are refused although a slightly different one would work. If one word in the code is shown twice and only one copy was retyped, both have to change. If the day of a date was retyped, its weekday follows. Then the refusal has `choices`, and `reads` says what the whole output would become:

```js
const p = run(`const city = "Oslo"; console.log(city + " to " + city)`);
const r = p.edit(0, "Bergen to Oslo");               // r.ok is false
r.choices[0].reads                                   // "Bergen to Bergen"
r.program.edit(0, "Bergen to Oslo", { pick: 0 });    // does exactly that, or nothing
```

A choice without `reads` does what was typed, but by changing a number in a formula, which is never done unasked. On a page, call `pick(i)` on what `live` returned.

### When an edit can't be done

The reason names the cause and its line, such as "This is a count of `list` (line 3). It changes when there are more or fewer of them."

| `kind` | Cause |
|---|---|
| `count` | A length or size |
| `caption` | Only the words would change: the code beside them uses the same number and would go on doing so. `choices` holds the change: `edit(0, value, { pick: 0 })` makes it anyway |
| `formula` | Only a number that says how the answer is worked out, or a neutral start such as the 0 of an empty sum, where a loop starts, or a fraction where only whole numbers make sense, could do it. Often in `choices` as well |
| `comparison` | A yes/no answer |
| `branch` | A check decided this, or the edit would make it go the other way |
| `date`, `random` | The current date and time, a date that can't read that way, random numbers |
| `lost` | It passed through something Backwrite can't work backwards through, such as `crypto` |
| `name` | The name of a property or a function, not its value |
| `code` | The text of a function, printed by the program. Numbers and text inside it can be changed |
| `outside` | It came from outside the code |
| `fixed` | `true`, `false`, or a constant such as `Math.PI` |
| `limit` | A maximum or minimum is in the way |
| `locked` | Everything that could change it is locked |
| `saved` | The page has saved its own copy and shows that |
| `html` | The text is in the page's HTML, not made by the code |
| `number` | Text was typed where a number is needed |
| `several` | The edit changes more than one part at once |
| `none`, `unknown`, `moved`, `unsafe`, `gone` | General refusals, with no `where` |

To find the cause, a refused edit runs your program again, off to one side. This is skipped with `verify: false`, and in a page for code that uses cookies, `indexedDB` or `window.localStorage`. Code that uses `localStorage` by its own name gets a copy of it there, and before each run what the last run saved while starting up is taken back, so an old saved copy does not hide an edit. Outputs made later, by a timer or a click, get the general message.

## Where does a number come from?

`program.xray()` says for every number the program shows whether it is typed in or calculated, and where in your source that is.

```js
const p = run(`const rows = [{ qty: 3, price: 180 }, { qty: 2, price: 45 }];
const total = rows.reduce((sum, r) => sum + r.qty * r.price, 0);
console.log("Total: " + total);
console.log("Growth: 12%");`);

const [total, growth] = p.xray().numbers;
total.kind    // "calculated"
total.says    // "Calculated: the sum of qty × price over 2 rows (line 2). It uses 4 numbers typed in on line 1."
growth.kind   // "typed"
growth.says   // "Typed in on line 4. It stayed the same when 4 other numbers in the code were changed."
growth.from   // [{ line: 4, column: 22, start, end, text: "12", ... }]
```

`kind` is `typed`, `calculated`, `counted`, `mixed` (calculated, but partly from something below), `random`, `date`, `outside` or `unknown`. When the trail is lost it says `unknown`, with the place where it ends if that is known. `p.origin(key)` gives the same for one output, as plain JSON. On a page, use `live(...).program.xray()`; there, numbers written in the page's own HTML count as typed in too.

To check itself it runs your program again off to one side, for at most `ms` (default 1500) after the first look: it changes the numbers in the data a bit, and turns each check round once. `tried` says how much of that was done. In `if (x === 5) return 42`, the 42 is typed in and *chosen by a check on line 1*, and `checks` holds what would have been there otherwise.

`notes` lists what stands out: a typed-in number among calculated ones made to look the same, a total that isn't the sum of the numbers above it, a check that replaces a calculation, a sum made only of typed-in numbers. These are facts to look at. **A typed-in number isn't necessarily wrong**, and no notes doesn't mean that all is well: made-up numbers in the data itself, or a wrong formula, look like any others.

Try it on a page: `node demos/xray/build.js`, then open `dist/xray.html`.

## Remove or duplicate a row

Click a bar (or any shape or row) and press Delete, and its row disappears from the list in your code. Ctrl+D, or Cmd+D on a Mac, adds a copy after it. Escape clears the selection and the arrow keys move it. Clicking text still opens it for typing; press Escape once to go back to the row.

```js
program.item(target)        // { ok, label, line, start, end, text, els } or { ok: false, reason }
program.remove(target)      // { ok, source, program, structure, also } or { ok: false, reason }
program.duplicate(target)
```

`target` is a page element, an output, or the number of a `console.log`. `live()` adds `select(element)`, `selectNext()`, `remove()`, `duplicate()` and an `onSelect` option.

The change is tried out of sight first, and kept only if all of this is true, there and again on the real page:

1. The chosen item is gone (or its copy has appeared).
2. Every other item is still there, in the same order, and still made from its own row.
3. Headings and totals are still there, and text that never came from your data reads the same. Numbers may change, because positions, totals and scales depend on the list.
4. Nothing new says `undefined`, `NaN` or `Infinity`, and nothing stops with an error.
5. Your original, unmodified program draws the same page.

If the row is also used somewhere else, the result says so.

It works on lists written as `[...]` and on the lines of a text table. It refuses rows from counting loops, objects, `push` calls or variables; totals and lines that depend on several rows; and lists where another row would take the empty place.

## How it works

1. Every operation is rewritten to remember which numbers and text in the source it used.
2. When you edit an output, backwrite follows that trail backwards and solves for each number that could produce it.
3. It writes the shortest number that shows what you typed.
4. It reruns the program and checks the output. It also runs your original, unmodified program and checks that the two agree. If anything differs, it undoes the edit and says why.

## Limits

- Plain scripts only. No `import`, TypeScript or frameworks. React support is an experiment (`src/react.js`).
- It changes one number or piece of text at a time (a name used in several places changes in all of them), or removes or duplicates one row of a list. It adds no other code.
- Output that arrives later, from a promise or a timer, can be edited but not dragged. Use `editLater` instead of `edit` for it. Waiting on a real network is not supported.
- What a program writes with `document.write` while it starts is put at the end of the page, as if its script stood there. Scripts written that way are not run.
- `eval("...")` runs where it stands and sees the names around it, but a number written inside its text can only be changed when the text is one plain sum. In code run by `(0, eval)(...)` or `new Function`, too, only plain sums are followed. A function that calls itself more than about 3,000 deep may be stopped.
- Programs heavy on JSON or dates run several times slower while Backwrite watches them.
- Selecting a row in a very long list can be slow: about 2 seconds for 1,000 bars scaled to the tallest one.
- So that a program can print its own functions, `Function.prototype.toString` is replaced while a program is alive. `program.dispose()` (or `destroy()` on what `live` returned) puts it back. A function logged to a browser's own console still shows Backwrite's version of the code.
- Counts and lengths (`list.length`), yes/no results and data from outside have no trail back.
- Several changes often give the same result. It makes a reasonable guess, shows the others, and can be told to ask.
- "Exact" means the output reads as you typed it. A number may be written the program's own way: type "5.0" where it prints whole numbers without a point, and it shows "5" and says so in `note`. If the program shows two decimals, the number behind it may have more.
- Dragging works on HTML and SVG shapes, not canvas. SVG paths can't be reshaped, and shapes that keep moving by themselves are hard to catch.
- If one end of a shape is fixed by the page, pulling that end moves the other one.
- An edit reruns the program from the start, so anything a user had clicked or typed is lost.
- Code that measures the page (such as `getBoundingClientRect`) skips the comparison with the original program.
- Tested in Chrome, Firefox and WebKit on a computer. Dragging by touch was tried only in an emulated phone.
- **This runs the code you give it.** Only run code you trust. The playground runs code in a sandboxed frame.

## Tests

`npm install && npm test` (the browser tests need Google Chrome). For other browsers: `npx playwright-core install firefox webkit`, then `BROWSER=firefox npm test`. How the strangers' programs were chosen and tested is in `docs/testing.md`.

Results on 24 December 2026:

| Check | Result |
|---|---|
| First exam, 65 edits, written before the engine | 61 as expected on the first run, 65 after tuning |
| Second exam, 31 edits, written after tuning | 29 on the first run, 30 now |
| Removing and duplicating rows, first exam: 43 programs, written before the code | 38 on the first run, 43 now |
| Removing and duplicating rows, second exam: 20 programs, written after tuning | 19 on the first run, 20 now (the miss was a wrong check in the test, not in the code) |
| Random list layouts, checked without backwrite | 1,500 of 1,500 |
| Random formulas, checked without backwrite | 1,341 accepted, all correct; 156 refused |
| Same behaviour as plain code: tutorial snippets from 30 Seconds of Code | 223 of 224 (the other prints a random ID) |
| Same behaviour: test262 language tests | 10,452 pass, 74 fail (99.3%). A further 10,172 were not run: they need modules, async, `eval` or other things outside version 1, or don't run in this setup |
| 30 strangers' programs, before the fixes: 99 edits | 41 correct, 12 silly, 11 fairly refused, 25 should have worked, 4 wrong, 6 crashed |
| 15 more strangers' programs, after the fixes: 51 edits | 25 correct, 2 silly, 19 fairly refused, 5 should have worked, 0 wrong, 0 crashed. Two wrong drags turned up in 7 extra pulls and were fixed afterwards |
| A ladder of 89 programs, from basics to small apps. First run of each step, before anything was fixed for it | 81 of 129, then 61 of 69 and 57 of 64 edits right or fairly refused. One wrong edit was found on the way and fixed. The engine from before the ladder gets 43 of 69 and 34 of 64 on the last two |
| 201 real snippets from MDN and Rosetta Code that no fix had seen: 396 edits | 231 right, 165 refused, 0 wrong. An AI reader found 18 of the 231 silly, though exact. 8 programs did not load. The engine from before the last round of fixes gets 215 right. More in `docs/testing.md` |
| Drag exam, 13 new strangers' programs, pulled up, down, left and right | First run found two bugs that misplaced or half-finished 18 pulls. Now 89 pulls: 17 followed the pointer, 10 moved the shape's other end because the near one is fixed, 62 did nothing or were refused, 0 wrong |
| The same pulls on 7 earlier programs | Found one more bug. Now 62 pulls: 12, 12, 38 and 0 wrong |
| X-ray, first exam: 52 small programs and pages of our own, half with a seeded fake. The half that was locked until the rules were finished: 122 numbers, 13 fakes | First run: the right kind for all 122; 9 of 13 fakes noted, no false alarms. After three more fixes 11 of 13. Changing the data and looking for what stays the same also finds 9, with 20 false alarms. More in `docs/testing.md` |
| X-ray on public pages it had not seen: 25 pages with 485 numbers, then, after fixes, 15 with 235 | First 6 notes, all of them false alarms (2 pages). Then none. No real mistake turned up on any of them, so how many it would find there is unknown |
| Browser tests in Chrome, Firefox 162 and WebKit 27 (Safari's engine) | All pass in all three |

## Credit

The idea belongs to a line of research led by [Sketch-n-Sketch](https://ravichugh.github.io/sketch-n-sketch/) (Ravi Chugh, Mikaël Mayer, Brian Hempel and others). [Carbide](https://alpha.trycarbide.com/) ran JavaScript backwards in 2016, [g9.js](https://github.com/bijection/g9) made drawings draggable, and [Marx](https://arxiv.org/abs/2611.38201) (2026) traces JavaScript values for editing by hand. backwrite's aim is narrower: a small library for ordinary scripts.

MIT licence. The built files include other people's work, listed in `THIRD_PARTY_LICENSES.md`.
