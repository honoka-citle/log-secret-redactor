[![make.fun · u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/honoka-citle/log-secret-redactor/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/honoka-citle/log-secret-redactor/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

# Fastest Log Secret Redactor: Mask PII & Keys

Entry for the make.fun bounty
[Fastest Log Secret Redactor: Mask PII & Keys](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f):
mask every API key, email address, and card number in a log, in that
order, leaving every other byte unchanged, as fast as possible.

The program reads the single log file in the input directory
(`MAKEFUN_INPUT_DIR`, default `/input`) as latin1 — exact here because
every pattern character is ASCII — applies the brief's three regex
replacements (`[KEY]`, then `[EMAIL]`, then `[CARD]`, each on the
previous pass's output, skipping a pass only when a necessary trigger
substring is absent), and writes the result to the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`) under the same id with a
`.out` suffix. See `STRATEGY.md` for why this is byte-exact and fast.

## Run

```sh
mkdir -p in out
cp your-log.in in/
MAKEFUN_INPUT_DIR=in MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/your-log.out
```

Requires Node.js 22 or later; standard library only.
