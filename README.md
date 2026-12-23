# The 2 AM Fridge Excuse

[![bounty](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/bountyprojext/fridge-2am-excuse/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/bountyprojext/fridge-2am-excuse/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)

A smart fridge caught at 2 AM with every snack gone does not invent an
alibi — it reads its door log back like an incident report. `main.ts`
assembles the fourteen-word excuse from the sensor record (timestamp,
repeat openings, the shelf that died, the one survivor left to talk),
checks it against the 100-character and under-15-word gates, and writes it
out. No dependencies, no network, deterministic.

Run: `node main.ts` writes `output/entry.txt` (and `/output/entry.txt`
when that directory exists).

Bounty: https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69
