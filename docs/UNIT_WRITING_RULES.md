# How to write a unit lesson (rules for Modules 5–36)

From three reviews in Nov 2026 (didactics, UX, French teacher). Every hand-written unit (`src/lib/units/mNN-uN.ts`) follows these.

## Size and shape
- 12–18 core words + 5–8 chunks. Everything else goes in the `Also in the story` group: it is tappable in the reading but stays out of the brief and out of Review.
- Brief = goal, core words, chunks, 2–3 short grammar sections, 3–5 traps. Short sentences. No jargon before it is explained ("helper verb" before "auxiliary").
- Reading 220–300 words, real scene, the running cast (Lucas, Ana, Chloé, Marco, Inès, Madame Bernard, Madame Durand). Speech as « … » after "X dit :" so each line shows on its own with a dash.
- Dialogue 12–14 lines.
- 24–30 exercises, 7+ types, from recognition to production: at least 8 production items (translate to French, order, cloze, conjugation) and 3–4 spiral items on earlier grammar.

## Teach before using
- Never use a word in a grammar example or exercise before its meaning is given (brief or chunk).
- Tenses in stories only once taught: before the passé composé (Module 7), stories stay in the present or habits.
- Repair phrases come back in every module: *Pardon ?*, *Vous pouvez répéter ?*, *Je n'ai pas compris*, *Comment on dit… ?*, *Ça veut dire quoi ?*

## Answers learners type
- List the natural variants: with and without contractions, *on* / *nous*, *vivre* / *habiter*, *professeur* / *enseignant*, digits, "I usually…" word order, British and American spelling (the grader already ignores accents, case, curly apostrophes, spaces before ? ! and "p.m." vs "pm").
- Every distractor must be clearly wrong; use real learner mistakes, not jokes.

## Check the unit against itself
- Every rule stated in a section holds in the reading, dialogue and answer keys of that unit.
- One fact sheet for the cast: ages, family, jobs, address (Lucas: rue Mercière, Presqu'île, 3rd floor; works in IT near the centre; Chloé works in Villeurbanne; Marco works from home).
- Real-world facts (prices, metro lines, opening hours) come from a source and get checked; otherwise leave them out.
- False friends for Portuguese/English speakers: *visiter* (places only, people = *rendre visite à*), *voyage* vs *trajet*, *menu* vs *carte*, *assister à*, *attendre* (no "for").

## Done = 
`npx tsx scripts/emit-unit-index.ts` then `npm test` (unit bar, every word tappable, validator) and a phone screenshot of brief, reading, dialogue and practice.
