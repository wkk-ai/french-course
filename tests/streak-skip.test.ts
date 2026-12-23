/** Streak milestones (P2-7), skip ahead with the module check (P1-3) and the Home Review row. */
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
g.window = Object.assign(globalThis, { dispatchEvent: () => true, addEventListener: () => {}, removeEventListener: () => {} })

test('milestone due: 7 / 30 / 100, highest reached and not seen', async () => {
  const { streakMilestoneDue } = await import('../src/lib/streak')
  assert.equal(streakMilestoneDue(0, []), null)
  assert.equal(streakMilestoneDue(6, []), null)
  assert.equal(streakMilestoneDue(7, []), 7)
  assert.equal(streakMilestoneDue(12, [7]), null)
  assert.equal(streakMilestoneDue(30, [7]), 30)
  assert.equal(streakMilestoneDue(45, []), 30)
  assert.equal(streakMilestoneDue(100, [7, 30]), 100)
  assert.equal(streakMilestoneDue(140, [7, 30, 100]), null)
})

test('claimStreakMilestone shows each milestone once, remembered locally', async () => {
  store.clear()
  const { claimStreakMilestone } = await import('../src/lib/local-progress')
  assert.equal(claimStreakMilestone(6), null)
  assert.equal(claimStreakMilestone(7), 7)
  assert.equal(claimStreakMilestone(7), null, 'same day, second lesson: no repeat')
  assert.equal(claimStreakMilestone(8), null)
  // Streak broke and came back to 7: already seen.
  assert.equal(claimStreakMilestone(7), null)
  assert.equal(claimStreakMilestone(30), 30)
  assert.equal(claimStreakMilestone(100), 100)
  assert.equal(claimStreakMilestone(101), null)
  assert.deepEqual(JSON.parse(store.get('french-course:streak-milestones') ?? '[]'), [7, 30, 100])

  // A learner already past 30 sees 30 once, and never 7 afterwards.
  store.clear()
  assert.equal(claimStreakMilestone(33), 30)
  assert.equal(claimStreakMilestone(7), null)
})

test('a 7-day lesson streak claims the 7 milestone on the 7th day', async () => {
  store.clear()
  const { claimStreakMilestone, readLocalStreak } = await import('../src/lib/local-progress')
  const { addDays, dateKey } = await import('../src/lib/streak')
  const today = dateKey(new Date())
  const activity: Record<string, { lessons: number; reviews: number }> = {}
  for (let i = 0; i < 7; i += 1) activity[addDays(today, -i)] = { lessons: 1, reviews: 0 }
  store.set('french-course:daily-activity', JSON.stringify(activity))
  assert.equal(readLocalStreak(), 7)
  assert.equal(claimStreakMilestone(), 7)
  assert.equal(claimStreakMilestone(), null)
})

test('skip ahead: a passed check counts the module as done, lessons stay unfinished', async () => {
  store.clear()
  const { PATHWAY_MODULES } = await import('../src/lib/pathway/catalog')
  const { UNIT_LESSONS } = await import('../src/lib/pathway/units')
  const { levelSummary, moduleStates, parseSavedScores, passedCheckModuleIds, unitCovered } = await import('../src/lib/progress-stats')
  const { checkScoreRecord } = await import('../src/lib/module-check')
  const first = PATHWAY_MODULES[0]
  const units = UNIT_LESSONS.filter((unit) => unit.moduleId === first.id)
  assert.ok(units.length > 0)

  const pass = checkScoreRecord(first.id, { right: 12, total: 15, percent: 80, passed: true, skills: [], units: [], missed: [], weakestSkill: null, weakUnits: [] }, 9)
  const fail = { ...pass, firstTry: 9, passed: false }
  const completed = new Set<string>()

  // Failed check: nothing is covered.
  let scores = parseSavedScores([fail])
  assert.equal(passedCheckModuleIds(scores).size, 0)
  assert.ok(units.every((unit) => !unitCovered(unit, completed, passedCheckModuleIds(scores))))

  // Passed check (after a fail): module done for the path and the level.
  scores = parseSavedScores([fail, pass])
  const passed = passedCheckModuleIds(scores)
  assert.deepEqual([...passed], [first.id])
  assert.ok(units.every((unit) => unitCovered(unit, completed, passed)))
  assert.equal(completed.size, 0, 'no lesson is marked complete')
  const states = moduleStates(completed, scores)
  const state = states.find((row) => row.id === first.id)!
  assert.equal(state.done, true)
  assert.equal(state.unitsDone, 0)
  assert.equal(state.checkPassed, true)
  const level = levelSummary(states)
  assert.equal(level.modulesDone, 1)
  assert.ok(level.percent > 0)

  // Other modules are not affected.
  const other = UNIT_LESSONS.find((unit) => unit.moduleId !== first.id)!
  assert.equal(unitCovered(other, completed, passed), false)

  // Older records without `passed` fall back to the 70% bar.
  const legacy = parseSavedScores([{ ...pass, passed: undefined, firstTry: 11 }])
  assert.deepEqual([...passedCheckModuleIds(legacy)], [first.id])
})

test('Home Review row opens with only check misses in the deck', async () => {
  const { reviewPlanRow } = await import('../src/lib/streak')
  const empty = reviewPlanRow({ reviewCards: 0, reviewDone: false, due: 0, words: 0, mistakes: 0 })
  assert.deepEqual(empty, { title: 'Opens after your first lesson', opens: false })
  const checkOnly = reviewPlanRow({ reviewCards: 0, reviewDone: false, due: 0, words: 0, mistakes: 4 })
  assert.deepEqual(checkOnly, { title: '4 mistakes to fix', opens: true })
  assert.equal(reviewPlanRow({ reviewCards: 0, reviewDone: false, due: 0, words: 0, mistakes: 1 }).title, '1 mistake to fix')
  assert.deepEqual(reviewPlanRow({ reviewCards: 0, reviewDone: false, due: 18, words: 40, mistakes: 4 }), { title: '18 due', opens: true })
  assert.equal(reviewPlanRow({ reviewCards: 0, reviewDone: false, due: 0, words: 40, mistakes: 0 }).title, 'Practise 10 cards')
  assert.equal(reviewPlanRow({ reviewCards: 12, reviewDone: true, due: 0, words: 40, mistakes: 0 }).title, '12 cards done')
})
