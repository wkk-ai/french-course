/** Progress scorecards (P1-1), Review mistakes deck (P1-2) and the Grammar hub links (P1-6). */
process.env.TZ = 'America/Sao_Paulo'

import { test } from 'node:test'
import assert from 'node:assert/strict'

const store = new Map<string, string>()
const g = globalThis as unknown as { window?: unknown; localStorage?: Storage }
g.localStorage = {
  getItem: (key: string) => store.get(key) ?? null,
  setItem: (key: string, value: string) => void store.set(key, String(value)),
  removeItem: (key: string) => void store.delete(key),
  clear: () => store.clear(),
  key: (index: number) => [...store.keys()][index] ?? null,
  get length() {
    return store.size
  },
} as Storage
g.window = globalThis

test('activity grid uses the local day: 21:30 in São Paulo is still today', async () => {
  const { activityDays, localDateString } = await import('../src/lib/progress-stats')
  const now = new Date('2026-12-21T00:30:00Z') // 21:30 on 20 Dec in São Paulo (UTC-3)
  assert.equal(localDateString(now), '2026-12-20')
  const days = activityDays({
    dailyWords: [],
    scores: [],
    sessions: [{ date: '2026-12-20', right: 8, total: 10 }],
    reviewedAt: ['2026-12-21T00:10:00Z'],
    now,
  })
  assert.equal(days.length, 30)
  assert.equal(days.at(-1)?.date, '2026-12-20')
  assert.equal(days.at(-1)?.review, true)
  assert.equal(days.at(-2)?.review, false)
})

test('skills: first-try accuracy over 30 days, Weak under 60%', async () => {
  const { parseSavedScores, skillScores } = await import('../src/lib/progress-stats')
  const now = new Date('2026-12-20T15:00:00Z')
  const scores = parseSavedScores([
    { unitId: 'a', date: '2026-12-19', firstTry: 9, total: 12, bySkill: { Words: [5, 6], Grammar: [2, 5], Reading: [2, 1 + 1] } },
    { unitId: 'b', date: '2026-10-01', firstTry: 0, total: 5, bySkill: { Words: [0, 5] } }, // older than 30 days
    { nonsense: true },
    'junk',
  ])
  assert.equal(scores.length, 2)
  const rows = Object.fromEntries(skillScores(scores, 30, now).map((row) => [row.skill, row]))
  assert.equal(rows.Words.percent, 83)
  assert.equal(rows.Words.weak, false)
  assert.equal(rows.Grammar.percent, 40)
  assert.equal(rows.Grammar.weak, true)
  assert.equal(rows.Speaking.percent, null)
  assert.equal(rows.Speaking.weak, false)
})

test('words: New / Learning / Known (21+ days)', async () => {
  const { wordBuckets } = await import('../src/lib/progress-stats')
  const base = { ease_factor: 2.5, next_review_at: '', total_encounters: 0, mistake_count: 0 }
  const vault = [
    { ...base, vocab_id: '1', repetition_count: 0, interval_days: 0, last_reviewed_at: null },
    { ...base, vocab_id: '2', repetition_count: 2, interval_days: 6, last_reviewed_at: '2026-12-01' },
    { ...base, vocab_id: '3', repetition_count: 5, interval_days: 21, last_reviewed_at: '2026-12-01' },
  ]
  assert.deepEqual(wordBuckets(vault as never), { fresh: 1, learning: 1, known: 1 })
})

test('level: a passed module check counts the whole module', async () => {
  const { levelSummary, moduleStates, parseSavedScores } = await import('../src/lib/progress-stats')
  const scores = parseSavedScores([{ kind: 'check', moduleOrder: 1, date: '2026-12-20', firstTry: 13, total: 15, bySkill: {} }])
  const modules = moduleStates(new Set(), scores)
  assert.equal(modules[0].checkPercent, 87)
  assert.equal(modules[0].done, true)
  const level = levelSummary(modules)
  assert.equal(level.current, 'A1')
  assert.equal(level.modulesDone, 1)
  assert.ok(level.percent > 0)
})

test('mistakes deck: missed question comes back, right twice removes it', async () => {
  const { addLessonMistakes, pickMistakes, readMistakeCards, recordMistakeResult, withMistakes } = await import('../src/lib/review/mistakes')
  store.clear()
  const exercise = { id: 'ex-1', type: 'cloze', prompt: 'Je ___ français.', answer: 'parle' }
  addLessonMistakes('unit-1', [exercise as never])
  const cards = readMistakeCards()
  assert.equal(cards.length, 1)
  const plan = withMistakes({ mode: 'daily', tasks: [], poolSize: 0, dueCount: 0, weakCount: 0, estimatedMinutes: 0 }, pickMistakes(cards))
  assert.equal(plan.tasks[0].kind, 'mistake')
  assert.equal(recordMistakeResult(cards[0].id, true), false)
  assert.equal(readMistakeCards().length, 1)
  // Seen today: not picked again until tomorrow.
  assert.equal(pickMistakes(readMistakeCards()).length, 0)
  assert.equal(recordMistakeResult(cards[0].id, true), true)
  assert.equal(readMistakeCards().length, 0)
})

test('grammar hub: every timeline chip and goal card opens an existing tense page', async () => {
  const fs = await import('node:fs')
  const { TENSE_GOALS } = await import('../src/lib/tenses/guide')
  const src = fs.readFileSync('src/app/(main)/tenses/page.tsx', 'utf8')
  const slugs = [...src.matchAll(/\{ slug: '([^']+)'/g)].map((match) => match[1])
  assert.ok(slugs.length >= 10, 'timeline (6) + goal cards (4)')
  const known = new Set(TENSE_GOALS.map((goal) => goal.slug))
  for (const slug of slugs) assert.ok(known.has(slug), `/tenses/${slug}/ does not exist`)
})
