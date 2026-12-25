# Long real code

Programs of 100 lines and more from public GitHub repositories, by many authors. Their code is not copied here: only repository, commit, path and hash. The rules below, the lists and the runner were committed before Backwrite had run any of these programs.

Set A was read and used for fixing first. Set B stayed locked until those fixes were finished; its first run, on 24 December 2026, is the test. Since then it has been used for fixing too.

## Rules
1. **Where from?** The searches in `sources.mjs` (console programs and pages, nine subjects each), GitHub's best match, first 40 each. Not: authors of earlier exams, forks, TypeScript, over 60 MB.
2. **Which first?** Repositories by the SHA-256 of "backwrite-long" + name, one subject after the other. In a repository, files by the SHA-256 of its name + path, at most 10 are tried.
3. **What is a program?**
   - *Console*: a `.js` file that prints something. If it uses `import`, `require` or `module.exports` it is bundled by esbuild into one plain script, not minified, together with its own files and npm packages. A test file is a program too: it is bundled with what it tests, and `expect(x)` prints `x` instead of checking it (`expect.js`). That is the mechanical "small use" of a module.
   - *Page*: an HTML file with its own CSS and all its scripts, in page order. Modules are bundled. Libraries from a CDN are taken from npm, unminified, and put in their place; scripts from elsewhere that show nothing (icons, visitor counters, Tailwind) are left out. No JSX. Pages that hide their code or tell people to paste a command somewhere are left out.
4. **Can it be tested at all?** Decided by the plain program only: it parses, ends within 5 seconds, throws nothing, shows the same thing twice (the second time after a longer wait) and shows at least 5 texts or numbers (pages: that are not in the HTML file). No network, dialogs, workers, files, or minified code.
5. **Size**: lines that are not blank in the one script that Backwrite gets, libraries included. L1 100-249, L2 250-599, L3 600-1499, L4 1500 and more. At most 14 programs per kind and size, 3 per subject in each, 2 per author (never in the same size), and 5 pages with libraries per size.
   The search was stopped when 109 of 112 places were taken (850 and 1,400 repositories looked at); only L4 is not full.
6. **Sets**: each kind and size in the order of its hash, by turns to A and B.
7. **Edits**, five by rule: `first` number +1, a `word` in the middle output becomes "Zebra", the `last` number doubled, the number in the `middle` output with one +1, and the first word of the `longest` text becomes "Zebra". The same edit twice counts once.
8. **Verdicts**: as in `../README.md`. RIGHT and WRONG are read from the new source with no Backwrite. An edit over 10 seconds is marked `slow`. One program at a time, 60 seconds for loading and all its edits; what was not reached is NO TIME LEFT.

## Corrected after the first look at set A, before set B was ever run
All by rule, for both sets at once, and nobody looked at set B (`repair.mjs`).
- `import test from 'node:test'` got the wrong stand-in, so three programs in A and one in B only printed the names of their tests. Put together again; the three were run again.
- The hash of a bundled test depended on where this repository is. Now it does not.
- One page in A was scrambled code that asks people to paste something into their terminal. It is left out, so A has 54 programs.
- The exam itself did not find two texts in A. Those two pages were run again.
- In A, an edit in money with a decimal comma counts as WRONG although the program shows the right amount ("7" was asked, "70" is shown).

The edit rules treat a printed `true` or `false` as text. Nobody would turn those into "Zebra", so their refusals (9 in A) are fair.

## Run
```
LONG=folder node test/real/long/fetch.mjs A                  # download, at the pinned commits
LONG=folder OUT=results.json node test/real/long/exam.mjs A   # one at a time; add part of an id or path to run only that
```
`why.mjs` and `why-page.mjs` show what goes wrong when a program or page, or a small file of your own, is loaded.

`sources.mjs`, `pick.mjs console`, `pick.mjs pages` and `pick.mjs lock` made the lists. Console programs run in `node --permission` (reading files only) without a network, pages in a sandboxed frame.

## Set B
The first run, with the engine frozen before, and the same programs after the fixes that it led to. The second column says only that those causes are gone.

| | First run | After the fixes |
|---|---|---|
| Load | 52 of 55 | 55 of 55 |
| Edits right | 105 of 207 | 117 of 221 |
| Edits wrong | 0 | 0 |

The three that did not load: `customElements.define` a second time on the same window (`src/tags.js`), the document of the window reached by another name, as in `(function (global) { global.document... })(window)`, and `const app = ...; window.app = app` on a page with a button that names it.
Most of what is refused is fair by the rules of the edits: yes/no answers and names of properties that should read "Zebra", counts, today's date, sums over nothing. Two causes among them were not: a number that a parser reads letter by letter, and "7" typed where the program writes "07".
