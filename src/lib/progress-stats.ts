/**
 * Progress scorecards: pure helpers + tolerant localStorage readers.
 *
 * Data sources (all local):
 * - `french-course:lesson-scores` — per lesson / module-check scorecards (written by the lesson + check screens).
 * - `french-course:review-sessions` — one row per finished Review session (written by ReviewClient).
 * - `french-course:daily-words` — words read per local day (local-progress.ts).
 * - Vocab vault (`ladf-vocab-vault-v1`) — SRS state per word.
 */
import type { LocalVaultItem } from '@/lib/local-vocab-vault'
import { PATHWAY_MODULES } from '@/lib/pathway/catalog'
import { UNIT_LESSONS, unitIsDone, type UnitLesson } from '@/lib/pathway/units'
import { SKILLS, type Skill } from '@/lib/scorecard'

export const LESSON_SCORES_KEY = 'french-course:lesson-scores'
export const REVIEW_SESSIONS_KEY = 'french-course:review-sessions'

export { SKILLS, type Skill }

/** Below this first-try accuracy a skill gets the "Weak" tag. */
export const WEAK_SKILL_PERCENT = 60
/** Anki: "mature" once the interval is 21 days or more. */
export const KNOWN_INTERVAL_DAYS = 21
/** Module check pass mark (same as the old Prove bar). */
export const CHECK_PASS_PERCENT = 70

export type SavedScore = {
  unitId?: string
  date: string
  minutes?: number
  firstTry: number
  total: number
  bySkill: Partial<Record<Skill, [number, number]>>
  missedIds?: string[]
  kind?: 'lesson' | 'check'
  moduleOrder?: number
  moduleId?: string
  passed?: boolean
}

export type ReviewSessionLog = { date: string; right: number; total: number; stronger?: number; backTomorrow?: number }

/** YYYY-MM-DD in the device's own time zone (not UTC). */
export function localDateString(date: Date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Normalise a stored date (YYYY-MM-DD or full ISO timestamp) to a local day. */
export function toLocalDay(value: string | null | undefined): string | null {
  if (!value) return null
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : localDateString(date)
}

function readJson(key: string): unknown {
  if (typeof window === 'undefined') return null
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as unknown
  } catch {
    return null
  }
}

function isPair(value: unknown): value is [number, number] {
  return Array.isArray(value) && value.length >= 2 && Number.isFinite(Number(value[0])) && Number.isFinite(Number(value[1]))
}

/** Accept an array or an id-keyed record; drop rows that don't look like scorecards. */
export function parseSavedScores(raw: unknown): SavedScore[] {
  const rows = Array.isArray(raw) ? raw : raw && typeof raw === 'object' ? Object.values(raw as Record<string, unknown>) : []
  const out: SavedScore[] = []
  for (const row of rows) {
    if (!row || typeof row !== 'object') continue
    const item = row as Record<string, unknown>
    const total = Number(item.total)
    const firstTry = Number(item.firstTry ?? item.right ?? item.correct)
    const date = toLocalDay(typeof item.date === 'string' ? item.date : typeof item.finishedAt === 'string' ? item.finishedAt : null)
    if (!date || !Number.isFinite(total) || total <= 0 || !Number.isFinite(firstTry)) continue
    const bySkill: SavedScore['bySkill'] = {}
    if (item.bySkill && typeof item.bySkill === 'object') {
      for (const [skill, pair] of Object.entries(item.bySkill as Record<string, unknown>)) {
        if ((SKILLS as string[]).includes(skill) && isPair(pair)) bySkill[skill as Skill] = [Number(pair[0]), Number(pair[1])]
      }
    }
    out.push({
      unitId: typeof item.unitId === 'string' ? item.unitId : undefined,
      date,
      minutes: Number.isFinite(Number(item.minutes)) ? Number(item.minutes) : undefined,
      firstTry,
      total,
      bySkill,
      missedIds: Array.isArray(item.missedIds) ? item.missedIds.filter((id): id is string => typeof id === 'string') : undefined,
      kind: item.kind === 'check' ? 'check' : 'lesson',
      moduleOrder: Number.isFinite(Number(item.moduleOrder)) ? Number(item.moduleOrder) : undefined,
      moduleId: typeof item.moduleId === 'string' ? item.moduleId : undefined,
      passed: typeof item.passed === 'boolean' ? item.passed : undefined,
    })
  }
  return out
}

