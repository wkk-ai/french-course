/**
 * Module check (P0-2): ~15 questions drawn from a module's 5 units, 70% to pass.
 * Pure helpers shared by the /check/[moduleId]/ page and tests.
 *
 * Only self-contained questions are used: nothing that needs the unit's story on screen.
 */
import type { LessonContent } from '@/lib/course'
import type { LessonExercise } from '@/lib/exercises/types'
import { isJunkExercise } from '@/lib/exercises/junk'
import { isStoryMemoryExercise, validateLessonExercise } from '@/lib/exercises/validate'
import { PATHWAY_MODULES } from '@/lib/pathway/catalog'
import { UNIT_LESSONS, type UnitLesson } from '@/lib/pathway/units'
import { CHECK_PASS_PERCENT } from '@/lib/progress-stats'
import { bySkillRecord, localDate, percentOf, skillOf, tallyBySkill, type LessonScoreRecord, type Skill, type SkillTally } from '@/lib/scorecard'

export { CHECK_PASS_PERCENT }

export const CHECK_PER_UNIT = 3
export const CHECK_SIZE = 15

export type CheckQuestion = {
  /** Unique within the check (exercise ids repeat across units). */
  key: string
  unitId: string
  unitIndex: number
  /** The unit's own exercise (original id: used for the mistakes deck). */
  exercise: LessonExercise
}

export function checkUnits(moduleId: string): UnitLesson[] {
  return UNIT_LESSONS.filter((unit) => unit.moduleId === moduleId).sort((a, b) => a.unitIndex - b.unitIndex)
}

export function checkModule(moduleId: string) {
  return PATHWAY_MODULES.find((module) => module.id === moduleId) ?? null
}

/** "A1" when this module is the last of its CEFR level, else null. */
export function levelCompletedBy(moduleId: string): string | null {
  const index = PATHWAY_MODULES.findIndex((module) => module.id === moduleId)
  if (index < 0) return null
  const next = PATHWAY_MODULES[index + 1]
  const current = PATHWAY_MODULES[index]
  return !next || next.cefr !== current.cefr ? current.cefr : null
}

