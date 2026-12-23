'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Check, ChevronDown, ChevronRight, Flag, Flame, Play } from 'lucide-react'
import { PATHWAY_BY_MODULE_ID } from '@/lib/pathway/catalog'
import { completedUnitIds, unitLessonsForModule, type UnitLesson } from '@/lib/pathway/units'
import { HAND_WRITTEN_UNIT_IDS, REWRITTEN_MODULE_ORDERS } from '@/lib/units/index.generated'
import { mergeCompletedChapterIds, readInProgressPercents, readLocalCompletedChapters, readTodayPlan, subscribeCompletedChapters, type TodayPlan } from '@/lib/local-progress'
import { getAllLocalVocabulary } from '@/lib/local-vocab-vault'
import { passedCheckModuleIds, readSavedScores, unitCovered, type SavedScore } from '@/lib/progress-stats'
import { readMistakeCards } from '@/lib/review/mistakes'
import { reviewPlanRow, type WeekDot } from '@/lib/streak'
import { AccountMenu } from '@/components/auth/AccountMenu'
import { FirstRun, markFirstRunDone, readDailyPlan, readFirstRunDone, type DailyPlan, type Goal } from '@/components/onboarding/FirstRun'
import { getCachedUser } from '@/lib/cloud/auth'
import { TRACKS, trackForModuleOrder, unitsForTrack, type TrackId } from '@/lib/pathway/tracks'

const TRACK_PREF_KEY = 'french-course:home-track'
/** Module check (P0-2): /check/[moduleId]/. False shows the row as "Soon". */
const MODULE_CHECK_READY = true
const MODULE_CHECK_MINUTES = 10
/** Business vocabulary leans on the past tenses taught up to Conversation module 7. */
const BUSINESS_AFTER_MODULE = 8

const LEVEL_NAMES: Record<string, string> = {
  A1: 'Beginner',
  A2: 'Elementary',
  B1: 'Intermediate',
  B2: 'Upper intermediate',
  C1: 'Advanced',
  C2: 'Mastery',
}

type Module = {
  id: string
  title: string
  description: string
  cefr_level: string
  order_index: number
}

type Chapter = {
  id: string
  module_id: string
  title: string
  description: string
  order_index: number
  lesson_content: unknown
}

const HAND_WRITTEN = new Set(HAND_WRITTEN_UNIT_IDS)

/** A module can be opened only when all its units are hand-written; otherwise it shows "Coming soon". */
function isPlayableModule(moduleOrder: number, units: UnitLesson[]) {
  return REWRITTEN_MODULE_ORDERS.has(moduleOrder) || (units.length > 0 && units.every((unit) => HAND_WRITTEN.has(unit.id)))
}

/** Unit 5 "Bilan" / "Révision" lessons revise the module: label them "Review". */
function isReviewUnit(unit: UnitLesson) {
  return /^(bilan|r[ée]vision)\b/i.test(unit.title) || (unit.unitIndex === 5 && /\breview\b/i.test(unit.focus))
}

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

function StatusIcon({ state }: { state: 'done' | 'next' | 'todo' }) {
  if (state === 'done') {
    return (
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-success text-white">
        <Check className="size-4" strokeWidth={3} />
      </span>
    )
  }
  if (state === 'next') {
    return (
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-white">
        <Play className="size-3 fill-white" />
      </span>
    )
  }
  return <span className="m-0.5 size-6 shrink-0 rounded-full shadow-[inset_0_0_0_2px_var(--color-outline-variant)]" />
}

