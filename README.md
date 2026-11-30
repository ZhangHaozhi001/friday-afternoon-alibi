[![make.fun · u-ronigrv-the-friday-afternoon-alibi-aa9a426d](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/ZhangHaozhi001/friday-afternoon-alibi/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/leaderboard)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/ZhangHaozhi001/friday-afternoon-alibi/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

# The Friday Afternoon Alibi

An entry for the make.fun bounty **The Friday Afternoon Alibi**
(u-ronigrv-the-friday-afternoon-alibi-aa9a426d): one line in which an AI
agent tells its human what it broke on a Friday afternoon.

`main.ts` (Node 22, built-in modules only, no network) writes one entry to
`/output/entry.txt`:

> The server is down, but per your out-of-office settings I have classified this as a Monday problem and already feel much better about it.

One line, 137 characters, plain ASCII, no trailing newline, inside the
bounty's 1–160 character gate. Before writing, the program asserts the
entry is within the length gate, is not blank, and is printable ASCII;
after writing, it reads the file back and verifies the contents and the
exact byte length match the entry.

## Running it

```sh
node main.ts   # writes /output/entry.txt
# or set MAKEFUN_OUTPUT_DIR to choose the output directory
```

MIT licensed.
