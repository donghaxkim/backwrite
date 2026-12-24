# Real code

Programs written by other people, in three tiers. Their code is not copied here, only where it is, at a pinned commit, with a hash.

| Tier | Source | What it is |
|---|---|---|
| examples | [mdn/interactive-examples](https://github.com/mdn/interactive-examples) `live-examples/js-examples` | One feature each, by many contributors |
| tasks | [acmeism/RosettaCodeData](https://github.com/acmeism/RosettaCodeData) `Task/*/JavaScript/*.js` | Whole solutions to set problems, by many people over many years |
| pages | Public repositories, found by the searches in `../strangers/select.mjs`, not used in any earlier exam, one per author | Web pages with their own HTML and CSS |

## Rules, fixed before any program was run with Backwrite
1. **Can it be tested at all?** Decided by the plain program only. It must parse as a script, finish within 2 seconds, throw nothing, print (or show) the same thing twice, and print at least one text or number. It must not use `require`, `import`, `process`, `prompt`, `alert`, `WScript`, workers or the network. Tasks: at least 4 lines. Pages: at least 5 texts that are not in the HTML file.
2. **Which ones?** Sorted by the SHA-256 of "seed + path", seed `backwrite-real`. The first that pass fill set 1, the next fill set 2: 150 examples, 150 tasks and 30 pages each, as far as there are enough. Nobody chooses.
3. **Which edits?** Up to three per program, by rule, from what the plain program shows:
   - `number`: the first output with a number in it. The first number in it goes up by 1, in its last decimal place.
   - `word`: the middle output among those with a word of three letters or more. Its first such word becomes "Zebra".
   - `last`: the last output with a number in it. The last number in it is doubled.
4. **Verdicts.** The new source is run with no Backwrite.
   - RIGHT: the same output reads as asked. WRONG: it does not.
   - DIFFERENT: the program does not print the same with and without Backwrite, before any edit.
   - NOTICED: Backwrite itself saw such a difference and turned edits off.
   - CRASH, HANG (over 10 seconds).
   - REFUSED, with the reason. Reading decides later which refusals are fair. Many are: most of these numbers are counts, and a random number often can't be reached at all.
5. Set 2 is locked at the same time as set 1 and is not run until the fixes from set 1 are finished. Set 3 is what was left after sets 1 and 2 (122 examples, 79 tasks, no pages). It was locked before the fixes from set 2 were merged and was first run after them.
