'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronRight, Flag, Flame, RotateCcw, X } from 'lucide-react'
import type { LessonContent } from '@/lib/course'
import type { ExerciseAnswer } from '@/lib/exercises/types'
import { ExerciseCard } from '@/components/lesson/ExerciseCard'
import { LeaveSheet } from '@/components/review/LeaveSheet'
import { Scorecard, StatTiles } from '@/components/scorecard/Scorecard'
import { isExerciseAnswered, isExerciseCorrect } from '@/lib/exercises/grading'
import { bumpLocalStreak, claimStreakMilestone, readLocalStreak } from '@/lib/local-progress'
import {
  buildModuleCheck,
  CHECK_PASS_PERCENT,
  checkScoreRecord,
  checkUnits,
  levelCompletedBy,
  scoreModuleCheck,
  type CheckQuestion,
  type CheckResult,
} from '@/lib/module-check'
import { addLessonMistakes } from '@/lib/review/mistakes'
import { saveLessonScore } from '@/lib/scorecard'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const BAR = 'fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[680px] gap-3 bg-white/95 px-5 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-xl'
const MINUTES = 10

type Phase = 'start' | 'quiz' | 'result'

async function loadLesson(unitId: string): Promise<LessonContent> {
  const response = await fetch(`${basePath}/course-data/lessons/${unitId}.json`)
  if (!response.ok) throw new Error('missing')
  return (await response.json()) as LessonContent
}

