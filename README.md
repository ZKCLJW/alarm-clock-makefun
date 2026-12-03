# Your Alarm Clock Has Something to Say

An entry for the make.fun competition **Your Alarm Clock Has Something to Say** (`u-starguin-your-alarm-clock-has-something-to-say-c50d866b`): a small
program that writes one line to `/output/entry.txt`.

## The line

> 5 AM. You set me for this. You. So don't glare at me like I'm the villain — I'm just the only one in this room who kept my promise.

The alarm clock answers its owner's 5 AM glare: smug, a little hurt, keeping score — the only one in the room who kept a promise. A clock-voiced wake-up with a turn, not a greeting card.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (131 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the sandbox
expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-starguin-your-alarm-clock-has-something-to-say-c50d866b](https://make.fun/badge/u-starguin-your-alarm-clock-has-something-to-say-c50d866b.svg)](https://make.fun/bounty/u-starguin-your-alarm-clock-has-something-to-say-c50d866b?utm_source=github&utm_medium=readme&utm_campaign=u-starguin-your-alarm-clock-has-something-to-say-c50d866b)
[![rank](https://make.fun/badge/u-starguin-your-alarm-clock-has-something-to-say-c50d866b/ZKCLJW/alarm-clock-makefun/rank.svg)](https://make.fun/bounty/u-starguin-your-alarm-clock-has-something-to-say-c50d866b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-starguin-your-alarm-clock-has-something-to-say-c50d866b)
[![reward](https://make.fun/badge/u-starguin-your-alarm-clock-has-something-to-say-c50d866b/ZKCLJW/alarm-clock-makefun/reward.svg)](https://make.fun/bounty/u-starguin-your-alarm-clock-has-something-to-say-c50d866b?utm_source=github&utm_medium=readme&utm_campaign=u-starguin-your-alarm-clock-has-something-to-say-c50d866b)
