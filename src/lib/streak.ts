/**
 * Daily plan and streak rules (pure functions, no storage).
 * - A day counts when the learner finished a lesson OR did 10+ review cards.
 * - One missed day per week (Mon–Sun) is a rest day: it keeps the streak but does not add to it.
 * - Today never breaks the streak: it is still open until midnight.
 */

export const REVIEW_CARDS_FOR_DAY = 10

export type DayActivity = { lessons: number; reviews: number }

export type WeekDot = {
  date: string
  /** M T W T F S S */
  label: string
  state: 'done' | 'rest' | 'today' | 'missed' | 'future'
}

export type StreakInfo = {
  days: number
  /** Missed days that the rest-day rule covered (newest first). */
  restDates: string[]
}

export function dateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function parseKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day, 12)
}

export function addDays(key: string, delta: number): string {
  const date = parseKey(key)
  date.setDate(date.getDate() + delta)
  return dateKey(date)
}

/** Monday of the week that contains `key`. */
export function weekStart(key: string): string {
  const date = parseKey(key)
  const offset = (date.getDay() + 6) % 7
  return addDays(key, -offset)
}

export function isActiveDay(activity: DayActivity | undefined): boolean {
  if (!activity) return false
  return activity.lessons > 0 || activity.reviews >= REVIEW_CARDS_FOR_DAY
}

export function computeStreak(active: Set<string>, today: string): StreakInfo {
  const restDates: string[] = []
  const restWeeks = new Set<string>()
  let days = 0
  let cursor = active.has(today) ? today : addDays(today, -1)
  for (let guard = 0; guard < 5000; guard += 1) {
    if (active.has(cursor)) {
      days += 1
    } else {
      const week = weekStart(cursor)
      const before = addDays(cursor, -1)
      // A rest day only bridges two active stretches, once per week.
      if (restWeeks.has(week) || !active.has(before)) break
      restWeeks.add(week)
      restDates.push(cursor)
    }
    cursor = addDays(cursor, -1)
  }
  return { days, restDates: days > 0 ? restDates : [] }
}

export function weekDots(active: Set<string>, restDates: string[], today: string): WeekDot[] {
  const start = weekStart(today)
  const labels = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const rest = new Set(restDates)
  return labels.map((label, index) => {
    const date = addDays(start, index)
    let state: WeekDot['state']
    if (active.has(date)) state = 'done'
    else if (date === today) state = 'today'
    else if (date > today) state = 'future'
    else if (rest.has(date)) state = 'rest'
    else state = 'missed'
    return { date, label, state }
  })
}

/** Rough lesson length in minutes from its content. Rounded to 5, shown with "~". */
export function estimateLessonMinutes(input: { briefWords: number; readingWords: number; dialogueLines: number; exercises: number }): number {
  // Brief read at ~120 wpm, story read slowly with word taps (~60 wpm), ~15 s per dialogue line, ~45 s per exercise.
  const raw = input.briefWords / 120 + input.readingWords / 60 + input.dialogueLines * 0.25 + input.exercises * 0.75
  return Math.max(10, Math.round(raw / 5) * 5)
}

/** Streak lengths that get a one-time moment on the result screen (UX review P2-7). */
export const STREAK_MILESTONES = [7, 30, 100] as const

/**
 * The milestone to show now, or null. Highest one reached that was never shown;
 * lower ones it skipped over count as seen too (a 31-day streak shows 30, never 7 later).
 */
export function streakMilestoneDue(streak: number, seen: Iterable<number>): number | null {
  const shown = new Set(seen)
  const reached = STREAK_MILESTONES.filter((milestone) => streak >= milestone)
  const top = reached.at(-1)
  if (top === undefined || shown.has(top)) return null
  return top
}

/**
 * Home "Review" row of the daily plan. It opens Review as soon as there is anything to do:
 * words in the vault, cards done today, or misses in the mistakes deck (e.g. after a module check only).
 */
export function reviewPlanRow(input: { reviewCards: number; reviewDone: boolean; due: number; words: number; mistakes: number }): { title: string; opens: boolean } {
  const { reviewCards, reviewDone, due, words, mistakes } = input
  const title = reviewDone
    ? `${reviewCards} cards done`
    : reviewCards > 0
      ? `${reviewCards} of ${REVIEW_CARDS_FOR_DAY} cards`
      : due > 0
        ? `${due} due`
        : mistakes > 0
          ? `${mistakes} ${mistakes === 1 ? 'mistake' : 'mistakes'} to fix`
          : words > 0
            ? 'Practise 10 cards'
            : 'Opens after your first lesson'
  return { title, opens: words > 0 || reviewCards > 0 || mistakes > 0 }
}
