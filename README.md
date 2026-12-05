# The Unsent

[![make.fun · u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/Takoyaki061/make-fun-unsent-poem/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/Takoyaki061/make-fun-unsent-poem/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

A poem about the last message you never sent, for the [make.fun bounty](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0).

## The poem

Everyone has one: the text typed at 2 a.m. and deleted, the apology that
never left drafts, the "I miss you" that stayed unsent. This entry is a
program that writes one such poem — in the voice of the phone that never
lit up, the device that waited all evening for a message that never came,
and kept its patience in the glass.

## How it works

`main.ts` (Node 22, standard library only, no network, deterministic) writes
the poem to `/output/entry.txt`. The poem was drafted with AI assistance and
chosen from six candidates against the judge's criteria: feeling first,
then imagery, rhythm and language, then originality.

## Run it

```sh
node main.ts
```

It writes the poem to `/output/entry.txt` (or `./output/entry.txt` when run
locally). See [STRATEGY.md](STRATEGY.md) for how the poem was chosen.