export function readSavedScores(): SavedScore[] {
  return parseSavedScores(readJson(LESSON_SCORES_KEY))
}

export function readReviewSessions(): ReviewSessionLog[] {
  const raw = readJson(REVIEW_SESSIONS_KEY)
  if (!Array.isArray(raw)) return []
  return raw.filter(
    (row): row is ReviewSessionLog =>
      Boolean(row) && typeof row === 'object' && typeof (row as ReviewSessionLog).date === 'string' && Number.isFinite((row as ReviewSessionLog).total),
  )
}

export function appendReviewSession(log: ReviewSessionLog) {
  if (typeof window === 'undefined') return
  const rows = [...readReviewSessions(), log].slice(-200)
  localStorage.setItem(REVIEW_SESSIONS_KEY, JSON.stringify(rows))
}

/** Cards answered in Review today (local day). */
export function reviewCardsToday(sessions: ReviewSessionLog[] = readReviewSessions(), today = localDateString()): number {
  return sessions.filter((row) => row.date === today).reduce((sum, row) => sum + row.total, 0)
}

// ---------------------------------------------------------------------------
// Skills

export type SkillScore = { skill: Skill; right: number; total: number; percent: number | null; weak: boolean }

export function daysAgo(days: number, from = new Date()): string {
  const date = new Date(from)
  date.setDate(date.getDate() - days)
  return localDateString(date)
}

/** First-try accuracy by skill over the last `days` local days. */
export function skillScores(scores: SavedScore[], days = 30, now = new Date()): SkillScore[] {
  const since = daysAgo(days - 1, now)
  const sums = new Map<Skill, [number, number]>(SKILLS.map((skill) => [skill, [0, 0]]))
  for (const score of scores) {
    if (score.date < since) continue
    for (const [skill, pair] of Object.entries(score.bySkill) as Array<[Skill, [number, number]]>) {
      const sum = sums.get(skill)!
      sum[0] += pair[0]
      sum[1] += pair[1]
    }
  }
  return SKILLS.map((skill) => {
    const [right, total] = sums.get(skill)!
    const percent = total > 0 ? Math.round((right / total) * 100) : null
    return { skill, right, total, percent, weak: percent !== null && percent < WEAK_SKILL_PERCENT }
  })
}

// ---------------------------------------------------------------------------
// Words

export type WordBuckets = { fresh: number; learning: number; known: number }

/** New = never reviewed · Learning = interval < 21 days · Known = interval ≥ 21 days (Anki "mature"). */
export function wordBuckets(vault: LocalVaultItem[]): WordBuckets {
  const out: WordBuckets = { fresh: 0, learning: 0, known: 0 }
  for (const item of vault) {
    if (!item.last_reviewed_at && item.repetition_count === 0) out.fresh += 1
    else if (item.interval_days >= KNOWN_INTERVAL_DAYS) out.known += 1
    else out.learning += 1
  }
  return out
}

// ---------------------------------------------------------------------------
// Modules + level

export type ModuleState = {
  order: number
  id: string
  title: string
  cefr: string
  unitsDone: number
  unitsTotal: number
  checkPercent: number | null
  checkPassed: boolean
  done: boolean
}

function unitsByModule(): Map<string, UnitLesson[]> {
  const map = new Map<string, UnitLesson[]>()
  for (const unit of UNIT_LESSONS) {
    const list = map.get(unit.moduleId) ?? []
    list.push(unit)
    map.set(unit.moduleId, list)
  }
  return map
}

/** Best module-check result per module order. */
export function bestChecks(scores: SavedScore[]): Map<number, { percent: number; passed: boolean }> {
  const byModuleId = new Map(PATHWAY_MODULES.map((module) => [module.id, module.orderIndex]))
  const out = new Map<number, { percent: number; passed: boolean }>()
  for (const score of scores) {
    if (score.kind !== 'check') continue
    const order = score.moduleOrder ?? (score.moduleId ? byModuleId.get(score.moduleId) : undefined)
    if (!order) continue
    const percent = Math.round((score.firstTry / score.total) * 100)
    const passed = score.passed ?? percent >= CHECK_PASS_PERCENT
    const prev = out.get(order)
    if (!prev || percent > prev.percent) out.set(order, { percent, passed: passed || Boolean(prev?.passed) })
    else if (passed && !prev.passed) out.set(order, { ...prev, passed: true })
  }
  return out
}

