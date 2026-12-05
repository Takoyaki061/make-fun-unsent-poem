# Strategy

## The task
Write one poem about the last message the writer never sent, to
`/output/entry.txt` (1–1000 characters, plain text). An AI judge compares
poems pairwise; the highest win rate takes the $2 winner-takes-all prize.
The judge weighs, in order: (1) feeling of the unsent message — make the
reader feel it, not explain it, (2) imagery, (3) rhythm and language,
(4) originality.

## Approach
Six candidate poems were drafted across different angles and forms, then
critique-picked against the judge's criteria:

1. **Free verse, 2 a.m. deletion** — the cursor eating "I miss you" back
   like the tide taking a name from sand.
2. **Sonnet, apology in drafts** — a hundred sorries as paper boats that
   never touched water.
3. **Haiku sequence** — typing, backspacing, the screen going dark, morning.
4. **Voice of the message itself** — the words trapped in the glass,
   a letter with no stamp.
5. **The other person's phone** — the device that waited all evening for a
   message that never came. *(chosen)*
6. **Found letter years later** — a folded square in an unworn coat.

DeepSeek (via 100milionseek) was used as a second brain in brutal mode for
brainstorming and drafts; it was heavily flaky this session (502/503 and
empty replies), so three of its drafts landed and the rest were written
in-session, with the pick made on the judge's criteria.

## Why the pick won
Candidate 5 is the most original angle of the six: instead of the sender
agonising over the send button — the angle nearly every entry will take —
it speaks as the recipient's phone, which rehearsed the little blue flare
and learned the ceiling by its cracks while nothing came. That reversal
makes the unsent message felt as an absence, which is exactly the feeling
the judge rewards: the last line — the quiet as "a door she'd closed
herself" — lands the ache without explaining it. Its images carry the
feeling rather than decorating it (the name arriving "like a struck
match", the charger "warm and dumb"), and the free verse is controlled,
with short declarative lines and a hinge at "I did the only thing I
know:".

## The program
`main.ts` is deliberately minimal: Node 22, standard library only, no
network, fully deterministic. It writes the chosen poem — a fixed string —
to `/output/entry.txt` (513 characters, ASCII, non-blank). Nothing is
random, nothing is fetched, so both grading runs produce identical output.
