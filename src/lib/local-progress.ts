/** Local completed-chapter IDs — backup when remote complete_chapter / FK fails. */

import { computeStreak, dateKey, isActiveDay, REVIEW_CARDS_FOR_DAY, STREAK_MILESTONES, streakMilestoneDue, weekDots, type DayActivity, type WeekDot } from '@/lib/streak'

const KEY = 'french-course:completed-chapters'
const IN_PROGRESS_KEY = 'french-course:in-progress'
const STREAK_KEY = 'french-course:local-streak'
const DAILY_WORDS_KEY = 'french-course:daily-words'
const ACTIVITY_KEY = 'french-course:daily-activity'
const MILESTONES_KEY = 'french-course:streak-milestones'
/** Written by the lesson / check screens and Review; read here only (same keys as progress-stats.ts). */
const LESSON_SCORES_KEY = 'french-course:lesson-scores'
const REVIEW_SESSIONS_KEY = 'french-course:review-sessions'
const DAILY_ARTICLES_KEY = (date: string) => `french-course:daily-articles:${date}`
const PROGRESS_EVENT = 'french-course-progress'

function notifyProgress() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event(PROGRESS_EVENT))
}

export function readLocalCompletedChapters(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
  } catch {
    return []
  }
}

export function markLocalChapterCompleted(chapterId: string) {
  if (typeof window === 'undefined') return
  const next = new Set(readLocalCompletedChapters())
  next.add(chapterId)
  localStorage.setItem(KEY, JSON.stringify([...next]))
  clearLessonInProgress(chapterId)
  recordDayActivity('lesson')
  bumpLocalStreak('lesson')
  notifyProgress()
}

export function readInProgressPercents(): Record<string, number> {
  if (typeof window === 'undefined') return {}
  try {
    const parsed = JSON.parse(localStorage.getItem(IN_PROGRESS_KEY) ?? '{}') as unknown
    if (!parsed || typeof parsed !== 'object') return {}
    const out: Record<string, number> = {}
    for (const [id, value] of Object.entries(parsed as Record<string, unknown>)) {
      const percent = typeof value === 'number' ? value : Number(value)
      if (Number.isFinite(percent) && percent > 0) out[id] = Math.min(99, Math.round(percent))
    }
    return out
  } catch {
    return {}
  }
}

export function setLessonInProgress(chapterId: string, percent: number) {
  if (typeof window === 'undefined' || percent <= 0) return
  if (readLocalCompletedChapters().includes(chapterId)) return
  const map = readInProgressPercents()
  map[chapterId] = Math.min(99, Math.max(1, Math.round(percent)))
  localStorage.setItem(IN_PROGRESS_KEY, JSON.stringify(map))
  notifyProgress()
}

export function clearLessonInProgress(chapterId: string) {
  if (typeof window === 'undefined') return
  const map = readInProgressPercents()
  if (!(chapterId in map)) return
  delete map[chapterId]
  localStorage.setItem(IN_PROGRESS_KEY, JSON.stringify(map))
  notifyProgress()
}

export function mergeCompletedChapterIds(remote: Iterable<string>): Set<string> {
  return new Set([...remote, ...readLocalCompletedChapters()])
}

type LocalStreak = { current: number; lastDate: string }

function localDateString() {
  return dateKey(new Date())
}

function yesterdayString() {
  const now = new Date()
  now.setDate(now.getDate() - 1)
  return dateKey(now)
}

function readActivityMap(): Record<string, DayActivity> {
  if (typeof window === 'undefined') return {}
  try {
    const parsed = JSON.parse(localStorage.getItem(ACTIVITY_KEY) ?? '{}') as unknown
    if (!parsed || typeof parsed !== 'object') return {}
    const out: Record<string, DayActivity> = {}
    for (const [date, value] of Object.entries(parsed as Record<string, Partial<DayActivity>>)) {
      if (!value || typeof value !== 'object') continue
      out[date] = { lessons: Number(value.lessons) || 0, reviews: Number(value.reviews) || 0 }
    }
    return out
  } catch {
    return {}
  }
}

function recordDayActivity(kind: 'lesson' | 'review', cards = 0) {
  if (typeof window === 'undefined') return
  const today = localDateString()
  const map = readActivityMap()
  const day = map[today] ?? { lessons: 0, reviews: 0 }
  if (kind === 'lesson') day.lessons += 1
  // Review: the caller passes today's card total, so keep the highest value (calling twice never double-counts).
  else day.reviews = Math.max(day.reviews, Math.max(0, cards))
  map[today] = day
  try {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(map))
  } catch {
    // storage full or blocked
  }
}

