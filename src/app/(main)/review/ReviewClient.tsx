'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronRight, Layers, LogOut, Play } from 'lucide-react'
import { ExerciseCard } from '@/components/lesson/ExerciseCard'
import { VocabFlashcard } from '@/components/review/VocabFlashcard'
import { LeaveSheet } from '@/components/review/LeaveSheet'
import { useReviewSessionLock } from '@/components/review/ReviewSessionLock'
import { Scorecard } from '@/components/scorecard/Scorecard'
import type { ExerciseAnswer, LessonExercise } from '@/lib/exercises/types'
import { isExerciseCorrect } from '@/lib/exercises/grading'
import { BUNDLED_CHAPTER_IDS } from '@/lib/bundled-chapter-ids'
import { BUNDLED_VOCABULARY } from '@/lib/bundled-vocabulary'
import { getAllLocalVocabulary, enqueueLocalVocabulary, scoreLocalVocabulary, subscribeLocalVault } from '@/lib/local-vocab-vault'
import { bumpLocalStreak, claimStreakMilestone, mergeCompletedChapterIds } from '@/lib/local-progress'
import { buildFlashcardDeck, countPoolByFilter, FLASHCARD_FILTERS, flashcardQuality } from '@/lib/review/flashcards'
import { filterReviewPool } from '@/lib/review/pool-filter'
import { buildReviewSession, emptySessionMessage } from '@/lib/review/session'
import { lemmaIdsForChapter } from '@/lib/review/lemmas'
import { mistakeTask, pickMistakes, readMistakeCards, recordMistakeResult, syncMistakesFromScores, withMistakes, type MistakeCard } from '@/lib/review/mistakes'
import { appendReviewSession, localDateString, readSavedScores, reviewCardsToday } from '@/lib/progress-stats'
import { SKILLS, skillOf, tallyBySkill, type Skill } from '@/lib/scorecard'
import type {
  FlashcardDeck,
  FlashcardPosFilter,
  ReviewPoolItem,
  ReviewSessionPlan,
  ReviewTask,
  SessionMode,
} from '@/lib/review/types'
import { calculateSrsSchedule } from '@/lib/srs'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const SESSION_SIZE = 15
/** Review cards in one day that count the day for the streak (UX review P0-4). */
const STREAK_CARDS = 10

function resolveBundled(vocabId: string) {
  return BUNDLED_VOCABULARY.find((item) => item.id === vocabId) ?? null
}

function enrichPoolItem(item: Omit<ReviewPoolItem, 'source'> & { source?: 'remote' | 'local' }, source: 'remote' | 'local'): ReviewPoolItem {
  const bundled = resolveBundled(item.vocab_id)
  return {
    ...item,
    source,
    word: item.word ?? bundled?.word ?? null,
    base_translation: item.base_translation ?? bundled?.base_translation ?? null,
    part_of_speech: item.part_of_speech ?? bundled?.part_of_speech ?? null,
    register: item.register ?? bundled?.register ?? null,
    example_french: item.example_french ?? bundled?.example?.french ?? null,
    example_english: item.example_english ?? bundled?.example?.english ?? null,
  }
}

function enrichPoolItems(
  items: Array<Omit<ReviewPoolItem, 'source'> & { source?: 'remote' | 'local' }>,
  source: 'remote' | 'local',
): ReviewPoolItem[] {
  return filterReviewPool(items.map((item) => enrichPoolItem(item, source)))
}

async function loadLessonExercises(unitId: string): Promise<LessonExercise[]> {
  const response = await fetch(`${basePath}/course-data/lessons/${unitId}.json`)
  if (!response.ok) throw new Error('missing')
  const lesson = (await response.json()) as { exercises?: LessonExercise[] }
  return lesson.exercises ?? []
}

type HubMode = 'exercises' | 'flashcards'

/** `/review/?skill=Grammar` (from Progress) starts a session with only that skill's questions. */
function skillFromUrl(): Skill | null {
  if (typeof window === 'undefined') return null
  const value = new URLSearchParams(window.location.search).get('skill')
  return SKILLS.find((skill) => skill.toLowerCase() === value?.toLowerCase()) ?? null
}

