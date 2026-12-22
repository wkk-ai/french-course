# Brief for writing one module (5 hand-written units)

You write 5 files: `src/lib/units/mMM-u1.ts` … `mMM-u5.ts`. **Touch no other file** (other people are
editing the rest of the repo at the same time). Do not run `npm test`, `next build`, `git` or
`emit-unit-index`: the lead does that. Your only check is:

    npx tsx scripts/check-unit.ts src/lib/units/mMM-uU.ts --map

Run it after every file until it prints `OK`, and read the `--map` list (see "Tapping" below).

## Read first (in this order)
1. `docs/UNIT_WRITING_RULES.md` — the rules.
2. `docs/SYLLABUS_12_36.md` — your module's 5 units, grammar, theme and story month.
3. `docs/CAST.md` — the characters. Never contradict it.
4. `src/lib/units/kit.ts` — the `UnitSpec` type and the exercise helpers `ex(key)`.
5. Two finished examples to copy the shape from: `src/lib/units/m10-u4.ts` and `src/lib/units/m11-u2.ts`.
   Look at one earlier unit of the module before yours too (spiral items must review it).

## Shape of a unit (export `const MMMUU: UnitSpec`)
- `id: '22222222-0000-0000-0000-00000000MM0U'`, `key: 'mMMuU'`, `homeTitle` (French, 2–5 words), `homeFocus` (English, ≤ 80 chars), `title`, `goal`.
- `words`: core groups (12–18 words the lesson teaches, English meaning first) + a last group `'Also in the story'`
  with every other word of the reading and dialogue that has no dictionary entry yet (the checker tells you which).
- `chunks`: 5–8 whole phrases with meanings.
- `sections`: 2–4 short grammar sections, each a list of lines. Explain like to a beginner: rule, then 2–3 examples,
  English given. Use *italics* for French, **bold** for the key idea.
- `traps`: 3–5 real learner mistakes (Portuguese and English speakers).
- `reading`: paragraphs (strings). Length by level: A2 220–300 words · B1 260–360 · B2 320–450 · C1 380–550.
  Speech: write `X dit : « … »` (or a paragraph starting with « ») so each line shows on its own with a dash.
  Never two speakers inside one « ».
- `dialogue`: `{ title, setting, lines: [speaker, text][] }`, 12–14 lines. Setting says tu or vous.
- `exercises`: 26–30, at least 7 types: `match`, `read` (3), `tf` (2), `mcq` (3+), `cloze` (4), `conj` (2–3),
  `reply` (2), `register` (1), `order` (2), `toFrench` (3+), `toEnglish` (1–2), spiral `mcq` (2, on earlier
  units/modules, prompt starts with "Spiral (Module N): …"), `spot` (2).

## Rules the checker and the tests enforce
- Reading questions quote a French sentence from the reading in « … » and ask what it means. No plot-memory
  questions with cast names ("Where does Lucas go?" is rejected). Use "What does it mean?".
- `spot(sentence, errorWord)`: errorWord must be a whole space-separated word of the sentence and **not the last word**
  (the last word carries the full stop). Add words after it if needed.
- `order(sentence, english)`: sentence split on spaces; avoid punctuation inside.
- Verbs in `words` are infinitives (`pos: 'verb'` must end in er/ir/re/oir). A conjugated form never goes in `words`.
- Never add a very common word to `'Also in the story'` with another meaning (le, la, les, en, y, son, bon, avoir,
  passer, été, devoir, place…). Use a phrase entry instead (`'un avoir'`, `'un devoir'`). The checker warns you.
- `toFrench` / `cloze` / `conj` answers: list every natural correct variant (tu/vous, on/nous, with and without
  `est-ce que`, straight ' and curly ’ apostrophes, digits). The grader ignores accents, case and final punctuation.
- Distractors are real learner mistakes, never jokes, and must be clearly wrong.

## Tapping (every word must open the right dictionary entry)
The checker lists words with no entry: add them to `'Also in the story'` (noun with gender, verb as infinitive,
adjective masculine form; multi-word phrases are fine and win over single words).
With `--map`, check that conjugated verbs open their infinitive and nouns their noun. If a word opens something
wrong (e.g. a past participle opening a noun), rephrase the sentence or add a phrase entry; report anything you
cannot fix in your final message instead of editing shared code.

## Teaching quality (what the owner wants)
- Very didactic, step by step, for an adult learner who wants real conversation and business French.
- Teach before use: every word in a grammar example or exercise appears in the brief, a chunk, or an earlier module.
- Each unit: one real-life scene, one clear grammar point, practice from recognition to production, and spiral review.
- Repair phrases (*Pardon ? Vous pouvez répéter ? Ça veut dire quoi ?*) come back now and then.
- Each module's unit 5 is a mini review / scorecard of the module (mixed items from units 1–4) unless the syllabus says otherwise.

## Facts and neutrality
- **Never use WebFetch** (it makes the owner approve every site). Use **WebSearch only** and cite the result URLs. If search results don't confirm a fact, leave it out.
- Any real-world fact (prices, laws, dates, institutions, history, culture) must be checked with WebSearch / WebFetch
  on an official or reliable source. Put the sources as a comment at the top of the file:
  `// Sources: https://… (what it supports)`. If you cannot verify a fact, leave it out.
- Politics, religion, history: describe, never take sides.
- Quote literature only if public domain (author died before 1956 and text published before 1929 is safest).
  No song lyrics. No copyrighted texts.

## Final message (short)
List: files written, checker result per file, sources used, new cast facts you added, and anything you could not fix.