function readJsonKey(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as unknown
  } catch {
    return null
  }
}

/** Local day (YYYY-MM-DD) of a stored date or ISO timestamp. */
function toDay(value: unknown): string | null {
  if (typeof value !== 'string' || !value) return null
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : dateKey(date)
}

/** Days with a saved lesson or module-check scorecard (`french-course:lesson-scores`, read tolerantly). */
function scoreDays(): Set<string> {
  const raw = readJsonKey(LESSON_SCORES_KEY)
  const rows = Array.isArray(raw) ? raw : raw && typeof raw === 'object' ? Object.values(raw as Record<string, unknown>) : []
  const out = new Set<string>()
  for (const row of rows) {
    if (!row || typeof row !== 'object') continue
    const item = row as Record<string, unknown>
    const day = toDay(item.date ?? item.finishedAt)
    if (day) out.add(day)
  }
  return out
}

/** Review cards answered per day (`french-course:review-sessions`, written by Review). */
function reviewCardsByDay(): Record<string, number> {
  const raw = readJsonKey(REVIEW_SESSIONS_KEY)
  const out: Record<string, number> = {}
  if (!Array.isArray(raw)) return out
  for (const row of raw) {
    if (!row || typeof row !== 'object') continue
    const item = row as Record<string, unknown>
    const day = toDay(item.date)
    const total = Number(item.total)
    if (day && Number.isFinite(total) && total > 0) out[day] = (out[day] ?? 0) + total
  }
  return out
}

/** Days that count for the streak: a lesson (or check) or 10+ review cards. Old "words read" days count as lesson days. */
function activeDates(): Set<string> {
  const active = new Set<string>()
  if (typeof window === 'undefined') return active
  for (const [date, words] of Object.entries(readDailyWordsMap())) if (words > 0) active.add(date)
  for (const [date, day] of Object.entries(readActivityMap())) if (isActiveDay(day)) active.add(date)
  for (const date of scoreDays()) active.add(date)
  for (const [date, cards] of Object.entries(reviewCardsByDay())) if (cards >= REVIEW_CARDS_FOR_DAY) active.add(date)
  return active
}

/** Streak saved before the activity log existed (or synced from another device). */
function readStoredStreak(): number {
  if (typeof window === 'undefined') return 0
  try {
    const raw = localStorage.getItem(STREAK_KEY)
    if (!raw) return 0
    const parsed = JSON.parse(raw) as LocalStreak
    if (parsed.lastDate === localDateString() || parsed.lastDate === yesterdayString()) {
      return Math.max(0, Number(parsed.current) || 0)
    }
    return 0
  } catch {
    return 0
  }
}

export function readLocalStreak(): number {
  if (typeof window === 'undefined') return 0
  return Math.max(computeStreak(activeDates(), localDateString()).days, readStoredStreak())
}

/**
 * Count today for the streak. The single entry point for lessons and Review:
 * - lessons: markLocalChapterCompleted() calls it after logging the lesson.
 * - Review: call bumpLocalStreak() (or bumpLocalStreak('review', cards)) when a session ends with 10+ cards.
 */
export function bumpLocalStreak(source: 'lesson' | 'review' = 'review', cards = REVIEW_CARDS_FOR_DAY) {
  if (typeof window === 'undefined') return
  if (source === 'review') recordDayActivity('review', Math.max(cards, REVIEW_CARDS_FOR_DAY))
  const today = localDateString()
  const active = activeDates()
  active.add(today)
  let current = computeStreak(active, today).days
  try {
    const raw = localStorage.getItem(STREAK_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as LocalStreak
      if (parsed.lastDate === today) current = Math.max(current, Number(parsed.current) || 0)
      else if (parsed.lastDate === yesterdayString()) current = Math.max(current, (Number(parsed.current) || 0) + 1)
    }
  } catch {
    // keep computed value
  }
  localStorage.setItem(STREAK_KEY, JSON.stringify({ current, lastDate: today }))
  notifyProgress()
}

function readSeenMilestones(): number[] {
  const raw = readJsonKey(MILESTONES_KEY)
  return Array.isArray(raw) ? raw.map(Number).filter((value) => Number.isFinite(value)) : []
}

/**
 * Streak milestone (7 / 30 / 100 days) to show on this result screen, once ever per milestone.
 * Call right after the day was counted (lesson, check, or Review crossing 10 cards). Marks it seen.
 */
export function claimStreakMilestone(streak = readLocalStreak()): number | null {
  if (typeof window === 'undefined') return null
  const seen = readSeenMilestones()
  const due = streakMilestoneDue(streak, seen)
  if (due === null) return null
  const next = new Set([...seen, ...STREAK_MILESTONES.filter((milestone) => milestone <= due)])
  try {
    localStorage.setItem(MILESTONES_KEY, JSON.stringify([...next].sort((a, b) => a - b)))
  } catch {
    return null
  }
  return due
}

