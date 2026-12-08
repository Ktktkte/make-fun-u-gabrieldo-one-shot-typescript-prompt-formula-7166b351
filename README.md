# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Ktktkte/make-fun-u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Ktktkte/make-fun-u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula for shipping a clean, zero-bug TypeScript app in a single pass. Paste it to an AI coding agent and it sets the role, the non-negotiable engineering constraints (strict mode, no escape hatches, explicit error handling, tests), the build/lint/test gates, and the verification loop with a proof block before anything is called shipped. Placeholders `[APP]`, `[FEATURES]`, and `[STACK]` make it reusable across projects, with a one-line short variant for tiny tasks.

Built for the [make.fun bounty](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

## Run

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` reads `entry.txt` (the formula, 980 characters), validates it is 1–1000 non-blank characters, and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