function LessonRow({ unit, done, percent, isNext, minutes }: { unit: UnitLesson; done: boolean; percent?: number; isNext: boolean; minutes?: number }) {
  const shown = Math.max(0, Math.min(99, percent ?? 0))
  const started = !done && shown > 0
  const kind = isReviewUnit(unit) ? 'Review' : 'Lesson'
  const meta = done ? 'Done' : started ? `${shown}% done` : minutes ? `${kind} · ~${minutes} min` : kind
  return (
    <Link href={`/lesson/${unit.id}/`} className="rounded-xl hover:bg-surface-container">
      <div className="flex min-h-14 items-center gap-3 px-4 py-2">
        <StatusIcon state={done ? 'done' : started || isNext ? 'next' : 'todo'} />
        <div className="min-w-0 flex-1">
          <p className={`truncate text-body-ui ${isNext ? 'font-bold' : 'font-semibold'}`}>{unit.unitIndex}. {unit.title}</p>
          <p className="truncate text-xs text-on-surface-variant">{meta}</p>
        </div>
      </div>
    </Link>
  )
}

function CheckRow({ moduleId, score, passed, unitsDone }: { moduleId: string; score?: SavedScore; passed: boolean; unitsDone: boolean }) {
  const percent = score ? Math.round((score.firstTry / score.total) * 100) : null
  const body = (
    <div className="flex min-h-14 items-center gap-3 px-4 py-2">
      {passed ? (
        <StatusIcon state="done" />
      ) : (
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant">
          <Flag className="size-3.5" />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-body-ui font-semibold">Module check</p>
        <p className="truncate text-xs text-on-surface-variant">
          {passed && percent !== null
            ? `Passed · ${percent}%`
            : percent !== null
              ? `${percent}% · Need 70%`
              : MODULE_CHECK_READY && !unitsDone
                ? (
                    <>
                      Know this? <span className="font-semibold text-primary">Take the check</span>
                    </>
                  )
                : `Check · ${MODULE_CHECK_MINUTES} min`}
        </p>
      </div>
      {!MODULE_CHECK_READY && !score ? (
        <span className="shrink-0 rounded-full bg-surface-container px-2.5 py-1 text-xs font-semibold text-on-surface-variant">Soon</span>
      ) : null}
    </div>
  )
  // Skip ahead (P1-3): the check is open before the lessons are done; a pass counts the module as done.
  if (MODULE_CHECK_READY) {
    return (
      <Link href={`/check/${moduleId}/`} className="rounded-xl hover:bg-surface-container">
        {body}
      </Link>
    )
  }
  return <div aria-disabled="true" className={score ? '' : 'opacity-60'}>{body}</div>
}

function WeekDots({ week }: { week: WeekDot[] }) {
  const style: Record<WeekDot['state'], string> = {
    done: 'bg-white text-primary',
    today: 'text-white shadow-[inset_0_0_0_2px_#fff]',
    rest: 'bg-white/35 text-white',
    missed: 'bg-white/10 text-white/60',
    future: 'bg-white/10 text-white/60',
  }
  const names: Record<WeekDot['state'], string> = { done: 'done', today: 'today', rest: 'rest day', missed: 'missed', future: 'later' }
  return (
    <ol className="flex justify-between" aria-label="This week">
      {week.map((dot) => (
        <li key={dot.date} aria-label={`${dot.date}: ${names[dot.state]}`} className={`flex size-8 items-center justify-center rounded-full text-xs font-semibold ${style[dot.state]}`}>
          {dot.state === 'done' ? <Check className="size-4" strokeWidth={3} /> : dot.label}
        </li>
      ))}
    </ol>
  )
}

function PlanRow({
  href,
  done,
  label,
  title,
  last,
}: {
  href?: string
  done: boolean
  label: string
  title: string
  last?: boolean
}) {
  const body = (
    <span className={`flex min-h-16 items-center gap-3 px-4 py-3 ${last ? '' : 'border-b border-surface-container-high'}`}>
      {done ? (
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-success text-white">
          <Check className="size-4" strokeWidth={3} />
        </span>
      ) : (
        <span className="m-0.5 size-6 shrink-0 rounded-full shadow-[inset_0_0_0_2px_var(--color-outline-variant)]" />
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs text-on-surface-variant">{label}</span>
        <span className="block truncate text-body-ui font-semibold">{title}</span>
      </span>
      {href ? <ChevronRight className="size-5 shrink-0 text-primary" /> : null}
    </span>
  )
  return href ? (
    <Link href={href} className="block hover:bg-surface-container-low">
      {body}
    </Link>
  ) : (
    <div>{body}</div>
  )
}

function countReview(unreviewable: Set<string>): { due: number; words: number } {
  const now = Date.now()
  const words = getAllLocalVocabulary().filter((item) => !unreviewable.has(item.vocab_id))
  return { due: words.filter((item) => new Date(item.next_review_at).getTime() <= now).length, words: words.length }
}

export default function HomeClient({
  modules: courseModules,
  unitMinutes = {},
  unreviewableIds = [],
}: {
  modules: Module[]
  chapters?: Chapter[]
  /** "~N min" per playable unit, estimated at build time from its content. */
  unitMinutes?: Record<string, number>
  /** Lemma ids Review never quizzes (proper nouns), so the due count matches Review. */
  unreviewableIds?: string[]
}) {
  const [completedRaw, setCompletedRaw] = useState<Set<string>>(new Set())
  const [inProgressPercents, setInProgressPercents] = useState<Record<string, number>>({})
  const [progressReady, setProgressReady] = useState(false)
  const [trackId, setTrackId] = useState<TrackId>('conversation')
  const [plan, setPlan] = useState<TodayPlan | null>(null)
  const [dueCount, setDueCount] = useState(0)
  const [reviewWords, setReviewWords] = useState(0)
  const [mistakeCount, setMistakeCount] = useState(0)
  const [scores, setScores] = useState<SavedScore[]>([])
  const [firstName, setFirstName] = useState('')
  const [showFirstRun, setShowFirstRun] = useState(false)
  const [dailyPlan, setDailyPlan] = useState<DailyPlan>('lesson-review')
  const [jump, setJump] = useState<'up' | 'down' | null>(null)
  const currentModuleRef = useRef<HTMLDetailsElement | null>(null)
  const unreviewable = useMemo(() => new Set(unreviewableIds), [unreviewableIds])

  useEffect(() => {
    const refresh = () => {
      setCompletedRaw(new Set([...mergeCompletedChapterIds([]), ...readLocalCompletedChapters()]))
      setInProgressPercents(readInProgressPercents())
      setPlan(readTodayPlan())
      const review = countReview(unreviewable)
      setDueCount(review.due)
      setReviewWords(review.words)
      setMistakeCount(readMistakeCards().length)
      setScores(readSavedScores())
    }
    void Promise.resolve().then(() => {
      refresh()
      setFirstName((getCachedUser()?.name || '').split(' ')[0] || '')
      setDailyPlan(readDailyPlan())
      try {
        const saved = localStorage.getItem(TRACK_PREF_KEY)
        if (saved === 'conversation' || saved === 'business' || saved === 'advanced') setTrackId(saved)
      } catch {
        // storage blocked: default track
      }
      if (!readFirstRunDone()) {
        // Learners who already have progress skip the intro.
        if (mergeCompletedChapterIds([]).size > 0) markFirstRunDone()
        else setShowFirstRun(true)
      }
      setProgressReady(true)
    })
    const unsubscribe = subscribeCompletedChapters(refresh)
    const onFocus = () => refresh()
    window.addEventListener('focus', onFocus)
    window.addEventListener('french-course-vault', onFocus)
    return () => {
      unsubscribe()
      window.removeEventListener('focus', onFocus)
      window.removeEventListener('french-course-vault', onFocus)
    }
  }, [unreviewable])

  const completedIds = useMemo(() => completedUnitIds(completedRaw), [completedRaw])
  const passedModules = useMemo(() => passedCheckModuleIds(scores), [scores])
  /** Lesson finished, or its module check passed (skip ahead). Lesson rows still show their own state. */
  const covered = (unit: UnitLesson) => unitCovered(unit, completedIds, passedModules)

  const chooseTrack = (next: TrackId) => {
    setTrackId(next)
    try {
      localStorage.setItem(TRACK_PREF_KEY, next)
    } catch {
      // ignore
    }
  }

  const finishFirstRun = (choice: { goal?: Goal; plan?: DailyPlan }) => {
    markFirstRunDone(choice)
    if (choice.goal) chooseTrack(choice.goal)
    if (choice.plan) setDailyPlan(choice.plan)
    setShowFirstRun(false)
  }

  const track = TRACKS.find((item) => item.id === trackId) ?? TRACKS[0]

  /** Track modules in path order, with their units and whether they can be played yet. */
  const path = useMemo(() => {
    return courseModules
      .filter((module) => trackForModuleOrder(module.order_index) === trackId)
      .sort((a, b) => track.moduleOrders.indexOf(a.order_index) - track.moduleOrders.indexOf(b.order_index))
      .map((module) => {
        const pathwayModule = PATHWAY_BY_MODULE_ID.get(module.id)
        const units = pathwayModule ? unitLessonsForModule(pathwayModule) : []
        return { module, units, playable: isPlayableModule(module.order_index, units) }
      })
  }, [courseModules, trackId, track])

  const playableUnits = path.filter((item) => item.playable).flatMap((item) => item.units)
  const doneCount = playableUnits.filter(covered).length
  const nextUnit = playableUnits.find((unit) => !covered(unit)) ?? null
  const comingSoonLeft = path.some((item) => !item.playable)
  const nextModuleId = nextUnit?.moduleId ?? null

  // Today's lesson: the next one on this tab, else the next playable one on any track (Conversation first).
  const todayUnit = useMemo(() => {
    if (nextUnit) return nextUnit
    for (const other of TRACKS) {
      const units = courseModules
        .filter((module) => trackForModuleOrder(module.order_index) === other.id)
        .sort((a, b) => other.moduleOrders.indexOf(a.order_index) - other.moduleOrders.indexOf(b.order_index))
        .flatMap((module) => {
          const pathwayModule = PATHWAY_BY_MODULE_ID.get(module.id)
          const list = pathwayModule ? unitLessonsForModule(pathwayModule) : []
          return isPlayableModule(module.order_index, list) ? list : []
        })
      const found = units.find((unit) => !unitCovered(unit, completedIds, passedModules))
      if (found) return found
    }
    return null
  }, [nextUnit, courseModules, completedIds, passedModules])

  // Current CEFR stage: the module with the next lesson, else the last playable one.
  const currentEntry =
    path.find((item) => item.module.id === nextModuleId) ?? [...path].reverse().find((item) => item.playable) ?? path[0]
  const stageLevel = currentEntry?.module.cefr_level ?? 'A1'
  const stageModules = path.filter((item) => item.module.cefr_level === stageLevel)
  const stagePosition = Math.max(1, stageModules.findIndex((item) => item.module.id === currentEntry?.module.id) + 1)
  const stageUnits = stageModules.flatMap((item) => item.units)
  const stagePct = stageUnits.length ? Math.round((stageUnits.filter(covered).length / stageUnits.length) * 100) : 0

  const conversationEarly = useMemo(() => {
    if (trackId !== 'business') return false
    const early = unitsForTrack('conversation').filter((unit) => unit.moduleOrder < BUSINESS_AFTER_MODULE)
    return early.some((unit) => !unitCovered(unit, completedIds, passedModules))
  }, [trackId, completedIds, passedModules])

  const checkScoreByModule = useMemo(() => {
    const out = new Map<string, SavedScore>()
    for (const score of scores) {
      if (score.kind !== 'check') continue
      const key = score.moduleId ?? path.find((item) => item.module.order_index === score.moduleOrder)?.module.id
      if (!key) continue
      const previous = out.get(key)
      const better = !previous || (score.passed && !previous.passed) || score.firstTry / score.total > previous.firstTry / previous.total
      if (better) out.set(key, score)
    }
    return out
  }, [scores, path])

  // "Jump back" when the current module is scrolled off-screen (P2-8).
  useEffect(() => {
    const node = currentModuleRef.current
    if (!node || !progressReady) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setJump(null)
      else setJump(entry.boundingClientRect.top < 0 ? 'up' : 'down')
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [progressReady, nextModuleId, trackId])

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
  const reviewCards = plan?.reviewCards ?? 0
  const reviewRow = reviewPlanRow({ reviewCards, reviewDone: Boolean(plan?.reviewDone), due: dueCount, words: reviewWords, mistakes: mistakeCount })
  const nextStarted = todayUnit ? (inProgressPercents[todayUnit.id] ?? 0) > 0 : false
  const lessonLabel = todayUnit
    ? `${plan?.lessonDone ? 'Next' : nextStarted ? 'Continue' : 'Lesson'} · Module ${todayUnit.moduleOrder}, unit ${todayUnit.unitIndex}${dailyPlan === 'review-on-busy-days' && !plan?.lessonDone ? ' · optional' : ''}`
    : plan?.lessonDone
      ? 'Lesson · Done today'
      : 'Lesson'
  const firstOfLevel = new Set(path.filter((item, index) => index === 0 || path[index - 1].module.cefr_level !== item.module.cefr_level).map((item) => item.module.id))

  return (
    <div className="flex flex-col gap-6">
      {showFirstRun ? <FirstRun initialGoal={trackId === 'business' ? 'business' : 'conversation'} onDone={finishFirstRun} /> : null}

      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-on-surface-variant">{today}</p>
          <h1 className="text-headline-lg">Bonjour{firstName ? `, ${firstName}` : ''}</h1>
        </div>
        <AccountMenu />
      </header>

      <section aria-label="Today" className="flex flex-col gap-4 rounded-3xl bg-primary p-5 text-on-primary">
        <div className="flex items-center justify-between gap-3">
          <p className="text-headline-md">Today</p>
          <p className="flex items-center gap-1.5 text-sm font-semibold" aria-label={`${plan?.streak ?? 0}-day streak`}>
            <Flame className={`size-4 ${plan?.streak ? 'fill-white' : ''}`} />
            {plan?.streak ? plural(plan.streak, 'day') : 'No streak yet'}
          </p>
        </div>
        {plan ? <WeekDots week={plan.week} /> : <div className="h-8" />}
        <div className="overflow-hidden rounded-2xl bg-white text-on-surface">
          {todayUnit ? (
            <PlanRow href={`/lesson/${todayUnit.id}/`} done={Boolean(plan?.lessonDone)} label={lessonLabel} title={todayUnit.title} />
          ) : comingSoonLeft ? (
            <PlanRow done={Boolean(plan?.lessonDone)} label={lessonLabel} title="Next module coming soon" />
          ) : (
            <PlanRow done={Boolean(plan?.lessonDone)} label={lessonLabel} title="Track complete" />
          )}
          <PlanRow href={reviewRow.opens ? '/review/' : undefined} done={Boolean(plan?.reviewDone)} label="Review" title={reviewRow.title} last />
        </div>
        {plan?.restUsed ? <p className="-mt-1 text-xs text-white/85">Rest day used this week</p> : null}
      </section>

      <div role="tablist" aria-label="Tracks" className="grid grid-cols-3 gap-1 rounded-xl bg-surface-container-low p-1">
        {TRACKS.map((item) => {
          const active = item.id === trackId
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => chooseTrack(item.id)}
              className={`min-h-9 rounded-[9px] text-sm ${active ? 'bg-white font-semibold text-on-surface shadow-sm' : 'font-medium text-on-surface-variant'}`}
            >
              {item.id === 'advanced' ? 'Advanced' : item.title}
            </button>
          )
        })}
      </div>

      <div className="-mt-2 flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3 text-sm">
          <p className="min-w-0 font-semibold">{stageLevel} · Module {stagePosition} of {stageModules.length}</p>
          <p className="shrink-0 text-on-surface-variant">{playableUnits.length ? `${doneCount} of ${playableUnits.length} done` : 'Coming soon'}</p>
        </div>
        <div className="h-1 rounded-full bg-surface-container-highest" role="progressbar" aria-label={`${stageLevel} progress`} aria-valuenow={stagePct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-1 rounded-full bg-primary" style={{ width: `${stagePct}%` }} />
        </div>
        {conversationEarly ? (
          <p className="text-xs text-on-surface-variant">Best after Conversation module {BUSINESS_AFTER_MODULE}</p>
        ) : track.optional ? (
          <p className="text-xs text-on-surface-variant">Optional · skip freely</p>
        ) : null}
      </div>

      <section className="flex flex-col gap-3">
        {!progressReady ? (
          <p className="py-8 text-center text-on-surface-variant">Loading…</p>
        ) : (
          path.flatMap(({ module, units, playable }) => {
            const level = module.cefr_level
            const header = firstOfLevel.has(module.id) ? (
              <h2 key={`level-${level}-${module.id}`} className="mt-3 flex items-baseline gap-2 first:mt-0">
                <span className="text-headline-md">{level}</span>
                <span className="text-sm text-on-surface-variant">{LEVEL_NAMES[level] ?? ''}</span>
              </h2>
            ) : null
            const done = units.filter((unit) => completedIds.has(unit.id)).length
            const passed = passedModules.has(module.id)
            const pct = passed ? 100 : units.length ? Math.round((done / units.length) * 100) : 0
            const isCurrent = module.id === nextModuleId
            const checkScore = checkScoreByModule.get(module.id)
            const checkPct = passed && checkScore ? Math.round((checkScore.firstTry / checkScore.total) * 100) : null
            if (!playable) {
              return [
                header,
                <div key={module.id} className="flex min-h-16 items-center gap-3 rounded-[20px] bg-surface-container-low/60 px-4 py-3 opacity-70">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-on-surface-variant">Module {module.order_index}</p>
                    <h3 className="truncate text-body-ui font-bold text-on-surface-variant">{module.title}</h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-surface-container px-2.5 py-1 text-xs font-semibold text-on-surface-variant">Coming soon</span>
                </div>,
              ]
            }
            return [
              header,
              <details
                key={module.id}
                id={`module-${module.order_index}`}
                ref={isCurrent ? currentModuleRef : undefined}
                open={isCurrent}
                className="group scroll-mt-6 rounded-[20px] bg-surface-container-low"
              >
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-on-surface-variant">Module {module.order_index}</p>
                    <h3 className="truncate text-body-ui font-bold">{module.title}</h3>
                    <div className="mt-2 h-1 rounded-full bg-surface-container-highest">
                      <div className="h-1 rounded-full bg-primary" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  {checkPct !== null ? (
                    <span className="flex shrink-0 items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
                      <Check className="size-3" strokeWidth={3} />
                      {checkPct}%
                    </span>
                  ) : (
                    <span className="shrink-0 text-xs text-on-surface-variant">{done}/{units.length}</span>
                  )}
                  <ChevronDown className="size-5 shrink-0 text-on-surface-variant transition-transform group-open:rotate-180" />
                </summary>
                <div className="flex flex-col pb-2">
                  {units.map((unit) => (
                    <LessonRow
                      key={unit.id}
                      unit={unit}
                      done={completedIds.has(unit.id)}
                      percent={inProgressPercents[unit.id]}
                      isNext={unit.id === nextUnit?.id}
                      minutes={unitMinutes[unit.id]}
                    />
                  ))}
                  <CheckRow moduleId={module.id} score={checkScore} passed={passed} unitsDone={done === units.length} />
                </div>
              </details>,
            ]
          })
        )}
      </section>

      {jump && nextUnit ? (
        <button
          type="button"
          onClick={() => currentModuleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="fixed bottom-[calc(60px+2.75rem+env(safe-area-inset-bottom,0px))] left-1/2 z-40 flex min-h-11 -translate-x-1/2 items-center gap-1.5 rounded-full bg-on-surface px-4 text-sm font-semibold text-white shadow-lg md:bottom-8"
        >
          {jump === 'up' ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}
          Jump back
        </button>
      ) : null}
    </div>
  )
}
