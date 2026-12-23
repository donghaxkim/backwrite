# Tested on programs we did not write

Small public JavaScript programs, each by a different author, at pinned commits. Their code is not copied here. For every exam the rules and the list were committed before any program was run, and nothing was swapped out afterwards. One reader judged the results, so read them as a careful sample and not a benchmark.

| Exam | List | What was tried |
|---|---|---|
| 1 | `test/strangers/list.json`, 30 programs | Three numbers, one label and one drag each |
| 2 | `list-fresh.json`, 15 programs, after fixing what exam 1 broke | The same |
| 3 | `list-drag.json`, 13 programs | Up to three shapes each, pulled 30 px up, down, left and right |

An accepted edit is checked by running the new source with no Backwrite.

## Exams 1 and 2

| | Exam 1 | Exam 2 |
|---|---|---|
| Loaded and could be edited, with their own page | 14 of 30 | 15 of 15 |
| Edits tried | 99 | 51 |
| Correct | 41 | 25 |
| Right on screen, but a change no person would make | 12 | 2 |
| Fairly refused | 11 | 19 |
| Should have worked | 25 | 5 |
| Wrong but accepted | 4 | 0 |
| Crash or freeze | 6 | 0 |

In exam 2, seven extra pulls outside the plan found two that were wrong and accepted. That bug was fixed.

## Exam 3: dragging

The first run marked 57 of 104 pulls wrong. 39 of those were the exam's own fault: it blamed Backwrite when a page reacted to a press, animated itself, or moved the end of a shape that was free to move. The rules were corrected, and the corrections are written at the top of `test/strangers/drag.mjs`. The other 18 came from two real bugs:

1. On pages with CSS transitions, bars landed about 8 px away from the pointer (16 pulls).
2. In a shrunken SVG drawing, a shape that had fallen behind was still accepted (2 pulls).

Pulling seven programs from exam 2 in new places found a third: a tick on a dial could swing far to the side.

After the fixes, over the same programs:

| | Exam 3 | 7 programs from exam 2 |
|---|---|---|
| Pulls | 89 | 62 |
| The edge under the pointer followed | 17 | 12 |
| That edge is fixed by the page, so the other end moved | 10 | 12 |
| Refused, or nothing to drag | 62 | 38 |
| Wrong | 0 | 0 |

Two of the 13 programs move by themselves and got no pulls. Most refusals are pulls in a direction the program never sets, such as a bar pulled sideways, or sizes that come from random numbers or from measuring the page.

These are results on programs the fixes were made against. The fixes have not faced a new set yet.

## The ladder

89 programs written for this test, in twelve levels: basics, functions, collections, text and dates, classes and generators, algorithms, async code, newer syntax, pages, and small apps. Each comes with edits and what the new code should contain, all written before the first run (`test/ladder/`). They were written by the same AI that works on Backwrite, so read this as a wide checklist and not as an outside opinion.

| First run of each step | Programs | Right or fairly refused | Same step, engine from before the ladder |
|---|---|---|---|
| Climb 1 | 48 | 81 of 129 | the same |
| Climb 2, after fixing what climb 1 broke | 24 | 61 of 69 (1 wrong, 1 crash) | 43 of 69 (2 wrong) |
| Climb 3, after climb 2 | 17 | 57 of 64 (0 wrong, 0 crashes) | 34 of 64 |

After the fixes: 126, 68 and 57. What is left is mostly a different choice from the one written down, not a wrong result. Two in climb 3 fail only because the runner trims a space; typed into the page, they work.

Separately, one tester only tried to break the engine: 167 programs by hand and about 5,000 random ones. It found 3 kinds of wrong edit, 18 ways a watched program behaved differently, 3 crashes and 3 freezes. All but 4 of the differences are fixed.

## Run it

```
node test/strangers/fetch.mjs                      # exam 1; FRESH=1 or DRAG=1 for the others
node test/strangers/run.mjs                        # exam 1; FRESH=1 for exam 2
DRAG=1 node test/strangers/drag.mjs                # exam 3
node test/ladder/climb.mjs climb-3.txt             # the ladder: climb-1, climb-2 or climb-3
```

Programs are downloaded to a folder outside this repository. Set `STRANGERS` to choose where.
