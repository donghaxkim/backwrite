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

## Real code from public repositories

Snippets of real JavaScript that anyone can look up: the examples of [MDN](https://github.com/mdn/interactive-examples) and the solutions of [Rosetta Code](https://github.com/acmeism/RosettaCodeData). A program was taken in a fixed random order if it runs on its own, prints a number or text, and does the same thing twice. Nobody looked at whether Backwrite could handle it. Each gets up to three edits, made by a rule and not by a person: a number raised by one, a word replaced, and the last number doubled. The lists and the rules are in `test/real/`. The code itself is not copied here.

Three sets, each locked before it was run. After a set was run it was used to find and fix failures, so only its **first** run counts as a test. The engine from before this exam ran sets 2 and 3 as well, to compare.

| First run | Programs | Loaded | Edits right | Refused | Wrong | Froze or crashed |
|---|---|---|---|---|---|---|
| Set 1 (engine from before) | 300 | 287 | 279 | 318 | 0 | 9 edits, 3 programs |
| Set 2 | 300 | 294 | 332 | 293 | 3 | 0 |
| Set 2, engine from before | 300 | 294 | 320 | 298 | 3 | 6 edits |
| Set 3 | 201 | 193 | 231 | 165 | 0 | 0 |
| Set 3, engine from before | 201 | 194 | 215 | 179 | 0 | 2 edits, 2 programs |

The three wrong edits gave the edited line the value that was asked for, but switched off an `if`, so that another line was no longer printed, and Backwrite did not say so. Now it does.

"Right" only means that the program then prints exactly what was typed. That can still be a silly change, such as turning the title "First 20" into "First 21" above a list of 20. So every right edit was read next to its source, 34 pages of real web apps included for sets 1 and 2:

| | Read | What a person would change | Fine, but another place is as good | Silly |
|---|---|---|---|---|
| Set 1 | 312 | 243 | 38 | 31 |
| Set 2 | 360 | 304 | 15 | 41 |
| Set 3, after rules against silly edits | 231 | 203 | 10 | 18 |

Replaced words are nearly always fine. For numbers alone, 41 of 232 were silly in set 2 and 18 of 167 in set 3.

The same lists again with the finished engine, now that every set has been used for fixing: 309, 320 and 225 edits right, 2 marked wrong for the reason above, none frozen or crashed. The counts went down where silly edits are now refused. Of the 34 pages all load the same, and 65 of 98 edits are right.

Read these numbers with care. The readers were AI agents, a different one each time, and not people. Most programs are short examples and puzzles. About four in ten edits are refused. In set 3 the reader agreed with most refusals, but found about thirty of the 165 where a person would expect the edit to work, and about fifteen reasons that were false or misleading. Programs that work very hard are stopped: 7 of the 201 in set 3.

## Long programs

Real programs of 100 to 28,000 lines from GitHub, at most two per author, half console programs and half pages with their own HTML and CSS. Lines that are blank don't count. Up to five edits each, made by a rule. Set B was locked before set A was run, and was first run after the fixes from set A. Most of the console programs are test files joined with the code they test, because few long console programs run on their own.

| First run | Programs | Loaded | Edits right | Refused | Wrong | Froze or crashed |
|---|---|---|---|---|---|---|
| Set A, version 0.4 | 54 | 47 | 121 | 78 | 1 | 0 |
| Set B, after the fixes | 54 | 51 | 105 | 102 | 0 | 0 |

The wrong one asked for "1.000,7" and got "1.000,70". Most refusals in set B are fair: counts, today's date, and yes/no answers or names that the rule wanted to read "Zebra". After the fixes that set B led to, all of its programs load and 117 of 221 edits are right. Loading took 50 to 90 thousandths of a second for most short programs, and up to 2 seconds for the longest.

## Pages that AI tools wrote

The question here was how useful this is where people would most like it: on pages made with Claude, Lovable, Bolt or v0. A page counts if its repository says so itself. Each set has 15 single pages and 15 React projects. Every text on the first screen was sorted by where it comes from, and up to 8 per page were edited by a rule. Shares are weighted by how often each kind of text is seen.

| First run | Pages | Loaded | Texts Backwrite can change | Find-and-replace of a text that occurs once | Wrong |
|---|---|---|---|---|---|
| Set A, before the fixes | 30 | 28 | 33% | 49% | 0 |
| Set A again, after them | 30 | 29 | 95% | 48% | 0 |
| **Set B, locked, after the fixes** | 30 | 27 | **88%** | 53% | 0 |

The shares are of the texts on pages that loaded. The three pages of set B that did not load the same turned out to be faults of the exam: its plain copy of the page lost data or an event, and one word was changing by itself. After more fixes, now that set B has been seen too, all 30 load and it comes to 97%.

Before the fixes it did worse than find-and-replace, because it could not edit a page's own HTML, where 30 to 50% of these texts stand. Results that are really calculated are rare on such pages: 9% of the texts in set A, 2% in set B. So what helps most is finding which of several places a text comes from, and changing only that one. In set B, 40% of the texts occur exactly once in the source.

## X-ray

`program.xray()` says of every shown number where it comes from, and notes what stands out. The programs are in `test/xray/set.mjs`: 52 of our own, 26 honest and 26 with a seeded fake (a typed total, a typed percentage, a total that isn't the sum of its rows, an answer behind a check on the input, split digits, a sum made to look calculated). They were written before the code. Half were used while making the rules, the other half stayed locked until those were finished.

| Is this number one of the seeded fakes? | Found | Missed | False alarms | Honest programs with one |
|---|---|---|---|---|
| Tuning half: X-ray | 13 | 0 | 0 | 0 of 13 |
| Search the source for the number | 11 | 2 | 59 | 9 of 13 |
| Change the data, see what stays the same | 11 | 2 | 20 | 7 of 13 |
| **Locked half, first run: X-ray** | **9** | **4** | **0** | **0 of 13** |
| Search the source for the number | 12 | 1 | 63 | 11 of 13 |
| Change the data, see what stays the same | 9 | 4 | 20 | 7 of 13 |
| Locked half after three more fixes: X-ray | 11 | 2 | 0 | 0 of 13 |

| Is it typed in? | Right | Wrongly called typed in | Missed |
|---|---|---|---|
| Locked half, first run: X-ray | 68 | 0 | 0 |
| Search the source for the number | 66 | 9 | 2 |
| Change the data, see what stays the same | 20 | 9 | 48 |

So for finding fakes the two simple ways do as well or better, at the price of an alarm on most honest programs. Searching the source is also nearly as good at telling what is typed in. What they can't do is say where, how the rest was calculated, or that a check chose it. The two fakes still missed are a spare value (`stats.conversion || 4.9`) and a wrong answer in a table of known answers: the first is ordinary code, and the second is only described.

We wrote both halves, so they look alike, and real code is messier. On public pages:

| | Pages | Numbers | Notes on the first run |
|---|---|---|---|
| Dashboards and calculators, set 1 (used for fixing) | 18 | 760 | 3, all false alarms |
| Pool of strangers' pages (used for fixing) | 268 | 4,510 | 13, all false alarms |
| Set 2, unseen | 25 | 485 | 6, all false alarms, on 2 pages |
| Set 3, unseen, after the fixes from set 2 | 15 | 235 | 0 |

After the fixes there are none on any of them. But none of these pages turned out to have a mistake for it to find, so its use there is not shown. On most of the dashboards nearly every number is typed in, often straight into the HTML: they are templates.

What it says was read as well, by an AI agent and not by a person. That turned up untrue sentences that no exam had, all since fixed: numbers a page had made up itself called "from outside", an amount of 1 × $1,200 called typed in, an average over 15 rows that said 13 because two were 0, and "0% of the way up the axis" called data without effect. Expect more of that kind.

## Run it

```
node test/strangers/fetch.mjs                      # exam 1; FRESH=1 or DRAG=1 for the others
node test/strangers/run.mjs                        # exam 1; FRESH=1 for exam 2
DRAG=1 node test/strangers/drag.mjs                # exam 3
node test/ladder/climb.mjs climb-3.txt             # the ladder: climb-1, climb-2 or climb-3
REAL=folder node test/real/run.mjs list-3.json      # real code; see test/real/README.md
node test/xray/exam.mjs locked -v                  # X-ray's exam: tune or locked
node test/xray/fetch.mjs && node test/xray/real.mjs # X-ray on public dashboards ($XRAY says where they go)
```

Programs are downloaded to a folder outside this repository. Set `STRANGERS` to choose where.
