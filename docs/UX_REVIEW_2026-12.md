# UX review — December 2026

Scope: Home (Learn), Lesson (brief → reading → conversation → practice → summary), Review, Grammar (Tenses), Progress (`/center`), path data (`units.ts`, `tracks.ts`, `kit.ts`).
Learner: adult Brazilian on iPhone, wants conversation + business French, taught in English. Owner rule: **short on-screen text**.

Method: code read (no build or screenshots this pass, because other agents are editing the tree), compared against the approved canvas (Main / Lesson / Tenses artboards) and the benchmarks below. Content numbers come from running `resolveUnitLesson` over all 51 hand-written units (Dec 20, 2026).

---

## 1. Benchmarks (sourced)

| App | What it does | Source |
|---|---|---|
| Duolingo | Path is a linear sequence of units; practice sessions and Stories sit **inside the path**; each unit has a guidebook; Legendary challenges sit at the **end of each unit** | [Duolingo blog: new home screen](https://blog.duolingo.com/new-duolingo-home-screen-design) |
| Duolingo | Streak = days in a row you completed a lesson. Learners on a 7-day streak are **3.6× more likely to finish the course**. Raising Streak Freeze to 2 → **+0.38% DAU**. Milestone animations → **+1.7% 7-day retention** for new learners. Cites research that "slack" motivates more than rigid rules | [Duolingo blog: streak builds habit](https://blog.duolingo.com/how-duolingo-streak-builds-habit) |
| Duolingo | Intermediate "mini-units": a handful of new words, then **used right away** in Stories / audio / Video Call; "more satisfying to complete a node and move on" | [Duolingo blog: mini-units](https://blog.duolingo.com/intermediate-mini-units) |
| Duolingo | Duolingo Score: one simple progress number aligned to CEFR; rises as units are cleared | [Duolingo blog: measure progress](https://blog.duolingo.com/how-to-measure-progress-on-duolingo/) |
| Duolingo | "Jump Here": a no-hints test to skip units; fail → start that unit (third-party description, not Duolingo's own page) | [lingoly.io](https://lingoly.io/duolingo-jump-here/) — **secondary source** |
| Babbel | Short real-life lessons; grammar in context; speaking built into each lesson; Review is auto-scheduled with spaced repetition; review modes flashcards / listening / speaking / writing | [How Babbel works](https://www.babbel.com/how-babbel-works) |
| Babbel | Each finished lesson adds its words to Review; a mistake brings the word back **the next day**; a known word may come back once a month | [Babbel support: memorizing vocabulary](https://support.babbel.com/hc/en-us/articles/360037496932-Memorizing-vocabulary) |
| Busuu | CEFR A1–B2 courses; review tool knows which words you struggle with; Study Plan | [Busuu: how courses work](https://www.busuu.com/en/it-works/courses) |
| Busuu | **End of Level test** → CEFR certificate with a skills summary; fail → retake later | [Busuu certification](https://www.busuu.com/en/languages/certification) |
| Busuu | Vocabulary shown as **Weak / Medium / Strong**; grammar topics carry **strength icons** that point to weak areas | [Busuu help: vocab review](https://help.busuu.com/hc/en-gb/articles/16941990776593-How-can-I-review-my-vocabulary), [Busuu blog: grammar review](https://blog.busuu.com/busuu-launches-ai-powered-grammar-review/) |
| Memrise | Each scenario = **Learn** + **Review**; classic, speed and difficult-words review | [Memrise blog: app changes](https://www.memrise.com/blog/changes-to-the-memrise-app) |
| Speak | Learn → Practice → Apply: patterns in a scenario, speak them right away, then an unscripted AI role-play; errors are modelled and retried | [Speak blog](https://www.speak.com/blog/how-speak-reinvents-language-learning) |
| Pimsleur | Graduated interval recall; **anticipation** (prompt, pause for the learner's answer, then confirm); limited core vocabulary; new items inside a conversation | [Pimsleur method](https://www.pimsleur.com/the_pimsleur_method) |
| Research | Testing beats restudying on delayed tests (2 days, 1 week), though restudy *feels* better | [Roediger & Karpicke 2006, PubMed](https://pubmed.ncbi.nlm.nih.gov/16507066/) |
| Anki | "Young" card: interval < 21 days; "mature": ≥ 21 days | [Anki manual](https://docs.ankiweb.net/getting-started.html) |

Could **not** verify: Duolingo's exact checkpoint pass mark; Busuu's pass mark; Pimsleur's 30-min lesson length (not on its method page); iOS Safari support for in-browser speech recognition (so speaking below is self-rated, no recognition).

Patterns all five share, and this app lacks today:
1. An **end-of-unit/level check** with a visible result (Duolingo Legendary, Busuu End of Level test).
2. **Strength by item and by skill** (Busuu Weak/Medium/Strong, grammar strength icons).
3. **Review is part of the daily habit**, not a separate tab you have to remember (Duolingo practice in path, Babbel auto-scheduled).
4. **Speaking every lesson** (Babbel, Speak, Pimsleur).
5. Short steps with retrieval early (Speak "speak in 10 seconds", Pimsleur anticipation, testing effect).

---

## 2. What the code does today (facts)

| Area | Fact | Where |
|---|---|---|
| Brief | Avg **565 words** in one markdown block before any interaction; **longer than the reading** (avg 242). Max seen 721 (m1u5) | `kit.ts briefBody`, measured |
| Lesson size | Avg 28 exercises, 10–11 types, 12–14 dialogue lines | measured |
| Daily goal | 300 "words read", added only on lesson finish = `wordCount` (reading only, avg 242). **One full lesson does not reach the goal** | `HomeClient DAILY_GOAL`, `LessonClient recordDailyReading`, `kit.ts wordCount` |
| Streak | Bumps only in `markLocalChapterCompleted`. A day with only Review **breaks the streak** | `local-progress.ts:33` |
| Lesson score | Summary says "right on the first try", but **Try again** deletes the answer, and the retried right answer is counted | `LessonClient onRetry` + `summary` |
| Checkpoint | `isProve` = role D; units now use the A id, so **isProve is always false**: no module check exists. Pass bar `PROVE_PASS_SCORE = 70` is unused | `LessonClient:247`, `lesson-score.ts` |
| Unit 5 | Only some unit 5s are reviews (M2 "Review", M6 "Bilan A1", M10 "Bilan de l'année"; syllabus M12, M18 Bilan). M3–5, 7–9, 11, 13–17 unit 5 teach new grammar | `src/lib/units/m*-u5.ts`, `docs/SYLLABUS_12_36.md` |
| Home meta | Lesson row shows `unit.focus` (long grammar line, truncated); approved design shows "Learn · 35 min" | `HomeClient LessonRow`, canvas `Main.dc.html` |
| Home header | "N of M · X%" counts **Coming soon** units in M | `HomeClient authoredTotal` |
| Home CTA | When no playable lesson is left it says "Track complete", even if modules are only **Coming soon** | `HomeClient` |
| Progress | "Words in your review queue" chart buckets by `next_review_at` (future dates); grammar radar never renders (`grammarMastery` always `[]`); heatmap uses UTC dates, daily words use local dates (off by one after 21:00 in São Paulo); account/offline/sound sit above the stats | `CenterClient.tsx` |
| Review | End screen: "N cards done. The loop continues — keep reviewing?"; no score; grammar mistakes are not reviewed (only words via `bumpLocalMistakeCount`) | `ReviewClient.tsx` |
| Exercises | Label is the format ("Multiple choice", "Register"), not the skill | `exerciseType` |
| Small breaks | Related-rule chips show raw slugs (`subject-pronouns`); missing-word popup claims "tap reported for fix" (nothing is reported); summary uses emoji (design rule: no emoji); four stacked titles on the brief (label, h1, "Before you start", h2) | `LessonClient` |
| Grammar tab | Grouped lists; approved design has a Before / Now / Later timeline and "I want to…" goal cards | `tenses/page.tsx`, canvas `Tenses.dc.html` |
| Onboarding | Login (sign-up closed), then Home. No goal choice, no "how a lesson works", no placement | `AuthGate.tsx` |

---

## 3. Changes, prioritized

Copy in quotes is the exact on-screen text. Keep it that short.

### P0 — fix before calling the app "finished"

#### P0-1. Honest per-lesson scorecard
- **Problem:** "right on the first try" is wrong after Try again; no breakdown, no link to goal/streak, emoji.
- **Evidence:** Busuu shows a skills summary on level results; Busuu/Duolingo show progress you can trust. Testing effect: score should reflect retrieval, not retries (Roediger & Karpicke).
- **Change:**
  - `LessonClient.tsx`: keep a `firstTry: Record<id, boolean>` set on the **first** answer of each base exercise; never overwrite on retry. Score = first-try correct / base exercises.
  - New `src/lib/scorecard.ts`: `skillOf(exercise)` → `Words` (category `meaning`, type `match`), `Grammar` (`grammar`, `conjugation`, `word-order`, `spot-error`, `cloze`), `Reading` (`reading`, `true-false` with source reading), `Speaking` (`conversation`, `register`, `dialogue`), `Writing` (`translate`).
  - Save `{unitId, date, minutes, firstTry, total, bySkill:{skill:[right,total]}, missedIds}` to localStorage `french-course:lesson-scores` (and cloud sync if present).
  - Summary screen (no emoji; lucide `Trophy`/`Check` icon):
    - Big: "**24/28** first try" + ring.
    - 4–5 skill bars: "Words 9/10 · Grammar 8/10 · Reading 4/4 · Speaking 3/4".
    - Row: "**+18 words** to Review" · "**Goal** ✓" · "[flame icon] **4 days**".
    - If misses: "Retry 4 misses" button (re-uses existing replay round).
    - Buttons: "Next lesson" / "Review" / "Home".
- **Verify:** unit test: answer wrong → Try again → right ⇒ firstTry stays false and summary shows 27/28. Manual at 390 px: summary fits one screen without scroll.

#### P0-2. Module checkpoint + module scorecard
- **Problem:** no end-of-module check exists (Prove is dead code); unit 5 is a review only in some modules, so "unit 5 = review" can't carry the checkpoint.
- **Evidence:** Duolingo puts Legendary at the end of each unit; Busuu End of Level test + certificate with a skills summary; testing effect.
- **Change:**
  - Home module card gets a **6th row** after unit 5: "**Module check** · 10 min" (icon `Flag`). Locked until units 1–5 are done ("Finish the 5 lessons first").
  - New route `src/app/(lesson)/check/[moduleId]/` (static params for the 36 modules). Builds **15 questions**: 3 per unit, picked from each unit's `exercises` (prefer types with typing: cloze, translate, conj; seeded so it is stable). `allowHints={false}`. Pass = `PROVE_PASS_SCORE` (70).
  - Where unit 5 *is* a Bilan (M2, M6, M10, M12, M18…), keep it as a lesson and label its row "Review" instead of the grammar focus.
  - **Module scorecard** screen: "Module 7 · **86%** · Passed" · bars by skill · one line per unit ("Unit 3 · 2/3") · weakest skill chip → "Practise Grammar" (starts a Review session filtered to this module's lemmas + missed exercises). Fail: "**62%** · Need 70%" + "Practise weak units" (links to the 1–2 lowest units) + "Try again".
  - Module card header shows a badge when passed: "✓ 86%".
  - At CEFR end modules (M6, M12, M18, last B2 module) the pass screen says "**A1 complete**" etc. and Progress shows the level badge (Busuu-style certificate, no download needed).
- **Verify:** test that every module with 5 hand-written units yields 15 questions, none `isJunkExercise`; pass/fail at 69/70%; module badge persists after reload; locked state before unit 5.

#### P0-3. Break the 565-word brief into steps (Theory First kept)
- **Problem:** the first thing in every lesson is a wall of text longer than the story. Owner finds wordy apps a problem.
- **Evidence:** Speak: speaking within seconds; Pimsleur anticipation (ask, pause, confirm); Duolingo mini-units "a handful of new words, then use them"; testing effect.
- **Change:**
  - `kit.ts`: also emit `brief.steps` (keep `body` so existing tests pass): `{kind:'words', items}` in cards of **6 words**; `{kind:'chunks'}`; one `{kind:'pattern', title, lines}` per `sections[]`; `{kind:'traps'}`; `{kind:'check'}`.
  - `LessonClient` brief stage → one card per screen, "Next" at the bottom, step dots at the top:
    - Words card: French (large) + speaker button; tap to show English. Footer: "6 of 23 words".
    - Pattern card: section title + max ~5 lines.
    - **Quick check** (3 MCQs auto-made from the words: FR → EN). Copy: "Quick check". Not scored in the lesson score; misses go to Review.
  - Remove the duplicated headings: stage label + lesson title only; drop "Before you start" and the repeated `brief.title`.
  - Remove the "How to do this lesson" paragraph (the step bar shows it).
- **Verify:** `tests/unit-lessons.test.ts` still passes (body unchanged); every unit yields ≥ 3 word cards and ≥ 1 pattern card; manual: no brief card needs scrolling at 390×844.

#### P0-4. Today card = a 2-item daily plan; streak counts Review
- **Problem:** 300-word goal is not reached by one full lesson (avg 242 words); a Review-only day breaks the streak; due reviews are invisible on Home.
- **Evidence:** Babbel auto-schedules review from what you learned; Duolingo builds practice into the path; streak evidence (3.6× completion at 7 days; Freeze +0.38% DAU; "slack" helps).
- **Change (`HomeClient`, `local-progress.ts`, `ReviewClient`):**
  - Today card shows two rows with checkmarks instead of the word ring:
    - "Lesson" — "Unit 3 · Nationality" → opens next lesson. ✓ when one lesson or check finished today.
    - "Review" — "18 due" → opens `/review/` and starts the daily mix. ✓ when ≥ 10 cards done today.
  - Header line: "Today · [flame icon] 4 days" + 7 week dots (M T W T F S S).
  - Streak counts the day when **either** row is done (call `bumpLocalStreak()` at Review session end with ≥ 10 cards).
  - One **rest day per week** keeps the streak (show a grey dot). Copy on use: "Rest day used".
  - Keep "words read" only on Progress.
- **Verify:** unit tests for `bumpLocalStreak` via review; finish 1 lesson ⇒ Lesson ✓; 10 review cards ⇒ Review ✓ and streak +1; skip one day ⇒ streak kept once per week.

#### P0-5. Home path you can read at a glance
- **Problem:** header "1 of 90 · 1%" counts Coming-soon units; lesson rows show truncated grammar text; "Track complete" shows when modules are only Coming soon; no level landmarks.
- **Evidence:** Duolingo linear path with sections and a "jump back" button; Duolingo Score / Busuu tie progress to CEFR; approved canvas `Main.dc.html` ("Learn · 35 min").
- **Change (`HomeClient`, `tracks.ts`):**
  - Under the tabs: "A1 · Module 3 of 6" + thin bar (current CEFR stage only). Stage headers in the list: "A1 Beginner", "A2", "B1", "B2".
  - Module card: title, "2/5 · Check ✓" chip, bar. Current module open, others closed. Passed modules show "✓ 86%".
  - Lesson row meta: "**Lesson** · ~35 min" / "**Review** · ~40 min" (Bilan units) / "**Check** · 10 min". Focus text moves into the lesson header. Minutes = estimate from content (reading words, dialogue lines, exercises), later replaced by the learner's own average from saved `minutes` (P0-1). Mark as "~".
  - Business tab: "Best after Module 8" under the tab when Conversation < M8 (soft, not locked).
  - If no playable lesson remains but modules are Coming soon: "Next module coming soon · Review 18 words" (not "Track complete").
- **Verify:** fresh profile ⇒ "A1 · Module 1 of 6"; finish M11 with M12 still draft ⇒ no "Track complete"; row meta never truncates at 390 px.

### P1 — next

#### P1-1. Progress = scorecards by skill
- **Problem:** the main chart plots future review dates; the grammar radar never renders; heatmap is off by a day in the evening; settings sit above stats.
- **Evidence:** Busuu Weak/Medium/Strong + grammar strength icons; Anki young/mature (21 days); Duolingo Score as one simple number.
- **Change (`CenterClient.tsx`):**
  1. "**Level A1** · 62%" bar (modules passed in current stage) + badges row (A1 / A2 / B1 / B2).
  2. **Skills** (last 30 days, first-try accuracy from saved lesson + check scorecards): Words, Grammar, Reading, Speaking, Writing — bar + "%" + "Weak" tag under 60%. Tap ⇒ Review filtered to that skill.
  3. **Words**: three numbers — "New" (never reviewed), "Learning" (interval < 21 d), "Known" (≥ 21 d).
  4. **Modules**: grid of module chips with check score.
  5. 30-day activity grid using **local** dates (`localDateString`), cell = lesson/review done.
  6. Settings (account, offline save, sound test) moved to the bottom under "Settings".
  - Delete the area chart and radar (and `recharts` import if unused elsewhere).
- **Verify:** seeded localStorage fixture ⇒ expected numbers; at 21:30 São Paulo, today's activity is in the last cell.

#### P1-2. Review: session scorecard + mistakes deck
- **Problem:** end screen has no result; only words are reviewed; copy is jargon ("Back to hub", "The loop continues").
- **Evidence:** Babbel: mistake ⇒ back the next day; Duolingo mistakes practice; Busuu grammar review by topic.
- **Change (`ReviewClient.tsx`, `local-vocab-vault`, `review/session.ts`):**
  - Lesson/check misses (`missedIds` from P0-1) go to a local "mistakes" deck; daily mix includes up to **3** of them (show tag "Your mistake"). Right twice ⇒ removed.
  - End screen: "**13/15** right" · "9 words stronger" · "3 back tomorrow" · buttons "15 more" / "Done".
  - Hub card: "**18 due** · ~6 min" + "Start". Flashcards stay as a second option.
  - Session header: "4 / 15" + bar (drop "· Daily mix").
- **Verify:** miss a cloze in a lesson ⇒ appears in next review; answer it right twice ⇒ gone; end screen numbers match answers.

#### P1-3. First-run onboarding (3 screens, ≤ 12 words each)
- **Problem:** a new learner lands on Home with no goal, no explanation of the lesson flow, no way to skip known content.
- **Evidence:** Busuu Study Plan; Duolingo Jump Here (secondary source).
- **Change:** new `src/components/onboarding/FirstRun.tsx`, shown once (flag in localStorage), from `HomeClient`:
  1. "What's your goal?" — "Conversation" / "Business" (sets track).
  2. "Daily plan" — "1 lesson + review" (default) / "Review only on busy days".
  3. "How a lesson works" — 5 icons: "Learn → Read → Listen → Practise → Score".
  - Plus on every locked/next module: "Know this? **Take the check**" ⇒ module check (P0-2); pass ⇒ module marked done.
- **Verify:** clear storage ⇒ first-run appears once; pick Business ⇒ Business tab active; passing M1 check from a fresh profile marks M1 done.

#### P1-4. Speak in every lesson (self-rated)
- **Problem:** only listening (TTS) exists; the learner's goal is conversation.
- **Evidence:** Babbel speaking in every lesson + repeat dialogue lines; Speak Practice → Apply; Pimsleur anticipation.
- **Change (`LessonClient` conversation stage):** after reading the dialogue, "**Your turn**" mode: show the English of one speaker's line, pause, learner says it aloud, tap "Show" ⇒ French + audio, then "Got it" / "Not yet" (Not yet ⇒ line goes to Review). 5–6 lines max. No speech recognition (iOS support **unverified**).
- **Verify:** every unit with ≥ 12 dialogue lines gives ≥ 5 Your-turn lines; "Not yet" items appear in Review.

#### P1-5. Practice in 3 rounds + skill labels
- **Problem:** 28 questions in one run (lessons are 30–60 min by design); type labels ("Multiple choice", "Register") don't tell what is being learned.
- **Evidence:** Duolingo mini-units: smaller steps feel more satisfying; Babbel short focused blocks.
- **Change (`LessonClient`, `ExerciseCard`):** split exercises into 3 rounds (~9 each). Between rounds a mini card: "Round 1 ✓ · 8/9" + "Continue" / "Pause" (draft already saved). Card label = skill from `skillOf` ("Grammar", "Words", "Reading", "Speaking", "Writing"). Remove per-card "Try again" (end-of-lesson replay already exists), which also fixes P0-1's root cause.
- **Verify:** header shows "Round 2 of 3"; resume after Pause lands on the same question.

#### P1-6. Grammar tab matches the approved design
- **Problem:** `tenses/page.tsx` is a grouped list; the approved Tenses artboard has a Before / Now / Later timeline and "I want to…" goal cards with one example each.
- **Evidence:** owner-approved canvas `Tenses.dc.html`.
- **Change:** top: 3-column timeline (Before: Passé composé, Imparfait · Now: Présent, Venir de · Later: Futur proche, Futur simple), each chip links to its page. Below: "I want to…" cards — "Talk about now", "Say my plans", "Say what happened", "Ask politely", each with one French example + English. Keep the full list under "All tenses". Show a "Learned" tick on tenses whose module is passed.
- **Verify:** visual compare with the artboard at 390 px; every chip resolves to an existing `/tenses/[slug]/`.

### P2 — polish

| # | Change | Where | Verify |
|---|---|---|---|
| P2-1 | Related-rule chips show the rule title, not the slug | `LessonClient` brief | chip text has no hyphens |
| P2-2 | Missing-word popup: "No entry yet" (drop "tap reported for fix") | `LessonClient renderTokens` | copy check |
| P2-3 | Replace `window.confirm` on Leave with a bottom sheet: "Leave? Your answers are saved." · "Stay" / "Leave" | `LessonClient`, `ReviewClient` | iOS: no native dialog |
| P2-4 | Conversation: "Show English" toggle per line (hidden by default) | `LessonClient` | toggle works per line |
| P2-5 | Remove dead code: `isProve` path (or reuse in check), `remediationCategories`, `siblingRemediationLinks`, `xRayEnabled` | `LessonClient` | `npx tsc` + tests pass |
| P2-6 | Record real lesson minutes (start → finish) to calibrate "~35 min" | `LessonClient`, `local-progress` | minutes saved per unit |
| P2-7 | Streak milestone moment at 7 / 30 / 100 days (one line + icon, no confetti text) | summary screen | shows once per milestone |
| P2-8 | "Jump back" button on Home when the current module is scrolled off-screen | `HomeClient` | appears after scrolling past it |
| P2-9 | Word popup: add "In Review ✓" / "Add to Review" | `LessonClient` popup | word appears in Review pool |

---

## 4. Top 10, in build order

1. P0-1 Honest lesson scorecard (first-try fix, skill bars, goal/streak row).
2. P0-2 Module check + module scorecard (15 Qs, 70%, skills, retry plan; CEFR level badges).
3. P0-3 Brief as step cards + 3-question quick check (Theory First kept).
4. P0-4 Today plan: Lesson ✓ + Review ✓; streak counts review; rest day.
5. P0-5 Home path: CEFR stages, "Lesson · ~35 min", check row, no false "Track complete".
6. P1-1 Progress = level bar, skill scorecards, New/Learning/Known words, local-date activity.
7. P1-2 Review scorecard + mistakes deck (grammar too).
8. P1-3 First-run (goal, daily plan, how a lesson works) + "Take the check" to skip.
9. P1-4 "Your turn" speaking in every lesson.
10. P1-5 Practice in 3 rounds + skill labels; drop per-card Try again.

Dependencies: P0-1's `scorecard.ts` feeds P0-2, P1-1, P1-2. P0-2 feeds P1-3 (skip via check) and P1-1 (level badges).