export default function CheckClient({ moduleId, moduleOrder, moduleTitle }: { moduleId: string; moduleOrder: number; moduleTitle: string }) {
  const router = useRouter()
  const [questions, setQuestions] = useState<CheckQuestion[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [phase, setPhase] = useState<Phase>('start')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, ExerciseAnswer>>({})
  const [result, setResult] = useState<CheckResult | null>(null)
  const [streak, setStreak] = useState(0)
  const [milestone, setMilestone] = useState<number | null>(null)
  const [leaveOpen, setLeaveOpen] = useState(false)
  const startedAt = useRef(0)

  useEffect(() => {
    let cancelled = false
    const units = checkUnits(moduleId)
    Promise.all(units.map((unit) => loadLesson(unit.id).then((lesson) => [unit.id, lesson] as const)))
      .then((entries) => {
        if (!cancelled) setQuestions(buildModuleCheck(moduleId, Object.fromEntries(entries)))
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [moduleId])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [phase, index])

  // Card copies carry the check key as id: exercise ids repeat across units.
  const cards = useMemo(() => (questions ?? []).map((question) => ({ ...question.exercise, id: question.key })), [questions])
  const level = levelCompletedBy(moduleId)

  const start = () => {
    setAnswers({})
    setIndex(0)
    setResult(null)
    setMilestone(null)
    startedAt.current = Date.now()
    setPhase('quiz')
  }

  const finish = () => {
    if (!questions) return
    const scored = scoreModuleCheck(moduleId, questions, (question) => isExerciseCorrect(question.exercise, answers[question.key]))
    const minutes = Math.max(1, Math.round((Date.now() - startedAt.current) / 60000))
    saveLessonScore(checkScoreRecord(moduleId, scored, minutes))
    const missedByUnit = new Map<string, CheckQuestion[]>()
    for (const question of scored.missed) missedByUnit.set(question.unitId, [...(missedByUnit.get(question.unitId) ?? []), question])
    for (const [unitId, missed] of missedByUnit) addLessonMistakes(unitId, missed.map((question) => question.exercise))
    bumpLocalStreak('lesson')
    const days = readLocalStreak()
    setStreak(days)
    setMilestone(claimStreakMilestone(days))
    setResult(scored)
    setPhase('result')
  }

  const leave = (event: React.MouseEvent) => {
    if (phase !== 'quiz' || Object.keys(answers).length === 0) return
    event.preventDefault()
    setLeaveOpen(true)
  }

  if (failed) {
    return (
      <main className="mx-auto flex min-h-screen max-w-[680px] items-center p-6">
        <section className="tactile-card p-6">
          <h1 className="text-headline-md">Module check</h1>
          <p className="mt-2 text-on-surface-variant">Not on the phone yet. Open with wifi.</p>
          <Link href="/" className="mt-4 inline-flex font-semibold text-primary">Home</Link>
        </section>
      </main>
    )
  }

  if (!questions) {
    return (
      <main className="mx-auto flex min-h-screen max-w-[680px] items-center justify-center p-6">
        <p className="text-on-surface-variant">Loading…</p>
      </main>
    )
  }

  if (phase === 'result' && result) {
    const verdict = result.passed
      ? { text: level ? `${level} complete` : 'Passed', tone: 'pass' as const }
      : { text: `Need ${CHECK_PASS_PERCENT}%`, tone: 'fail' as const }
    const misses = result.missed.length
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-[680px] flex-col justify-center px-5 pb-[calc(24px+env(safe-area-inset-bottom,0px))] pt-[calc(24px+env(safe-area-inset-top,0px))]">
        <Scorecard
          eyebrow={`Module ${moduleOrder} check`}
          title={`${result.percent}%`}
          right={result.right}
          total={result.total}
          caption="right"
          verdict={verdict}
          milestone={milestone}
          skills={result.skills}
          rows={result.units.map((row) => ({ label: `Unit ${row.unitIndex}`, value: `${row.right}/${row.total}` }))}
          stats={[
            { value: `+${misses}`, label: 'to Review' },
            { icon: <Flame className="size-4 text-warning" />, value: `${streak}`, label: streak === 1 ? 'day' : 'days' },
          ]}
        >
          {result.passed ? (
            <Link href="/" className="tactile-button flex min-h-14 items-center justify-center gap-2 bg-primary text-body-ui text-on-primary">
              Continue <ChevronRight className="size-5" />
            </Link>
          ) : (
            <button type="button" onClick={start} className="tactile-button flex min-h-14 items-center justify-center gap-2 bg-primary text-body-ui text-on-primary">
              <RotateCcw className="size-5" /> Try again
            </button>
          )}
          {!result.passed && result.weakUnits.length > 0 && (
            <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${result.weakUnits.length}, minmax(0, 1fr))` }}>
              {result.weakUnits.map((row) => (
                <Link
                  key={row.unitId}
                  href={`/lesson/${row.unitId}/`}
                  className="tactile-button flex min-h-12 items-center justify-center bg-surface-container-low text-body-ui text-on-surface"
                >
                  Redo unit {row.unitIndex}
                </Link>
              ))}
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            {result.weakestSkill ? (
              <Link
                href={`/review/?skill=${result.weakestSkill}`}
                className="tactile-button flex min-h-12 items-center justify-center bg-surface-container-low text-body-ui text-on-surface"
              >
                Practise {result.weakestSkill}
              </Link>
            ) : (
              <Link href="/review/" className="tactile-button flex min-h-12 items-center justify-center bg-surface-container-low text-body-ui text-on-surface">
                Review
              </Link>
            )}
            <Link href="/" className="tactile-button flex min-h-12 items-center justify-center bg-surface-container-low text-body-ui text-on-surface">
              Home
            </Link>
          </div>
        </Scorecard>
      </main>
    )
  }

  const total = cards.length
  const card = cards[index]
  const question = questions[index]
  const answered = Boolean(card && isExerciseAnswered(card, answers[card.id]))
  const isLast = index === total - 1

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[680px] flex-col">
      <header className="sticky top-0 z-40 flex items-center gap-3 bg-white/90 px-5 pb-3 pt-[calc(12px+env(safe-area-inset-top,0px))] backdrop-blur-xl">
        <Link
          href="/"
          aria-label="Leave check"
          onClick={leave}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-container-low text-on-surface"
        >
          <X className="size-5" />
        </Link>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
          <div
            className="h-full rounded-full bg-primary transition-[width]"
            style={{ width: `${phase === 'quiz' ? Math.round(((index + (answered ? 1 : 0)) / Math.max(1, total)) * 100) : 0}%` }}
          />
        </div>
      </header>

      {phase === 'start' ? (
        <main className="flex-1 px-5 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-4">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary-fixed/40 text-primary">
            <Flag className="size-6" />
          </span>
          <p className="mt-4 text-sm text-on-surface-variant">Module {moduleOrder} · {moduleTitle}</p>
          <h1 className="text-headline-lg">Module check</h1>
          <div className="mt-6">
            <StatTiles
              stats={[
                { value: `${total}`, label: 'questions' },
                { value: `${CHECK_PASS_PERCENT}%`, label: 'to pass' },
                { value: `~${MINUTES}`, label: 'min' },
              ]}
            />
          </div>
          <p className="mt-4 text-sm text-on-surface-variant">No hints. Misses go to Review.</p>
          <div className={BAR}>
            <button
              type="button"
              onClick={start}
              disabled={total === 0}
              className="tactile-button flex min-h-14 flex-1 items-center justify-center gap-2 bg-primary text-body-ui text-on-primary disabled:opacity-40"
            >
              Start <ChevronRight className="size-5" />
            </button>
          </div>
        </main>
      ) : (
        <main className="flex-1 px-5 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-4">
          <div className="flex items-center justify-between text-sm text-on-surface-variant">
            <span>
              Question <span className="font-semibold text-on-surface">{index + 1}</span> of {total}
            </span>
            {question && <span>Unit {question.unitIndex}</span>}
          </div>
          {card && (
            <div className="mt-3">
              <ExerciseCard
                key={card.id}
                exercise={card}
                index={index}
                total={total}
                answer={answers[card.id]}
                allowHints={false}
                onAnswer={(value) => setAnswers((current) => (card.id in current ? current : { ...current, [card.id]: value }))}
                onMistake={() => {}}
              />
            </div>
          )}
          <div className={BAR}>
            {answered ? (
              isLast ? (
                <button type="button" onClick={finish} className="tactile-button min-h-14 flex-1 bg-success text-body-ui text-white">
                  See my score
                </button>
              ) : (
                <button type="button" onClick={() => setIndex(index + 1)} className="tactile-button min-h-14 flex-1 bg-primary text-body-ui text-on-primary">
                  Continue
                </button>
              )
            ) : null}
          </div>
        </main>
      )}

      <LeaveSheet open={leaveOpen} onStay={() => setLeaveOpen(false)} onLeave={() => router.push('/')} note="This check won't be saved." />
    </div>
  )
}