function clearSkillFromUrl() {
  const url = new URL(window.location.href)
  if (!url.searchParams.has('skill')) return
  url.searchParams.delete('skill')
  history.replaceState(history.state, '', url.toString())
}
type Result = { id: string; correct: boolean; vocabId?: string; mistakeId?: string; exercise?: LessonExercise; cleared?: boolean }

export default function ReviewClient() {
  const [pool, setPool] = useState<ReviewPoolItem[]>([])
  const [mistakes, setMistakes] = useState<MistakeCard[]>([])
  const [session, setSession] = useState<ReviewSessionPlan | null>(null)
  const [flashDeck, setFlashDeck] = useState<FlashcardDeck | null>(null)
  const [hubMode, setHubMode] = useState<HubMode>('exercises')
  const [posFilter, setPosFilter] = useState<FlashcardPosFilter>('all')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, ExerciseAnswer>>({})
  const [loading, setLoading] = useState(false)
  const [booting, setBooting] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [results, setResults] = useState<Result[]>([])
  const [seenTaskIds, setSeenTaskIds] = useState<string[]>([])
  const [pending, setPending] = useState<{ quality: number; correct: boolean } | null>(null)
  const [leaveOpen, setLeaveOpen] = useState(false)
  const [focusSkill, setFocusSkill] = useState<Skill | null>(null)
  const [sessionSkill, setSessionSkill] = useState<Skill | null>(null)
  const [milestone, setMilestone] = useState<number | null>(null)
  const loggedRef = useRef(false)
  const { setActive: setReviewSessionLock } = useReviewSessionLock()

  const task = session?.tasks[index]
  const flashCard = flashDeck?.cards[index]

  const loadPool = useCallback(async () => {
    const completedIds = [...mergeCompletedChapterIds([])]
    const authoredCompleted = completedIds.filter((id) => BUNDLED_CHAPTER_IDS.includes(id))
    let localItems = getAllLocalVocabulary()
    const knownIds = new Set(localItems.map((item) => item.vocab_id))
    if (authoredCompleted.length > 0) {
      const needed = [...new Set(authoredCompleted.flatMap((id) => lemmaIdsForChapter(id)))]
      const missing = needed.filter((id) => !knownIds.has(id))
      if (missing.length) enqueueLocalVocabulary(missing)
      localItems = getAllLocalVocabulary()
    }
    setPool(enrichPoolItems(localItems, 'local'))
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        await loadPool()
      } catch {
        if (!cancelled) setPool(enrichPoolItems(getAllLocalVocabulary(), 'local'))
      }
      try {
        await syncMistakesFromScores(readSavedScores(), loadLessonExercises)
      } catch {
        // offline: the deck still has earlier cards
      }
      if (!cancelled) {
        setFocusSkill(skillFromUrl())
        setMistakes(readMistakeCards())
        setBooting(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [loadPool])

  useEffect(() => {
    return subscribeLocalVault(() => {
      const localItems = enrichPoolItems(getAllLocalVocabulary(), 'local')
      setPool((current) => {
        const remote = filterReviewPool(current.filter((item) => item.source === 'remote'))
        const remoteIds = new Set(remote.map((item) => item.vocab_id))
        const local = localItems.filter((item) => !remoteIds.has(item.vocab_id))
        return filterReviewPool([...remote, ...local])
      })
    })
  }, [])

  useEffect(() => {
    const inSession = Boolean(session || flashDeck)
    setReviewSessionLock(inSession)
    return () => setReviewSessionLock(false)
  }, [session, flashDeck, setReviewSessionLock])

  const preview = useMemo(() => {
    if (!pool.length) return null
    return buildReviewSession(pool, 'daily', { size: SESSION_SIZE })
  }, [pool])

  const mistakesToday = useMemo(() => pickMistakes(mistakes), [mistakes])

  /** Questions of one skill: that skill's mistakes first, then matching words from the pool. */
  const buildSkillSession = useCallback(
    (skill: Skill, exclude: string[] = []): ReviewSessionPlan => {
      const skip = new Set(exclude)
      const fromMistakes = readMistakeCards()
        .filter((card) => skillOf(card.exercise) === skill)
        .map(mistakeTask)
        .filter((item) => !skip.has(item.id))
      const fromPool = buildReviewSession(pool, 'daily', { size: 60, excludeTaskIds: exclude }).tasks.filter(
        (item) => skillOf(item.exercise) === skill,
      )
      const tasks = [...fromMistakes, ...fromPool].slice(0, SESSION_SIZE)
      return {
        mode: 'daily',
        tasks,
        poolSize: pool.length,
        dueCount: tasks.length,
        weakCount: fromMistakes.length,
        estimatedMinutes: Math.max(1, Math.round(tasks.length * 0.4)),
      }
    },
    [pool],
  )

  const focusCount = useMemo(() => (focusSkill ? buildSkillSession(focusSkill).tasks.length : 0), [focusSkill, buildSkillSession])

  const applyScoreToPool = (vocabId: string, quality: number, previous: ReviewPoolItem) => {
    const schedule = calculateSrsSchedule(
      {
        repetitionCount: previous.repetition_count,
        easeFactor: previous.ease_factor,
        intervalDays: previous.interval_days,
      },
      quality,
    )
    return {
      ...previous,
      repetition_count: schedule.repetitionCount,
      ease_factor: schedule.easeFactor,
      interval_days: schedule.intervalDays,
      next_review_at: schedule.nextReview.toISOString(),
      last_reviewed_at: new Date().toISOString(),
      total_encounters: previous.total_encounters + 1,
      mistake_count: previous.mistake_count + (quality < 3 ? 1 : 0),
    }
  }

  const resetRun = () => {
    setIndex(0)
    setAnswers({})
    setPending(null)
    setResults([])
    setError(null)
    setMilestone(null)
    loggedRef.current = false
  }

  const startSkillSession = (skill: Skill, more = false) => {
    const plan = buildSkillSession(skill, more ? seenTaskIds : [])
    if (!plan.tasks.length) {
      setError(`No ${skill} questions to practise yet.`)
      return
    }
    setHubMode('exercises')
    setFlashDeck(null)
    setSessionSkill(skill)
    setSession(plan)
    resetRun()
    if (!more) setSeenTaskIds([])
  }

  const startSession = (mode: SessionMode) => {
    setSessionSkill(null)
    const base = buildReviewSession(pool, mode, {
      size: SESSION_SIZE,
      excludeTaskIds: mode === 'continue' ? seenTaskIds : [],
    })
    const cards = pickMistakes(readMistakeCards(), undefined, seenTaskIds.filter((id) => id.startsWith('mistake:')).map((id) => id.slice(8)))
    const plan = withMistakes(base, cards)
    if (!plan.tasks.length) {
      setError(emptySessionMessage(pool.length))
      return
    }
    setHubMode('exercises')
    setFlashDeck(null)
    setSession(plan)
    resetRun()
    if (mode === 'daily') setSeenTaskIds([])
  }

  const startFlashcards = () => {
    const deck = buildFlashcardDeck(pool, { posFilter, size: 20 })
    if (!deck.cards.length) {
      setError('No words match this filter yet. Finish a lesson or pick All.')
      return
    }
    setHubMode('flashcards')
    setSession(null)
    setFlashDeck(deck)
    resetRun()
  }

  /** Save the run once: session log for Progress, streak when ≥ 10 cards today. */
  const logRun = (finalResults: Result[]) => {
    if (loggedRef.current || finalResults.length === 0) return
    loggedRef.current = true
    const before = reviewCardsToday()
    appendReviewSession({
      date: localDateString(),
      right: finalResults.filter((row) => row.correct).length,
      total: finalResults.length,
      stronger: new Set(finalResults.filter((row) => row.correct && row.vocabId).map((row) => row.vocabId)).size,
      backTomorrow: finalResults.filter((row) => !row.correct).length,
    })
    // Today counts for the streak once 10+ review cards are done (P0-4). Bump once, when the day crosses 10.
    const after = reviewCardsToday()
    if (before < STREAK_CARDS && after >= STREAK_CARDS) {
      bumpLocalStreak('review', after)
      setMilestone(claimStreakMilestone())
    }
    setMistakes(readMistakeCards())
  }

  const goToNextExercise = (current: ReviewTask, quality: number) => {
    setSeenTaskIds((ids) => [...ids, current.id])
    setPending(null)
    if (current.vocabId) {
      setPool((currentPool) =>
        currentPool.map((item) => (item.vocab_id === current.vocabId ? applyScoreToPool(current.vocabId!, quality, item) : item)),
      )
    }
    if (session && index + 1 < session.tasks.length) {
      setIndex((value) => value + 1)
      return
    }
    logRun(results)
    setIndex(session?.tasks.length ?? 0)
  }

  const onCardAnswer = (answer: ExerciseAnswer) => {
    if (!task || pending !== null) return
    setAnswers((current) => ({ ...current, [task.id]: answer }))
    const correct = isExerciseCorrect(task.exercise, answer)
    const quality = correct ? 4 : 1
    setError(null)
    try {
      let cleared = false
      if (task.mistakeId) cleared = recordMistakeResult(task.mistakeId, correct)
      else if (task.vocabId) scoreLocalVocabulary(task.vocabId, quality)
      setResults((rows) => [...rows, { id: task.id, correct, vocabId: task.vocabId, mistakeId: task.mistakeId, exercise: task.exercise, cleared }])
      setPending({ quality, correct })
    } catch (caughtError) {
      setAnswers((current) => {
        const next = { ...current }
        delete next[task.id]
        return next
      })
      setError(caughtError instanceof Error ? caughtError.message : 'Could not save this answer.')
    }
  }

  const onFlashRate = (rating: 'again' | 'easy' | 'hard') => {
    if (!flashCard || loading) return
    const quality = flashcardQuality(rating)
    setLoading(true)
    setError(null)
    try {
      scoreLocalVocabulary(flashCard.vocab_id, quality)
      setPool((currentPool) =>
        currentPool.map((item) => (item.vocab_id === flashCard.vocab_id ? applyScoreToPool(flashCard.vocab_id, quality, item) : item)),
      )
      const nextResults = [...results, { id: flashCard.vocab_id, correct: quality >= 3, vocabId: flashCard.vocab_id }]
      setResults(nextResults)
      if (flashDeck && index + 1 < flashDeck.cards.length) {
        setIndex((value) => value + 1)
      } else {
        logRun(nextResults)
        setIndex(flashDeck?.cards.length ?? 0)
      }
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Could not save this card.')
    } finally {
      setLoading(false)
    }
  }

  const backToHub = useCallback(() => {
    setSession(null)
    setFlashDeck(null)
    setIndex(0)
    setPending(null)
    setLeaveOpen(false)
    setMistakes(readMistakeCards())
  }, [])

  const leaveSession = () => {
    // Partial runs still count toward today's cards and the Progress log.
    logRun(results)
    backToHub()
  }

  const inExerciseSession = Boolean(session)
  const inFlashSession = Boolean(flashDeck)
  const inActiveSession = (inExerciseSession && Boolean(task)) || (inFlashSession && Boolean(flashCard))

  useEffect(() => {
    if (!inActiveSession) return
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ''
    }
    const onPopState = () => {
      history.pushState(null, '', window.location.href)
      setLeaveOpen(true)
    }
    history.pushState(null, '', window.location.href)
    window.addEventListener('beforeunload', onBeforeUnload)
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload)
      window.removeEventListener('popstate', onPopState)
    }
  }, [inActiveSession])

  const exerciseDone = inExerciseSession && !task
  const flashDone = inFlashSession && !flashCard
  const showHub = !inExerciseSession && !inFlashSession
  const sessionTotal = session?.tasks.length ?? flashDeck?.cards.length ?? 0

  if (booting) {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-headline-lg">Review</h1>
        <p className="text-sm text-on-surface-variant">Loading…</p>
      </div>
    )
  }

  const right = results.filter((row) => row.correct).length
  const stronger = new Set(results.filter((row) => row.correct && row.vocabId).map((row) => row.vocabId)).size
  const backTomorrow = results.filter((row) => !row.correct).length
  const fixed = results.filter((row) => row.cleared).length
  const skills = tallyBySkill(
    results.map((row) => row.exercise).filter((exercise): exercise is LessonExercise => Boolean(exercise)),
    (exercise) => results.find((row) => row.exercise === exercise)?.correct ?? false,
  )
  const dueCount = preview?.dueCount ?? 0
  const minutes = Math.max(1, Math.round(((preview?.tasks.length ?? 0) + mistakesToday.length) * 0.4))

  return (
    <div className={`flex flex-col gap-5 ${inActiveSession ? 'pb-24' : ''}`}>
      {!inActiveSession && !exerciseDone && !flashDone && <h1 className="text-headline-lg">Review</h1>}

      {showHub && !focusSkill && pool.length === 0 && mistakes.length === 0 && (
        <section className="tactile-card flex flex-col items-start gap-3 p-5">
          <h2 className="text-headline-md">Nothing to review yet</h2>
          <p className="text-sm text-on-surface-variant">Finish a lesson. Its words land here.</p>
          <Link href="/" className="tactile-button inline-flex min-h-11 items-center bg-primary px-5 text-on-primary">Next lesson</Link>
        </section>
      )}

      {showHub && focusSkill && (
        <section className="tactile-card space-y-4 border-2 border-primary p-5" aria-label={`Practise ${focusSkill}`}>
          <div>
            <p className="text-headline-lg">Practise {focusSkill}</p>
            <p className="mt-1 text-sm text-on-surface-variant">
              {focusCount > 0 ? `${focusCount} ${focusCount === 1 ? 'question' : 'questions'}` : `No ${focusSkill} questions yet`}
            </p>
          </div>
          {focusCount > 0 && (
            <button
              type="button"
              onClick={() => startSkillSession(focusSkill)}
              className="tactile-button flex min-h-14 w-full items-center justify-center gap-2 bg-primary text-body-ui text-on-primary"
            >
              <Play className="size-5" aria-hidden /> Start
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              clearSkillFromUrl()
              setFocusSkill(null)
              setError(null)
            }}
            className="min-h-11 w-full text-sm font-semibold text-on-surface-variant"
          >
            Daily mix instead
          </button>
        </section>
      )}

      {showHub && !focusSkill && (pool.length > 0 || mistakes.length > 0) && (
        <section className="tactile-card space-y-4 p-5" aria-label="Today's review">
          <div>
            <p className="text-headline-lg tabular-nums">
              {dueCount > 0 ? `${dueCount} due` : pool.length === 0 && mistakesToday.length > 0 ? `${mistakesToday.length} to fix` : 'All caught up'}
              <span className="text-body-ui font-normal text-on-surface-variant"> · ~{minutes} min</span>
            </p>
            <p className="mt-1 text-sm text-on-surface-variant">
              {pool.length > 0 ? `${pool.length} words` : mistakesToday.length > 0 ? 'Your mistakes' : 'Mistakes back tomorrow'}
              {pool.length > 0 && mistakesToday.length > 0 && <> · <span className="font-semibold text-secondary">{mistakesToday.length} {mistakesToday.length === 1 ? 'mistake' : 'mistakes'} to fix</span></>}
            </p>
          </div>
          {pool.length > 0 || mistakesToday.length > 0 ? (
            <button
              type="button"
              onClick={() => startSession('daily')}
              className="tactile-button flex min-h-14 w-full items-center justify-center gap-2 bg-primary text-body-ui text-on-primary"
            >
              <Play className="size-5" aria-hidden /> Start
            </button>
          ) : null}
        </section>
      )}

      {(exerciseDone || flashDone) && (
        <Scorecard
          eyebrow={hubMode === 'flashcards' ? 'Flashcards' : sessionSkill ? `Review · ${sessionSkill}` : 'Review'}
          title="Done"
          right={right}
          total={results.length}
          caption="right"
          milestone={milestone}
          skills={skills.length > 1 ? skills : []}
          stats={[
            { value: String(stronger), label: 'Words stronger' },
            { value: String(backTomorrow), label: 'Back tomorrow' },
            ...(fixed > 0 ? [{ value: String(fixed), label: fixed === 1 ? 'Mistake fixed' : 'Mistakes fixed' }] : []),
          ]}
        >
          <button
            type="button"
            onClick={() =>
              hubMode === 'flashcards' ? startFlashcards() : sessionSkill ? startSkillSession(sessionSkill, true) : startSession('continue')
            }
            className="tactile-button flex min-h-14 w-full items-center justify-center bg-primary text-body-ui text-on-primary"
          >
            {hubMode === 'flashcards' ? '20 more' : `${SESSION_SIZE} more`}
          </button>
          <button type="button" onClick={backToHub} className="tactile-button min-h-12 w-full bg-surface-container-low text-on-surface">
            Done
          </button>
        </Scorecard>
      )}

      {session && task && (
        <section className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="font-semibold tabular-nums">{index + 1} / {session.tasks.length}</span>
              {task.kind === 'mistake' && <span className="rounded-full bg-secondary-fixed px-2.5 py-0.5 text-xs font-bold text-on-secondary-fixed-variant">Your mistake</span>}
              {task.kind === 'weak' && <span className="rounded-full bg-warning/15 px-2.5 py-0.5 text-xs font-bold text-[#9A5A00]">Weak word</span>}
            </div>
            <span className="block h-1.5 overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
              <span className="block h-full rounded-full bg-primary transition-[width]" style={{ width: `${(index / sessionTotal) * 100}%` }} />
            </span>
          </div>
          <ExerciseCard
            key={task.id}
            exercise={task.exercise}
            index={index}
            total={session.tasks.length}
            answer={answers[task.id]}
            onAnswer={(value) => {
              if (answers[task.id] || pending !== null) return
              onCardAnswer(value)
            }}
            onMistake={() => {
              // Scored in onCardAnswer
            }}
          />
          {pending !== null && (
            <button
              type="button"
              onClick={() => goToNextExercise(task, pending.quality)}
              className="tactile-button flex min-h-14 w-full items-center justify-center gap-2 bg-primary text-body-ui text-on-primary"
            >
              {index + 1 < session.tasks.length ? 'Next' : 'See score'}
              <ChevronRight className="size-5" aria-hidden />
            </button>
          )}
        </section>
      )}

      {flashDeck && flashCard && (
        <VocabFlashcard
          key={flashCard.vocab_id + index}
          card={flashCard}
          index={index}
          total={flashDeck.cards.length}
          onRate={(rating) => onFlashRate(rating)}
          disabled={loading}
        />
      )}

      {showHub && pool.length > 0 && (
        <section className="tactile-card space-y-4 p-5" aria-label="Flashcards">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-headline-md">Flashcards</h2>
              <p className="mt-0.5 text-sm text-on-surface-variant">Easy words come back less often.</p>
            </div>
            <Layers className="size-6 text-on-surface-variant" aria-hidden />
          </div>
          <div className="flex flex-wrap gap-2">
            {FLASHCARD_FILTERS.map((filter) => {
              const count = countPoolByFilter(pool, filter.id)
              const active = posFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setPosFilter(filter.id)}
                  aria-pressed={active}
                  className={`min-h-9 rounded-full px-3 text-sm font-semibold ${
                    active ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  {filter.label} {count}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={startFlashcards}
            className="tactile-button flex min-h-12 w-full items-center justify-center gap-2 bg-surface-container-low text-body-ui text-on-surface"
          >
            <Layers className="size-5" aria-hidden /> 20 flashcards
          </button>
        </section>
      )}

      {error && <p role="alert" className="rounded-lg bg-error-container p-3 text-sm text-on-error-container">{error}</p>}

      {inActiveSession && (
        <button
          type="button"
          onClick={() => setLeaveOpen(true)}
          className="mx-auto flex min-h-11 items-center gap-2 px-4 text-sm font-semibold text-on-surface-variant"
        >
          <LogOut className="size-4" aria-hidden />
          Stop for now
        </button>
      )}

      <LeaveSheet open={leaveOpen} onStay={() => setLeaveOpen(false)} onLeave={leaveSession} />
    </div>
  )
}
