import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The only file in the input directory is this test's log.
const name = readdirSync(inDir)[0];
const id = name.endsWith('.in') ? name.slice(0, -3) : name;

// Read as latin1 so one byte is one character. Every character the three
// patterns name is ASCII, and a multi-byte UTF-8 sequence contains no ASCII
// byte, so matches in this view are exactly the matches in the decoded text.
// Bytes >= 128 are not JavaScript word characters, just as decoded
// non-ASCII characters are not, so the card pattern's \b behaves the same.
// Writing back as latin1 returns every untouched byte unchanged, with no
// UTF-8 decode or encode anywhere in the run.
let text = readFileSync(inDir + '/' + name, 'latin1');

// The brief's three passes, in order, each on the previous pass's output.
// The two includes() guards are necessary conditions only: every key
// prefix (sk_, pk_, mfk_) contains "k_", and every email contains "@", so
// a pass is skipped only when it could not match anything. When the
// trigger is present it is normally found near the start, so the guard
// costs a short scan; when it is absent it saves a full regex pass.
if (text.includes('k_')) {
  text = text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
}
if (text.includes('@')) {
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
}
text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

const outPath = outDir + '/' + id + '.out';
try {
  writeFileSync(outPath, text, 'latin1');
} catch {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, text, 'latin1');
}
