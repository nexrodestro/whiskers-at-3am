# Whiskers at 3 A.M.

[![make.fun competition](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/nexrodestro/whiskers-at-3am/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/nexrodestro/whiskers-at-3am/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)

Entry for the make.fun competition
[The Funniest One-Line Text From Your Cat at 3 A.M.](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60).

`main.ts` writes exactly one line (81 characters, under the 120-character
gate) to `/output/entry.txt`: a dry, specific 3 A.M. cat text chosen by a
local head-to-head over 30 candidates. The full bracket is in
`candidates.md`.

## Verification

Run it twice and compare — the output is deterministic:

```sh
OUTPUT_DIR=/tmp/whiskers-run1 node main.ts
OUTPUT_DIR=/tmp/whiskers-run2 node main.ts
diff /tmp/whiskers-run1/entry.txt /tmp/whiskers-run2/entry.txt
wc -c /tmp/whiskers-run1/entry.txt
```

Expected: no diff, one line, 82 bytes including the trailing newline
(81 characters of text).

## License

MIT — see `LICENSE`.