/** Modules whose check was passed (best result). A pass counts the module as done on the path and level; lessons stay as they are. */
export function passedCheckModuleIds(scores: SavedScore[]): Set<string> {
  const idByOrder = new Map(PATHWAY_MODULES.map((module) => [module.orderIndex, module.id]))
  const out = new Set<string>()
  for (const [order, check] of bestChecks(scores)) {
    const id = idByOrder.get(order)
    if (check.passed && id) out.add(id)
  }
  return out
}

/** Counts for the path: the lesson is finished, or its module check was passed (skip ahead). */
export function unitCovered(unit: { id: string; moduleId: string }, completedUnitIds: Set<string>, passedModules: Set<string>): boolean {
  return completedUnitIds.has(unit.id) || passedModules.has(unit.moduleId)
}

export function moduleStates(completed: Set<string>, scores: SavedScore[]): ModuleState[] {
  const units = unitsByModule()
  const checks = bestChecks(scores)
  return PATHWAY_MODULES.map((module) => {
    const list = units.get(module.id) ?? []
    const unitsDone = list.filter((unit) => unitIsDone(unit, completed)).length
    const check = checks.get(module.orderIndex)
    const checkPassed = Boolean(check?.passed)
    return {
      order: module.orderIndex,
      id: module.id,
      title: module.title,
      cefr: module.cefr,
      unitsDone,
      unitsTotal: list.length,
      checkPercent: check?.percent ?? null,
      checkPassed,
      done: checkPassed || (list.length > 0 && unitsDone === list.length),
    }
  })
}

export const STAGES = ['A1', 'A2', 'B1', 'B2', 'C1'] as const

export type LevelSummary = {
  /** Stage the learner is working on (first one not complete). */
  current: string
  /** Units done in the current stage (a passed check counts all its units). */
  percent: number
  modulesDone: number
  modulesTotal: number
  earned: string[]
}

export function levelSummary(modules: ModuleState[]): LevelSummary {
  const earned: string[] = []
  let current: string = STAGES[STAGES.length - 1]
  for (const stage of STAGES) {
    const inStage = modules.filter((module) => module.cefr === stage)
    if (!inStage.length) continue
    if (inStage.every((module) => module.done)) {
      earned.push(stage)
      continue
    }
    current = stage
    break
  }
  const inStage = modules.filter((module) => module.cefr === current)
  const unitsTotal = inStage.reduce((sum, module) => sum + module.unitsTotal, 0)
  const unitsDone = inStage.reduce((sum, module) => sum + (module.checkPassed ? module.unitsTotal : module.unitsDone), 0)
  return {
    current,
    percent: unitsTotal ? Math.round((unitsDone / unitsTotal) * 100) : 0,
    modulesDone: inStage.filter((module) => module.done).length,
    modulesTotal: inStage.length,
    earned,
  }
}

// ---------------------------------------------------------------------------
// Activity

export type ActivityDay = { date: string; lesson: boolean; review: boolean; words: number }

/** Last `days` local days, oldest first; today is always the last cell. */
export function activityDays(input: {
  dailyWords: Array<{ date: string; words_read: number }>
  scores: SavedScore[]
  sessions: ReviewSessionLog[]
  reviewedAt: Array<string | null>
  days?: number
  now?: Date
}): ActivityDay[] {
  const days = input.days ?? 30
  const now = input.now ?? new Date()
  const lessonDays = new Set<string>()
  const reviewDays = new Set<string>()
  const words = new Map<string, number>()
  for (const row of input.dailyWords) {
    const day = toLocalDay(row.date)
    if (!day) continue
    words.set(day, (words.get(day) ?? 0) + (row.words_read ?? 0))
    if (row.words_read > 0) lessonDays.add(day)
  }
  for (const score of input.scores) lessonDays.add(score.date)
  for (const session of input.sessions) if (session.total > 0) reviewDays.add(session.date)
  for (const at of input.reviewedAt) {
    const day = toLocalDay(at)
    if (day) reviewDays.add(day)
  }
  return Array.from({ length: days }, (_, index) => {
    const date = daysAgo(days - 1 - index, now)
    return { date, lesson: lessonDays.has(date), review: reviewDays.has(date), words: words.get(date) ?? 0 }
  })
}
