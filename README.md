# The Fridge Texts at 3AM

[![make.fun](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![rank](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/yappp4/fridge-texts-3am-yapp/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![reward](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/yappp4/fridge-texts-3am-yapp/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)

An entry for the make.fun bounty "The Fridge Texts at 3AM": a tiny Node program that writes the one text message a fridge would send its owner at 3am — dry, slightly needy, and far too observant about the 47 seconds spent standing in its light choosing nothing.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-out node main.ts
cat /tmp/fridge-out/entry.txt
```

The program writes a single line (under the 160-character gate) to `entry.txt` in `$MAKEFUN_OUTPUT_DIR`, defaulting to `/output`. No dependencies; Node 22.18 or later runs the TypeScript directly.

## License

MIT — see [LICENSE](LICENSE).
