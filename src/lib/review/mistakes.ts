/**
 * Mistakes deck: lesson / module-check questions the learner missed.
 * Up to 3 join each daily Review; answered right twice → removed (Babbel: a mistake comes back the next day).
 */
import type { LessonExercise } from '@/lib/exercises/types'
import type { ReviewSessionPlan, ReviewTask } from '@/lib/review/types'
import type { SavedScore } from '@/lib/progress-stats'

export const MISTAKES_KEY = 'french-course:mistakes-deck'
const SYNCED_KEY = 'french-course:mistakes-synced'
export const MISTAKES_PER_SESSION = 3
export const RIGHT_TO_CLEAR = 2

export type MistakeCard = {
  id: string
  unitId: string
  exercise: LessonExercise
  rightCount: number
  addedAt: string
  lastSeenAt: string | null
}

type Deck = Record<string, MistakeCard>

function readDeck(): Deck {
  if (typeof window === 'undefined') return {}
  try {
    const parsed = JSON.parse(localStorage.getItem(MISTAKES_KEY) ?? '{}') as unknown
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as Deck) : {}
  } catch {
    return {}
  }
}

function writeDeck(deck: Deck) {
  if (typeof window === 'undefined') return
  localStorage.setItem(MISTAKES_KEY, JSON.stringify(deck))
}

export function mistakeCardId(unitId: string, exerciseId: string) {
  return `${unitId}::${exerciseId}`
}

/** Call at lesson / check end with the base exercises answered wrong on the first try. */
export function addLessonMistakes(unitId: string, exercises: LessonExercise[], now = new Date()) {
  if (!exercises.length) return
  const deck = readDeck()
  for (const exercise of exercises) {
    const id = mistakeCardId(unitId, exercise.id)
    deck[id] = { id, unitId, exercise, rightCount: 0, addedAt: deck[id]?.addedAt ?? now.toISOString(), lastSeenAt: deck[id]?.lastSeenAt ?? null }
  }
  writeDeck(deck)
}

export function readMistakeCards(): MistakeCard[] {
  return Object.values(readDeck()).sort((a, b) => (a.lastSeenAt ?? '').localeCompare(b.lastSeenAt ?? '') || a.addedAt.localeCompare(b.addedAt))
}

/** Right twice → removed. Wrong → counter back to zero. Returns true when the card left the deck. */
export function recordMistakeResult(id: string, correct: boolean, now = new Date()): boolean {
  const deck = readDeck()
  const card = deck[id]
  if (!card) return false
  const rightCount = correct ? card.rightCount + 1 : 0
  if (rightCount >= RIGHT_TO_CLEAR) {
    delete deck[id]
    writeDeck(deck)
    return true
  }
  deck[id] = { ...card, rightCount, lastSeenAt: now.toISOString() }
  writeDeck(deck)
  return false
}

/** Cards not seen yet today come first; one showing per day. */
export function pickMistakes(cards: MistakeCard[], max = MISTAKES_PER_SESSION, exclude: Iterable<string> = [], now = new Date()): MistakeCard[] {
  const skip = new Set(exclude)
  const today = now.toDateString()
  return cards
    .filter((card) => !skip.has(card.id))
    .filter((card) => !card.lastSeenAt || new Date(card.lastSeenAt).toDateString() !== today)
    .slice(0, max)
}

export function mistakeTask(card: MistakeCard): ReviewTask {
  return { id: `mistake:${card.id}`, kind: 'mistake', exercise: card.exercise, mistakeId: card.id }
}

/** Put mistake cards at positions 2, 6, 10… and keep the session size. */
export function withMistakes(plan: ReviewSessionPlan, cards: MistakeCard[]): ReviewSessionPlan {
  if (!cards.length) return plan
  const size = Math.max(plan.tasks.length, cards.length)
  const tasks = [...plan.tasks]
  cards.forEach((card, index) => {
    tasks.splice(Math.min(tasks.length, 1 + index * 4), 0, mistakeTask(card))
  })
  return { ...plan, tasks: tasks.slice(0, size) }
}

// ---------------------------------------------------------------------------
// Fallback: build cards from saved scorecards' missedIds (when the lesson screen only saved ids).

function readSynced(): Set<string> {
  if (typeof window === 'undefined') return new Set()
  try {
    const parsed = JSON.parse(localStorage.getItem(SYNCED_KEY) ?? '[]') as unknown
    return new Set(Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [])
  } catch {
    return new Set()
  }
}

function findExercise(exercises: LessonExercise[], id: string): LessonExercise | null {
  const exact = exercises.find((exercise) => exercise.id === id)
  if (exact) return exact
  // Replay / retry copies carry a suffix: match on the base id.
  const base = id.replace(/(-retry|-replay|-again)(-\d+)?$/i, '')
  return exercises.find((exercise) => exercise.id === base) ?? null
}

export async function syncMistakesFromScores(
  scores: SavedScore[],
  loadExercises: (unitId: string) => Promise<LessonExercise[]>,
): Promise<number> {
  const synced = readSynced()
  const deck = readDeck()
  const pending = new Map<string, string[]>()
  for (const score of scores) {
    if (!score.unitId || !score.missedIds?.length) continue
    for (const id of score.missedIds) {
      const key = mistakeCardId(score.unitId, id)
      if (synced.has(key) || deck[key]) continue
      const list = pending.get(score.unitId) ?? []
      list.push(id)
      pending.set(score.unitId, list)
    }
  }
  let added = 0
  for (const [unitId, ids] of pending) {
    let exercises: LessonExercise[] = []
    try {
      exercises = await loadExercises(unitId)
    } catch {
      continue
    }
    const found: LessonExercise[] = []
    for (const id of ids) {
      const exercise = findExercise(exercises, id)
      synced.add(mistakeCardId(unitId, id))
      if (exercise) found.push(exercise)
    }
    if (found.length) {
      addLessonMistakes(unitId, found)
      added += found.length
    }
  }
  if (typeof window !== 'undefined') localStorage.setItem(SYNCED_KEY, JSON.stringify([...synced]))
  return added
}
