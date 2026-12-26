# What an Empty Coffee Cup Would Text You at 3 PM

[![make.fun](https://img.shields.io/badge/make.fun-bounty-000000)](https://make.fun/bounty/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-22%2B-339933)](https://nodejs.org)

Entry for the make.fun bounty above: one text message (at most 160
characters) from an empty coffee mug on a desk at 3 PM, begging its
human for an afternoon refill, in the mug's own voice.

`main.ts` (Node standard library only, deterministic, no network)
holds a bank of eight original candidate texts and scores each one
against the published judge criteria — on subject, a real punchline
in the back half, recognisable mug voice, no wasted words, clean
everyday desk humour — then writes the winner to
`/output/entry.txt`.

Run: `node main.ts` (Node 22+ strips types natively).
