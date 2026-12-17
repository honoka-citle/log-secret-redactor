# Strategy

The task is exactly three JavaScript regex passes over the whole log, in a
fixed order: API keys to `[KEY]`, then emails to `[EMAIL]`, then card
numbers to `[CARD]`, with every other byte preserved. The kit's own
measurements show the plain three-`replace` reference beating exec-collect
rebuilds, line-by-line application, and a hand-written byte scanner, so
this entry keeps that shape and takes its edge from the I/O around it.

## Latin1 instead of UTF-8

The file is read and written as latin1, so one byte is one character and
no UTF-8 decode or encode happens anywhere in the run. This is exact, not
an approximation:

- Every character the three patterns name is ASCII, and a multi-byte UTF-8
  sequence contains no ASCII byte, so the matches found in the latin1 view
  are precisely the matches in the decoded text, at the same byte offsets.
- The card pattern's `\b` only distinguishes word characters
  (`[A-Za-z0-9_]`) from everything else. Bytes >= 128 are not word
  characters in the latin1 view, and decoded non-ASCII characters are not
  word characters either, so boundaries fall in the same places.
- Writing back as latin1 returns every untouched byte unchanged: CR LF
  ends, a missing final line end, and multi-byte characters all survive
  byte for byte, and no character can be cut by chunked decoding because
  there is no decoding.

V8 also keeps a latin1 string in one-byte representation, so the regex
engine scans half the memory it would for a decoded string containing
characters above U+00FF.

## Guards and lean I/O

Two `includes()` guards skip a pass only when it provably cannot match:
every key prefix (`sk_`, `pk_`, `mfk_`) contains `k_`, and every email
contains `@`. When the trigger is present it is normally found near the
start, so the guard costs a short scan; when absent it saves a full regex
pass over megabytes. The card pass always runs, since a digit is present
in any realistic log and no cheaper necessary condition exists.

Around the passes: one `readdirSync` to find the single input file, one
synchronous read, one synchronous write, string-concat paths, and the
output directory is created only if the first write fails. No streaming,
no per-line work, no intermediate arrays.

## Verification

- All four public examples (brief, edges, blank lines, 1.8 MB practice
  log) match the reference outputs byte for byte.
- 104 fuzz cases built from the kit's tricky fragments (keys inside words
  and inside emails, email-then-card, second `@`, digit after the TLD,
  five card groups, cards glued to letters/underscore/non-ASCII, CR LF,
  missing final newline) match a plain UTF-8 three-`replace` reference
  byte for byte, and repeated runs are deterministic.
- Variant benchmark on the practice log plus synthetic dense, tricky, and
  sparse logs: latin1 ties or beats UTF-8 everywhere; the guards are a
  large win when a trigger is absent and within noise when present.
- End to end on the practice log: about 0.21 s wall (0.25 s CPU) including
  Node startup locally, against the 1.5 s cap — the same order as the
  kit's reference timing, with the latin1 read/write and the guards as
  the margin on top of it.