const STORY_WORDS = /\b(story|the text|the reading|the dialogue|the conversation|in the lesson)\b/i
/** Reading questions that only ask what a quoted sentence means. */
const SELF_CONTAINED_READING = /^«[^»]+»\s*(\([^)]*\)\s*)?What does (it|this|that) (mean|tell you)\?$/i
const QUOTED = /[«“"]/

/** A question the learner can answer without the unit's story on screen. */
export function isCheckQuestion(exercise: LessonExercise): boolean {
  if (!validateLessonExercise(exercise).ok) return false
  if (isJunkExercise(exercise) || isStoryMemoryExercise(exercise)) return false
  if (exercise.source === 'spiral' || exercise.source === 'remediation') return false
  const blob = [exercise.prompt, 'context' in exercise ? exercise.context : '', 'situation' in exercise ? exercise.situation : ''].join(' ')
  if (STORY_WORDS.test(blob)) return false
  if (exercise.type === 'reading') return SELF_CONTAINED_READING.test(exercise.prompt.trim())
  if (exercise.type === 'true-false') return QUOTED.test(exercise.statement)
  return true
}

function hash(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i += 1) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

const TYPING = new Set(['cloze', 'conjugation'])
/** Third question of each unit rotates through these skills (units 1–5). */
const ROTATION: Skill[] = ['Words', 'Speaking', 'Reading', 'Words', 'Speaking']

type Slot = Array<(exercise: LessonExercise) => boolean>

/**
 * 3 questions per unit: a typed grammar item (cloze / conjugation), a translation, then one rotating skill.
 * Seeded by the module id, so the same module always gets the same check.
 */
export function buildModuleCheck(moduleId: string, lessons: Record<string, LessonContent | null | undefined>): CheckQuestion[] {
  const units = checkUnits(moduleId)
  const used = new Set<string>()
  const picks: CheckQuestion[] = []
  const pools = units.map((unit) => {
    const pool = (lessons[unit.id]?.exercises ?? []).filter(isCheckQuestion)
    return pool.sort((a, b) => hash(`${moduleId}|${a.id}`) - hash(`${moduleId}|${b.id}`))
  })
  const skillsSoFar = () => new Set(picks.map((pick) => skillOf(pick.exercise)))

  units.forEach((unit, unitPosition) => {
    const pool = pools[unitPosition]
    const target = ROTATION[unitPosition % ROTATION.length]
    const slots: Slot[] = [
      [(e) => TYPING.has(e.type ?? '') && skillOf(e) === 'Grammar', (e) => skillOf(e) === 'Grammar', (e) => TYPING.has(e.type ?? '')],
      [(e) => e.type === 'translate', (e) => e.type === 'order'],
      [(e) => skillOf(e) === target, (e) => !skillsSoFar().has(skillOf(e)), (e) => !TYPING.has(e.type ?? '') && e.type !== 'translate'],
    ]
    for (const slot of slots) {
      const always = () => true
      for (const test of [...slot, always]) {
        const found = pool.find((exercise) => !used.has(`${unit.id}|${exercise.id}`) && test(exercise))
        if (found) {
          used.add(`${unit.id}|${found.id}`)
          picks.push({ key: `u${unit.unitIndex}-${found.id}`, unitId: unit.id, unitIndex: unit.unitIndex, exercise: found })
          break
        }
      }
    }
  })

  // A unit short of questions: top up from the others, round-robin.
  for (let round = 0; picks.length < Math.min(CHECK_SIZE, units.length * CHECK_PER_UNIT) && round < 10; round += 1) {
    let added = false
    units.forEach((unit, unitPosition) => {
      if (picks.length >= CHECK_SIZE) return
      const found = pools[unitPosition].find((exercise) => !used.has(`${unit.id}|${exercise.id}`))
      if (!found) return
      used.add(`${unit.id}|${found.id}`)
      picks.push({ key: `u${unit.unitIndex}-${found.id}`, unitId: unit.id, unitIndex: unit.unitIndex, exercise: found })
      added = true
    })
    if (!added) break
  }

  return picks.sort((a, b) => a.unitIndex - b.unitIndex)
}

export function didPassCheck(right: number, total: number): boolean {
  return total > 0 && percentOf(right, total) >= CHECK_PASS_PERCENT
}

export type UnitResult = { unitId: string; unitIndex: number; title: string; right: number; total: number }

export type CheckResult = {
  right: number
  total: number
  percent: number
  passed: boolean
  skills: SkillTally[]
  units: UnitResult[]
  missed: CheckQuestion[]
  /** Lowest skill below 100%, for "Practise …". */
  weakestSkill: Skill | null
  /** 1–2 units with the most misses (fail screen links). */
  weakUnits: UnitResult[]
}

export function scoreModuleCheck(moduleId: string, questions: CheckQuestion[], isRight: (question: CheckQuestion) => boolean): CheckResult {
  const right = questions.filter(isRight).length
  const total = questions.length
  const percent = percentOf(right, total)
  const byExercise = new Map(questions.map((question) => [question.exercise, question]))
  const skills = tallyBySkill(
    questions.map((question) => question.exercise),
    (exercise) => isRight(byExercise.get(exercise) as CheckQuestion),
  )
  const units = checkUnits(moduleId)
    .map((unit) => {
      const mine = questions.filter((question) => question.unitId === unit.id)
      return { unitId: unit.id, unitIndex: unit.unitIndex, title: unit.title, right: mine.filter(isRight).length, total: mine.length }
    })
    .filter((row) => row.total > 0)
  const weakest = [...skills]
    .filter((row) => row.right < row.total)
    .sort((a, b) => a.right / a.total - b.right / b.total || b.total - b.right - (a.total - a.right))[0]
  const weakUnits = [...units]
    .filter((row) => row.right < row.total)
    .sort((a, b) => a.right / a.total - b.right / b.total || a.unitIndex - b.unitIndex)
    .slice(0, 2)
  return {
    right,
    total,
    percent,
    passed: didPassCheck(right, total),
    skills,
    units,
    missed: questions.filter((question) => !isRight(question)),
    weakestSkill: weakest?.skill ?? null,
    weakUnits,
  }
}

/** The `french-course:lesson-scores` row Home and Progress read (kind 'check'). */
export function checkScoreRecord(moduleId: string, result: CheckResult, minutes: number, now = new Date()): LessonScoreRecord {
  const module = checkModule(moduleId)
  return {
    unitId: `check:${moduleId}`,
    date: localDate(now),
    minutes,
    firstTry: result.right,
    total: result.total,
    bySkill: bySkillRecord(result.skills),
    kind: 'check',
    moduleId,
    ...(module ? { moduleOrder: module.orderIndex } : {}),
    passed: result.passed,
  }
}
