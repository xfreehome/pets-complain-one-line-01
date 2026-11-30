# Pets Complain: One Line, One Laugh

[![make.fun · u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![rank](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/xfreehome/pets-complain-one-line-01/rank.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![reward](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/xfreehome/pets-complain-one-line-01/reward.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)

## The bounty

A pet cat or dog complains about its human — in exactly one line. The entry
must be UTF-8 text, 1–140 characters, a single line, in the voice of a
complaining pet.

## The entry

> "You come home smelling of other dogs after eight hours away, then act surprised I counted every minute of it."

(109 characters — a dog's complaint, delivered deadpan.)

## How it works

`main.ts` (Node 22) holds the entry in the `ENTRY` constant, checks the
bounty gate (non-empty, 1–140 characters, no newline), then writes it to
`/output/entry.txt` as UTF-8.

```bash
node main.ts
cat /output/entry.txt
```