export type TodayPlan = {
  lessonDone: boolean
  reviewCards: number
  reviewDone: boolean
  streak: number
  restUsed: boolean
  week: WeekDot[]
}

export function readTodayPlan(): TodayPlan {
  const today = localDateString()
  const day = readActivityMap()[today] ?? { lessons: 0, reviews: 0 }
  const active = activeDates()
  const info = computeStreak(active, today)
  const week = weekDots(active, info.restDates, today)
  const reviewCards = Math.max(day.reviews, reviewCardsByDay()[today] ?? 0)
  return {
    lessonDone: day.lessons > 0 || (readDailyWordsMap()[today] ?? 0) > 0 || scoreDays().has(today),
    reviewCards,
    reviewDone: reviewCards >= REVIEW_CARDS_FOR_DAY,
    streak: Math.max(info.days, readStoredStreak()),
    restUsed: week.some((dot) => dot.state === 'rest'),
    week,
  }
}

/** True the first time this chapter counts toward today's articles_completed. */
export function shouldCountDailyArticle(chapterId: string): boolean {
  if (typeof window === 'undefined') return true
  const today = localDateString()
  try {
    const raw = localStorage.getItem(DAILY_ARTICLES_KEY(today))
    const ids = raw ? (JSON.parse(raw) as unknown) : []
    const set = new Set(Array.isArray(ids) ? ids.filter((id): id is string => typeof id === 'string') : [])
    if (set.has(chapterId)) return false
    set.add(chapterId)
    localStorage.setItem(DAILY_ARTICLES_KEY(today), JSON.stringify([...set]))
    return true
  } catch {
    return true
  }
}

type DailyWords = Record<string, number>

function readDailyWordsMap(): DailyWords {
  if (typeof window === 'undefined') return {}
  try {
    const parsed = JSON.parse(localStorage.getItem(DAILY_WORDS_KEY) ?? '{}') as unknown
    if (!parsed || typeof parsed !== 'object') return {}
    const out: DailyWords = {}
    for (const [date, value] of Object.entries(parsed as DailyWords)) {
      if (typeof value === 'number' && Number.isFinite(value)) out[date] = value
    }
    return out
  } catch {
    return {}
  }
}

export function addLocalDailyWords(words: number, date = localDateString()) {
  if (typeof window === 'undefined' || words <= 0) return
  const map = readDailyWordsMap()
  map[date] = (map[date] ?? 0) + words
  localStorage.setItem(DAILY_WORDS_KEY, JSON.stringify(map))
  notifyProgress()
}

export function readLocalDailyWords(date = localDateString()): number {
  return readDailyWordsMap()[date] ?? 0
}

export function readLocalDailyReadingHistory(): Array<{ date: string; words_read: number }> {
  return Object.entries(readDailyWordsMap()).map(([date, words_read]) => ({ date, words_read }))
}

export function clearLocalLearnerData() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(KEY)
  localStorage.removeItem(IN_PROGRESS_KEY)
  localStorage.removeItem(STREAK_KEY)
  localStorage.removeItem(DAILY_WORDS_KEY)
  localStorage.removeItem(ACTIVITY_KEY)
  localStorage.removeItem(MILESTONES_KEY)
  localStorage.removeItem('ladf-vocab-vault-v1')
  localStorage.removeItem('french-course:offline-version')
  localStorage.removeItem('french-course:last-sync')
  for (const key of Object.keys(localStorage)) {
    if (key.startsWith('french-course:lesson-draft:')) localStorage.removeItem(key)
    if (key.startsWith('french-course:daily-articles:')) localStorage.removeItem(key)
  }
  try {
    for (const key of Object.keys(sessionStorage)) {
      if (key.startsWith('french-course:lesson-draft:')) sessionStorage.removeItem(key)
    }
  } catch {
    // sessionStorage may be blocked
  }
}

/** Cross-tab sync when another tab marks a chapter complete locally. */
export function subscribeCompletedChapters(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === STREAK_KEY || event.key === IN_PROGRESS_KEY || event.key === ACTIVITY_KEY || event.key === DAILY_WORDS_KEY || event.key === LESSON_SCORES_KEY || event.key === REVIEW_SESSIONS_KEY) listener()
  }
  window.addEventListener('storage', onStorage)
  window.addEventListener(PROGRESS_EVENT, listener)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(PROGRESS_EVENT, listener)
  }
}
