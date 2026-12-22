/**
 * Scorecards: which skill a question trains, first-try tallies by skill, and saved lesson results.
 * Shared by the lesson summary, the module check and Review.
 */
import type { LessonExercise } from '@/lib/exercises/types'

export type Skill = 'Words' | 'Grammar' | 'Reading' | 'Speaking' | 'Writing'

export const SKILLS: Skill[] = ['Words', 'Grammar', 'Reading', 'Speaking', 'Writing']

/** The skill a question trains (shown on the card instead of the format name). */
export function skillOf(exercise: LessonExercise): Skill {
  const type = exercise.type ?? 'mcq'
  const category = exercise.category
  if (type === 'translate' || category === 'translate') return 'Writing'
  if (type === 'dialogue' || type === 'register' || category === 'conversation' || category === 'register') return 'Speaking'
  if (type === 'reading' || category === 'reading') return 'Reading'
  if (type === 'true-false' && exercise.source === 'reading' && category !== 'meaning') return 'Reading'
  if (type === 'match' || category === 'meaning' || category === 'vocabulary') return 'Words'
  return 'Grammar'
}

/** Keep the first answer of each question: a retry never changes it. */
export function recordFirstTry(current: Record<string, boolean>, id: string, right: boolean): Record<string, boolean> {
  return id in current ? current : { ...current, [id]: right }
}

export type SkillTally = { skill: Skill; right: number; total: number }

/** Right / total per skill, in SKILLS order, skipping skills with no questions. */
export function tallyBySkill(exercises: LessonExercise[], isRight: (exercise: LessonExercise) => boolean): SkillTally[] {
  const map = new Map<Skill, SkillTally>()
  for (const exercise of exercises) {
    const skill = skillOf(exercise)
    const row = map.get(skill) ?? { skill, right: 0, total: 0 }
    row.total += 1
    if (isRight(exercise)) row.right += 1
    map.set(skill, row)
  }
  return SKILLS.map((skill) => map.get(skill)).filter((row): row is SkillTally => Boolean(row))
}

export function percentOf(right: number, total: number): number {
  return total > 0 ? Math.round((right / total) * 100) : 0
}

export type LessonScoreRecord = {
  unitId: string
  /** Local date, YYYY-MM-DD. */
  date: string
  minutes?: number
  /** Questions right on the first answer (retries never count). */
  firstTry: number
  total: number
  bySkill: Partial<Record<Skill, [number, number]>>
  missedIds?: string[]
  kind?: 'lesson' | 'check'
  moduleOrder?: number
  /** Module checks: the module's id (Home and Progress match on it). */
  moduleId?: string
  passed?: boolean
  /** Your-turn speaking lines said right (self-rated). Not part of the score. */
  spoken?: [number, number]
}

const SCORES_KEY = 'french-course:lesson-scores'
const MAX_RECORDS = 500

export function localDate(now = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function bySkillRecord(skills: SkillTally[]): Partial<Record<Skill, [number, number]>> {
  return Object.fromEntries(skills.map((row) => [row.skill, [row.right, row.total]]))
}

/** Every saved lesson / check result, oldest first. */
export function readLessonScores(): LessonScoreRecord[] {
  if (typeof window === 'undefined') return []
  try {
    const parsed = JSON.parse(localStorage.getItem(SCORES_KEY) ?? '[]') as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (row): row is LessonScoreRecord =>
        Boolean(row) && typeof row === 'object' && typeof (row as LessonScoreRecord).unitId === 'string' && typeof (row as LessonScoreRecord).total === 'number',
    )
  } catch {
    return []
  }
}

/** Latest result for one unit (or module check id). */
export function latestLessonScore(unitId: string): LessonScoreRecord | undefined {
  const all = readLessonScores()
  for (let i = all.length - 1; i >= 0; i -= 1) if (all[i].unitId === unitId) return all[i]
  return undefined
}

export function saveLessonScore(record: LessonScoreRecord) {
  if (typeof window === 'undefined') return
  try {
    const all = [...readLessonScores(), record].slice(-MAX_RECORDS)
    localStorage.setItem(SCORES_KEY, JSON.stringify(all))
    window.dispatchEvent(new Event('french-course-progress'))
  } catch {
    // storage full or blocked
  }
}
