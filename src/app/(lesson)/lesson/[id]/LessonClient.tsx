'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { BookOpen, ChevronRight, MessagesSquare, Volume2, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { conjugationPhrase } from '@/lib/tenses/format'
import type { ExerciseAnswer, GrammarRule, LessonContent, VerbConjugation, VocabularyWord, WordToken } from '@/lib/course'
import { ExerciseCard } from '@/components/lesson/ExerciseCard'
import { buildRemediationExercises } from '@/lib/exercises/remediation'
import { isExerciseAnswered, isExerciseCorrect } from '@/lib/exercises/grading'
import { RichText } from '@/components/RichText'
import { SpeakButton, speakFrenchLines } from '@/components/SpeakButton'
import { LifeDocuments } from '@/components/visual/LifeDocuments'
import { getLessonDocuments } from '@/lib/visual/module1-documents'
import { joinFrenchTokens, isPunctuationToken, tokenizeFrench } from '@/lib/clickable-text'
import { CONJUGATION_TENSES, conjugationsForWord, isConjugableVerb } from '@/lib/french-conjugations'
import { calculateLessonScore, didPassProve, PROVE_PASS_SCORE } from '@/lib/lesson-score'
import { addLocalDailyWords, markLocalChapterCompleted, setLessonInProgress, shouldCountDailyArticle } from '@/lib/local-progress'
import { bumpLocalMistakeCount, enqueueLocalVocabulary } from '@/lib/local-vocab-vault'
import { BUNDLED_VOCABULARY } from '@/lib/bundled-vocabulary'
import { PATHWAY_BY_CHAPTER_ID } from '@/lib/pathway/catalog'
import { UNIT_LESSONS } from '@/lib/pathway/units'
import { HAND_WRITTEN_UNIT_IDS, REWRITTEN_MODULE_ORDERS } from '@/lib/units/index.generated'
import { lemmaIdsFromLesson } from '@/lib/review/lemmas-from-lesson'
import { isReviewablePartOfSpeech } from '@/lib/exercises/validate'
import type { LessonExercise } from '@/lib/exercises/types'

const DRAFT_KEY = (id: string) => `french-course:lesson-draft:${id}`

function lemmaIdFromExercise(exercise: LessonExercise): string | null {
  const candidates: string[] = []
  if ('answers' in exercise && Array.isArray(exercise.answers)) {
    candidates.push(...exercise.answers)
  }
  if ('verb' in exercise && typeof exercise.verb === 'string') {
    candidates.push(exercise.verb)
  }
  for (const candidate of candidates) {
    const normalized = candidate.toLowerCase().trim()
    const match = BUNDLED_VOCABULARY.find((word) => word.word.toLowerCase() === normalized)
    if (match && isReviewablePartOfSpeech(match.part_of_speech)) return match.id
  }
  return null
}

function siblingRemediationLinks(chapterId: string): Array<{ id: string; label: string }> {
  // One lesson per unit now: no separate practice pages to send the learner to.
  void chapterId
  return []
}

type Stage = 'brief' | 'reading' | 'conversation' | 'exercise'

const STAGE_LABEL: Record<Stage, string> = { brief: 'Learn', reading: 'Read', conversation: 'Conversation', exercise: 'Practice' }

const STAGES: Stage[] = ['brief', 'reading', 'conversation', 'exercise']

function isStage(value: string | null | undefined): value is Stage {
  return Boolean(value && (STAGES as string[]).includes(value))
}

const REGISTER_LABEL: Record<string, string> = {
  Courant: 'Everyday',
  Soutenu: 'Formal',
  Familier: 'Casual',
  Argot: 'Slang',
}

function registerDisplay(register: string) {
  return REGISTER_LABEL[register] ?? register
}

export default function LessonClient({
  chapterId,
  title,
  content,
  vocabulary,
  conjugations,
}: {
  chapterId: string
  title: string
  content: LessonContent
  vocabulary: VocabularyWord[]
  conjugations: VerbConjugation[]
  rules: GrammarRule[]
}) {
  const [stage, setStage] = useState<Stage>('brief')
  const xRayEnabled = false
  const [activeWordId, setActiveWordId] = useState<string | null>(null)
  const popupRef = useRef<HTMLDivElement | null>(null)
  const dictAnchorRef = useRef<HTMLButtonElement | null>(null)
  const [conjugationWord, setConjugationWord] = useState<VocabularyWord | null>(null)
  const [conjugationTense, setConjugationTense] = useState<string>('Présent')
  const [answers, setAnswers] = useState<Record<string, ExerciseAnswer>>({})
  const [exerciseIndex, setExerciseIndex] = useState(0)
  const exerciseSectionRef = useRef<HTMLElement>(null)
  const [remediationCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const nextLessonCandidate = UNIT_LESSONS[UNIT_LESSONS.findIndex((unit) => unit.id === chapterId) + 1]
  const nextLessonId =
    nextLessonCandidate && (HAND_WRITTEN_UNIT_IDS.includes(nextLessonCandidate.id) || REWRITTEN_MODULE_ORDERS.has(nextLessonCandidate.moduleOrder))
      ? nextLessonCandidate.id
      : undefined
  const [summary, setSummary] = useState<{ correct: number; total: number; words: number } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [gate, setGate] = useState<'loading' | 'ready'>('loading')
  const hasConversation = Boolean(content.conversation?.lines.length)
  const stageSteps = STAGES.filter((item) => item !== 'conversation' || hasConversation)
  const stageIndex = Math.max(0, stageSteps.indexOf(stage))
  const lifeDocuments = useMemo(() => getLessonDocuments(chapterId), [chapterId])

  useEffect(() => {
    if (!activeWordId) return
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null
      if (!target) return
      if (popupRef.current?.contains(target)) return
      if (target instanceof Element && target.closest('[data-dict-word]')) return
      setActiveWordId(null)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveWordId(null)
        setConjugationWord(null)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [activeWordId])


  // Restore draft answers / stage (URL wins over draft when present)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const fromUrl = params.get('stage')
      if (isStage(fromUrl)) {
        if (fromUrl === 'conversation' && !hasConversation) setStage('exercise')
        else setStage(fromUrl)
      }
      const raw = localStorage.getItem(DRAFT_KEY(chapterId)) ?? sessionStorage.getItem(DRAFT_KEY(chapterId))
      if (raw) {
        const parsed = JSON.parse(raw) as { stage?: Stage; answers?: Record<string, ExerciseAnswer>; exerciseIndex?: number }
        if (!isStage(fromUrl) && parsed.stage) setStage(parsed.stage)
        if (parsed.answers) setAnswers(parsed.answers)
        if (typeof parsed.exerciseIndex === 'number' && parsed.exerciseIndex >= 0) setExerciseIndex(parsed.exerciseIndex)
      }
    } catch {
      // ignore corrupt draft
    }
    setGate('ready')
  }, [chapterId, hasConversation])

  const goToStage = (next: Stage, historyMode: 'push' | 'replace' = 'push') => {
    let target = next
    if (target === 'conversation' && !hasConversation) target = 'exercise'
    setStage(target)
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('stage', target)
      if (historyMode === 'replace') window.history.replaceState({ stage: target }, '', url.toString())
      else window.history.pushState({ stage: target }, '', url.toString())
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    const onPop = (event: PopStateEvent) => {
      const fromState = typeof event.state?.stage === 'string' ? event.state.stage : null
      const fromUrl = new URLSearchParams(window.location.search).get('stage')
      const next = isStage(fromState) ? fromState : isStage(fromUrl) ? fromUrl : null
      if (next) {
        setStage(next === 'conversation' && !hasConversation ? 'exercise' : next)
        return
      }
    }
    window.addEventListener('popstate', onPop)
    // Seed history so the first Back stays inside the lesson stages when possible.
    try {
      const url = new URL(window.location.href)
      if (!url.searchParams.get('stage')) {
        url.searchParams.set('stage', 'brief')
        window.history.replaceState({ stage: 'brief' }, '', url.toString())
      }
    } catch {
      // ignore
    }
    return () => window.removeEventListener('popstate', onPop)
  }, [hasConversation])

  // Persist draft while working
  useEffect(() => {
    if (gate !== 'ready') return
    try {
      const payload = JSON.stringify({ stage, answers, exerciseIndex })
      localStorage.setItem(DRAFT_KEY(chapterId), payload)
      sessionStorage.setItem(DRAFT_KEY(chapterId), payload)
    } catch {
      // quota
    }
  }, [chapterId, stage, answers, exerciseIndex, gate])

  useEffect(() => {
    const dirty = Object.keys(answers).length > 0 && stage !== 'brief'
    if (!dirty) return
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [answers, stage])

  const dictVocabulary = useMemo(() => {
    const byId = new Map(BUNDLED_VOCABULARY.map((word) => [word.id, word]))
    for (const word of vocabulary) byId.set(word.id, word)
    return [...byId.values()]
  }, [vocabulary])
  const vocabularyById = useMemo(() => new Map(dictVocabulary.map((word) => [word.id, word])), [dictVocabulary])
  // Always enrich against the full client bank so id-collisions / thin props cannot drop surfaces.
  const readingParagraphs = useMemo(
    () =>
      content.reading?.map((paragraph, index) => ({
        ...paragraph,
        tokens: tokenizeFrench(joinFrenchTokens(paragraph.tokens), `read-${index}`, dictVocabulary),
      })) ?? [],
    [content.reading, dictVocabulary],
  )
  const conversationLines = useMemo(
    () =>
      content.conversation?.lines.map((line, index) => ({
        ...line,
        tokens: tokenizeFrench(
          line.text?.trim() ? line.text : joinFrenchTokens(line.tokens ?? []),
          `conv-${index}`,
          dictVocabulary,
        ),
      })) ?? [],
    [content.conversation, dictVocabulary],
  )
  const isProve = PATHWAY_BY_CHAPTER_ID.get(chapterId)?.sub.role === 'D'
  const baseExercises = useMemo(() => content.exercises ?? [], [content.exercises])
  const remediationExercises = useMemo(() => {
    if (isProve) return [] // Prove score must not include rem drills
    const remediation = buildRemediationExercises(remediationCategories)
    const existingIds = new Set(baseExercises.map((exercise) => exercise.id))
    return remediation.filter((exercise) => !existingIds.has(exercise.id))
  }, [baseExercises, remediationCategories, isProve])
  // At the end, wrong answers come back once (a second try) before the lesson can finish.
  const [replayRound, setReplayRound] = useState<LessonExercise[]>([])
  const exercises = useMemo(() => [...baseExercises, ...remediationExercises, ...replayRound], [baseExercises, remediationExercises, replayRound])
  const currentExercise = exercises[exerciseIndex]
  const currentExerciseAnswered = currentExercise
    ? isExerciseAnswered(currentExercise, answers[currentExercise.id])
    : false
  const inReplay = replayRound.length > 0 && exerciseIndex >= exercises.length - replayRound.length
  const replayable = replayRound.length
    ? []
    : [...baseExercises, ...remediationExercises].filter((exercise) => isExerciseAnswered(exercise, answers[exercise.id]) && !isExerciseCorrect(exercise, answers[exercise.id]))
  const startReplay = () => {
    setReplayRound(replayable.map((exercise) => ({ ...exercise, id: `${exercise.id}~again` })))
    setExerciseIndex(exercises.length)
  }
  const answeredExerciseCount = exercises.filter((exercise) => isExerciseAnswered(exercise, answers[exercise.id])).length
  const correctCount = exercises.filter((exercise) => isExerciseCorrect(exercise, answers[exercise.id])).length
  const isLastExercise = exerciseIndex >= exercises.length - 1
  const firstUnanswered = Math.max(0, exercises.findIndex((exercise) => !isExerciseAnswered(exercise, answers[exercise.id])))
  const scoringExercises = baseExercises
  const answeredAll =
    scoringExercises.length > 0 &&
    scoringExercises.every((exercise) => isExerciseAnswered(exercise, answers[exercise.id])) &&
    remediationExercises.every((exercise) => isExerciseAnswered(exercise, answers[exercise.id])) &&
    replayRound.every((exercise) => isExerciseAnswered(exercise, answers[exercise.id]))
  const liveScore = useMemo(() => calculateLessonScore(answers, scoringExercises), [answers, scoringExercises])
  const provePassed = !isProve || (answeredAll && didPassProve(liveScore))
  const progress =
    stage === 'brief' ? 15
    : stage === 'reading' ? 30
    : stage === 'conversation' ? 45
    : answeredAll ? 100
    : 50 + Math.round((Object.keys(answers).length / Math.max(1, content.exercises?.length ?? 1)) * 45)
  const remediateLinks = useMemo(() => siblingRemediationLinks(chapterId), [chapterId])

  useEffect(() => {
    if (gate !== 'ready') return
    setLessonInProgress(chapterId, Math.min(99, Math.max(1, progress)))
  }, [chapterId, progress, gate])

  useEffect(() => {
    if (exercises.length === 0) {
      if (exerciseIndex !== 0) setExerciseIndex(0)
      return
    }
    if (exerciseIndex >= exercises.length) setExerciseIndex(exercises.length - 1)
  }, [exerciseIndex, exercises.length])

  // Every new step (stage or question) starts at the top of the screen.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [exerciseIndex, stage])

  const syntaxClass = (token: WordToken) => {
    if (!xRayEnabled) return ''
    if (token.syntax === 'noun') return 'rounded-sm bg-syntax-noun/15 text-syntax-noun'
    if (token.syntax === 'verb') return 'rounded-sm bg-syntax-verb/15 text-syntax-verb'
    if (token.syntax === 'adj') return 'rounded-sm bg-syntax-adj/15 text-syntax-adj'
    return ''
  }

  const recordMistake = async (_category: string, _context: string, vocabId?: string | null) => {
    if (vocabId) bumpLocalMistakeCount(vocabId)
  }

  const needsSpaceBefore = (tokens: WordToken[], index: number) => {
    if (index === 0) return false
    const current = tokens[index].text
    const previous = tokens[index - 1].text
    // French guillemets take a space on the outside/inside: « bonjour »
    if (current === '«' || current === '»') return true
    // French puts a thin space before ! ? : ; (Bonjour !). Other punctuation clings to the word.
    if (/^[!?:;]/.test(current)) return 'thin'
    if (isPunctuationToken(current)) return false
    // After opening guillemet: space before the quoted word.
    if (previous === '«') return true
    // After any other punctuation: space before the next word.
    if (isPunctuationToken(previous)) return true
    // Between two words.
    return true
  }

  const renderTokens = (tokens: WordToken[]) => (
    <p className="text-body-reading leading-relaxed select-none [-webkit-user-select:none] [-webkit-touch-callout:none]">
      {tokens.map((token, index) => {
        const isWord = /[A-Za-zÀ-ÿŒœÆæ]/.test(token.text) && !isPunctuationToken(token.text)
        const word =
          (token.lemmaId ? vocabularyById.get(token.lemmaId) : undefined) ??
          (isWord
            ? ({
                id: `missing:${token.text.normalize('NFC').toLowerCase()}`,
                word: token.text,
                base_translation: 'Not in the dictionary yet — tap reported for fix.',
                meanings: ['Not in the dictionary yet'],
                part_of_speech: 'unknown',
                gender: null,
                register: 'Courant',
                ipa_pronunciation: null,
                is_idiom: false,
                is_slang: false,
                idiom_explanation: null,
              } satisfies VocabularyWord)
            : undefined)
        const active = token.id === activeWordId
        const spaceBefore = needsSpaceBefore(tokens, index)
        // Keep « dit : » / « Bonjour ! » together: a ! ? : ; never starts a new line on its own.
        const glued = (i: number) => i > 0 && needsSpaceBefore(tokens, i) === 'thin' && !isPunctuationToken(tokens[i - 1].text)
        if (glued(index)) return null
        const nextGlued = index + 1 < tokens.length && glued(index + 1)
        const meanings = word?.meanings?.length
          ? word.meanings
          : word?.base_translation
            ? word.base_translation.split(';').map((part) => part.trim()).filter(Boolean)
            : []
        const showConjugate = word && word.part_of_speech !== 'unknown' ? isConjugableVerb(word) : false
        const known = Boolean(token.lemmaId && vocabularyById.get(token.lemmaId))
        const clickableClass = showConjugate
          ? 'inline cursor-pointer rounded -mx-0.5 px-0.5 text-left hover:bg-primary-fixed/50'
          : known
            ? 'inline cursor-pointer rounded -mx-0.5 px-0.5 text-left hover:bg-primary-fixed/50'
            : 'inline cursor-pointer rounded -mx-0.5 px-0.5 text-left underline decoration-dotted decoration-on-surface-variant/40 hover:bg-surface-container-high'
        return (
          <span key={token.id} className="relative inline">
            {spaceBefore === 'thin' ? '\u202F' : spaceBefore ? ' ' : null}
            <span className={nextGlued ? 'whitespace-nowrap' : undefined}>
            {word ? (
              <button
                type="button"
                data-dict-word
                ref={active ? dictAnchorRef : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  dictAnchorRef.current = event.currentTarget
                  setActiveWordId(active ? null : token.id)
                }}
                onContextMenu={(event) => event.preventDefault()}
                className={`transition-colors select-none [-webkit-user-select:none] ${clickableClass} ${syntaxClass(token)} ${active ? 'bg-primary-fixed' : ''}`}
              >
                {token.text}
              </button>
            ) : (
              <span className={syntaxClass(token)}>{token.text}</span>
            )}
            {active && word && typeof document !== 'undefined' && createPortal(
              <div
                ref={popupRef}
                role="dialog"
                aria-label={`${word.word} definition`}
                onPointerDown={(event) => event.stopPropagation()}
                className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-[680px] rounded-t-[28px] bg-white px-5 pb-[calc(24px+env(safe-area-inset-bottom,0px))] pt-5 text-left shadow-[0_-10px_40px_rgba(17,17,20,0.16)]"
              >
                <span aria-hidden="true" className="mx-auto -mt-2 mb-3 block h-1.5 w-9 rounded-full bg-surface-container-highest" />
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xl font-bold">{word.word}</p>
                    {word.part_of_speech && word.part_of_speech !== 'unknown' && (
                      <p className="mt-0.5 text-xs text-on-surface-variant">
                        {word.part_of_speech}
                        {showConjugate ? ' · conjugable' : ''}
                      </p>
                    )}
                    {word.ipa_pronunciation && <p className="mt-1 text-xs text-ink-medium">/{word.ipa_pronunciation}/</p>}
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {word.part_of_speech !== 'unknown' && (
                      <span
                        title={`Register: ${word.register} — how formal the word sounds`}
                        className="rounded-full bg-primary-fixed px-2.5 py-1 text-xs font-semibold text-on-primary-fixed"
                      >
                        {registerDisplay(word.register)}
                      </span>
                    )}
                    <SpeakButton text={word.word} />
                    <button type="button" onClick={() => setActiveWordId(null)} aria-label="Close" className="flex size-11 items-center justify-center rounded-full bg-surface-container-low">
                      <X className="size-5" />
                    </button>
                  </div>
                </div>
                {meanings.length > 1 ? (
                  <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-on-surface-variant">
                    {meanings.map((meaning) => (
                      <li key={meaning}>{meaning}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-on-surface-variant">{meanings[0] ?? word.base_translation}</p>
                )}
                {word.example && word.part_of_speech !== 'unknown' && (
                  <div className="mt-3 rounded-lg bg-surface-container-low p-3 text-sm">
                    <p className="font-medium">{word.example.french}</p>
                    <p className="mt-1 text-on-surface-variant">{word.example.english}</p>
                  </div>
                )}
                {word.idiom_explanation && <p className="mt-2 text-xs italic text-on-surface-variant">{word.idiom_explanation}</p>}
                {showConjugate && (
                  <button
                    type="button"
                    onClick={() => {
                      setConjugationTense('Présent')
                      setConjugationWord(word)
                      setActiveWordId(null)
                    }}
                    className="tactile-button mt-4 min-h-12 w-full bg-primary text-body-ui text-on-primary"
                  >
                    Conjugate
                  </button>
                )}
              </div>,
              document.body,
            )}
            {nextGlued ? <span className={syntaxClass(tokens[index + 1])}>{`\u202F${tokens[index + 1].text}`}</span> : null}
            </span>
          </span>
        )
      })}
    </p>
  )

  const enqueueLessonVocabulary = () => {
    const lemmaIds = lemmaIdsFromLesson(content)
    if (!lemmaIds.length) return
    enqueueLocalVocabulary(lemmaIds)
  }

  const wordsReadInLesson = useMemo(() => {
    if (content.wordCount && content.wordCount > 0) return content.wordCount
    const readingWords = readingParagraphs.reduce(
      (sum, paragraph) => sum + paragraph.tokens.filter((token) => !isPunctuationToken(token.text)).length,
      0,
    )
    const dialogueWords = conversationLines.reduce(
      (sum, line) => sum + line.tokens.filter((token) => !isPunctuationToken(token.text)).length,
      0,
    )
    return readingWords + dialogueWords
  }, [content.wordCount, readingParagraphs, conversationLines])

  const recordDailyReading = (words: number) => {
    if (words <= 0) return
    shouldCountDailyArticle(chapterId)
    addLocalDailyWords(words)
  }

  const completeLesson = async () => {
    if (loading) return
    if (!answeredAll) return
    if (isProve && !didPassProve(liveScore)) {
      setError(
        `You need ${PROVE_PASS_SCORE}%+ to pass. You scored ${liveScore}%. Open the practice and review chapters below, then try this check again.`,
      )
      return
    }
    setLoading(true)
    setError(null)
    try {
      const wordsRead = wordsReadInLesson
      for (const exercise of scoringExercises) {
        if (!isExerciseCorrect(exercise, answers[exercise.id])) {
          void recordMistake(exercise.category, `Lesson exercise: ${exercise.prompt}`, lemmaIdFromExercise(exercise))
        }
      }
      enqueueLessonVocabulary()
      recordDailyReading(wordsRead)
      markLocalChapterCompleted(chapterId)
      try {
        sessionStorage.removeItem(DRAFT_KEY(chapterId))
        localStorage.removeItem(DRAFT_KEY(chapterId))
      } catch {
        // ignore
      }
      setSummary({ correct: scoringExercises.filter((exercise) => isExerciseCorrect(exercise, answers[exercise.id])).length, total: scoringExercises.length, words: lemmaIdsFromLesson(content).length })
      window.scrollTo({ top: 0 })
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'We could not save this lesson. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (gate !== 'ready') {
    return (
      <main className="mx-auto flex min-h-screen max-w-[680px] items-center justify-center p-6">
        <p className="text-on-surface-variant">Loading lesson…</p>
      </main>
    )
  }

  if (summary) {
    const percent = summary.total ? Math.round((summary.correct / summary.total) * 100) : 100
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-[680px] flex-col justify-center gap-6 px-5 pb-[calc(24px+env(safe-area-inset-bottom,0px))] pt-[calc(24px+env(safe-area-inset-top,0px))]">
        <div className="text-center">
          <p className="text-5xl" aria-hidden="true">{percent >= 80 ? '🎉' : percent >= 50 ? '👍' : '💪'}</p>
          <h1 className="mt-4 text-headline-lg">Lesson done</h1>
          <p className="mt-1 text-body-ui text-on-surface-variant">{title}</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[20px] bg-surface-container-low p-5 text-center">
            <p className="text-3xl font-bold">{summary.correct}/{summary.total}</p>
            <p className="text-sm text-on-surface-variant">right on the first try</p>
          </div>
          <div className="rounded-[20px] bg-surface-container-low p-5 text-center">
            <p className="text-3xl font-bold">{summary.words}</p>
            <p className="text-sm text-on-surface-variant">words added to Review</p>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {nextLessonId && (
            <Link href={`/lesson/${nextLessonId}/`} className="tactile-button flex min-h-14 items-center justify-center gap-2 bg-primary text-body-ui text-on-primary">
              Next lesson <ChevronRight className="size-5" />
            </Link>
          )}
          <Link href="/review/" className="tactile-button flex min-h-14 items-center justify-center bg-surface-container-low text-body-ui text-on-surface">Review my words</Link>
          <Link href="/" className="flex min-h-11 items-center justify-center text-sm font-semibold text-primary">Back to Home</Link>
        </div>
      </main>
    )
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[680px] flex-col">
      <header className="sticky top-0 z-40 flex items-center gap-3 bg-white/90 px-5 pb-3 pt-[calc(12px+env(safe-area-inset-top,0px))] backdrop-blur-xl">
        <Link
          href="/"
          aria-label="Leave lesson"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-container-low text-on-surface"
          onClick={(event) => {
            if (Object.keys(answers).length === 0) return
            if (!window.confirm('Leave this lesson? Your answers are saved on this device until you finish or clear them.')) {
              event.preventDefault()
            }
          }}
        >
          <X className="size-5" />
        </Link>
        <div className="grid flex-1 gap-1" style={{ gridTemplateColumns: `repeat(${stageSteps.length}, minmax(0, 1fr))` }} role="img" aria-label={`Step ${stageIndex + 1} of ${stageSteps.length}: ${STAGE_LABEL[stage]}`}>
          {stageSteps.map((step, index) => (
            <span key={step} className={`h-1 rounded-full ${index <= stageIndex ? 'bg-primary' : 'bg-surface-container-high'}`} />
          ))}
        </div>
      </header>

      <main className="flex-1 px-5 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-4">
        <p className="text-sm text-on-surface-variant">{isProve ? 'Check · no hints' : STAGE_LABEL[stage]}</p>
        <h1 className="text-headline-lg">{title}</h1>

        {stage === 'brief' && content.brief && (
          <section className="mt-8 flex flex-col gap-5">
            <div className="tactile-card p-6">
              <div className="flex items-center gap-2 text-primary"><BookOpen className="size-5" /><p className="text-label-caps">Before you start</p></div>
              <h2 className="mt-3 text-headline-md">{content.brief.title}</h2>
              <RichText text={content.brief.body} className="mt-4 text-sm text-on-surface-variant" />
            </div>
            {Boolean(content.brief.ruleSlugs?.length) && (
              <div>
                <p className="text-label-caps text-on-surface-variant">Related rules</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {content.brief.ruleSlugs.map((slug) => (
                    <Link key={slug} href={`/rules/${slug}/`} className="rounded-full border-2 border-primary-fixed-dim bg-primary-fixed/30 px-3 py-2 text-sm font-bold text-primary">
                      {slug}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <div className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[680px] gap-3 bg-white/95 px-5 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-xl">
              <button type="button" onClick={() => goToStage('reading')} className="tactile-button flex min-h-14 flex-1 items-center justify-center gap-2 bg-primary text-body-ui text-on-primary">
                Start reading <ChevronRight className="size-5" />
              </button>
            </div>
          </section>
        )}

        {stage === 'reading' && (
          <section className="mt-8">
            <LifeDocuments
              documents={lifeDocuments}
              renderFrench={(text, prefix) => renderTokens(tokenizeFrench(text, prefix, dictVocabulary))}
            />
            <div className="relative rounded-xl bg-reading-bg p-6">

              <p className="mb-4 text-sm text-on-surface-variant">Tap any word to see its meaning.</p>
              <div className="mt-2 space-y-6">
                {(() => {
                  const blocks: ReactNode[] = []
                  let listBuffer: { tokens: WordToken[]; key: number }[] = []
                  const flushList = () => {
                    if (!listBuffer.length) return
                    blocks.push(
                      <ul key={`list-${listBuffer[0].key}`} className="list-disc space-y-2 pl-6">
                        {listBuffer.map((item) => (
                          <li key={item.key} className="marker:text-primary">{renderTokens(item.tokens)}</li>
                        ))}
                      </ul>,
                    )
                    listBuffer = []
                  }
                  // A conversation inside the story: the "X says:" line and each "— …" line sit close together.
                  let talk: { tokens: WordToken[]; key: number; speech: boolean }[] = []
                  const flushTalk = () => {
                    if (!talk.length) return
                    blocks.push(
                      <div key={`talk-${talk[0].key}`} className="space-y-1.5">
                        {talk.map((line) => (
                          <p key={line.key} className={line.speech ? 'pl-4 -indent-4' : ''}>{renderTokens(line.tokens)}</p>
                        ))}
                      </div>,
                    )
                    talk = []
                  }
                  readingParagraphs.forEach((paragraph, index) => {
                    if (paragraph.listItem) {
                      flushTalk()
                      listBuffer.push({ tokens: paragraph.tokens, key: index })
                      return
                    }
                    flushList()
                    const next = readingParagraphs[index + 1]
                    if (paragraph.speech || (paragraph.leadsSpeech && next?.speech)) {
                      talk.push({ tokens: paragraph.tokens, key: index, speech: Boolean(paragraph.speech) })
                      return
                    }
                    flushTalk()
                    blocks.push(<div key={index}>{renderTokens(paragraph.tokens)}</div>)
                  })
                  flushTalk()
                  flushList()
                  return blocks
                })()}
              </div>
              {xRayEnabled && (
                <div className="mt-8 flex flex-wrap gap-4 border-t pt-4 text-syntax-label text-on-surface-variant">
                  <span><i className="mr-1 inline-block size-3 rounded-full bg-syntax-noun" />Noun / pronoun</span>
                  <span><i className="mr-1 inline-block size-3 rounded-full bg-syntax-verb" />Verb</span>
                  <span><i className="mr-1 inline-block size-3 rounded-full bg-syntax-adj" />Adj / other</span>
                </div>
              )}
            </div>
            <div className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[680px] gap-3 bg-white/95 px-5 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-xl">
              <button type="button" onClick={() => goToStage('brief')} className="tactile-button flex-1 rounded-xl bg-surface-container-low py-4 font-bold text-on-surface">
                Back
              </button>
              <button
                type="button"
                onClick={() => goToStage(hasConversation ? 'conversation' : 'exercise')}
                className="tactile-button flex-[2] flex items-center justify-center gap-2 rounded-xl bg-primary py-4 font-bold text-on-primary"
              >
                {hasConversation ? 'Open conversation' : 'Practice'} <ChevronRight className="size-5" />
              </button>
            </div>
          </section>
        )}

        {stage === 'conversation' && content.conversation && (
          <section className="mt-8 space-y-5">
            <div className="tactile-card p-5">
              <div className="flex items-center gap-2 text-primary"><MessagesSquare className="size-5" /><p className="text-label-caps">Conversation</p></div>
              <h2 className="mt-3 text-headline-md">{content.conversation.title}</h2>
              <p className="mt-2 text-sm text-on-surface-variant">{content.conversation.setting}</p>
              <button
                type="button"
                onClick={() => speakFrenchLines(conversationLines.map((line) => line.text))}
                className="tactile-button mt-4 flex min-h-11 items-center gap-2 bg-white px-4 text-sm text-primary"
              >
                <Volume2 className="size-4" /> Listen to the whole conversation
              </button>
            </div>
            <div className="space-y-3">
              {conversationLines.map((line, index) => (
                <article key={`${line.speaker}-${index}`} className={`rounded-xl p-4 pr-2 ${index % 2 === 0 ? 'mr-8 bg-surface-container-low' : 'ml-8 bg-primary-fixed/60'}`}>
                  <div className="flex items-start gap-1">
                    <div className="min-w-0 flex-1">
                      <p className="text-label-caps text-primary">{line.speaker}</p>
                      <div className="mt-2">{renderTokens(line.tokens)}</div>
                    </div>
                    <SpeakButton text={line.text} label="Listen" />
                  </div>
                </article>
              ))}
            </div>
            
            <div className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[680px] gap-3 bg-white/95 px-5 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-xl">
              <button type="button" onClick={() => goToStage('reading')} className="tactile-button flex-1 rounded-xl bg-surface-container-low py-4 font-bold text-on-surface">
                Back
              </button>
              <button
                type="button"
                onClick={() => goToStage('exercise')}
                className="tactile-button flex-[2] flex items-center justify-center gap-2 rounded-xl bg-primary py-4 font-bold text-on-primary"
              >
                Practice <ChevronRight className="size-5" />
              </button>
            </div>
          </section>
        )}

        {stage === 'exercise' && (
          <section ref={exerciseSectionRef} className="mt-8 space-y-5">
            {exercises.length > 0 && (
              <div>
                <div className="flex items-center justify-between text-sm text-on-surface-variant">
                  <span>{inReplay ? 'Fix your mistakes' : <>Question <span className="font-semibold text-on-surface">{exerciseIndex + 1}</span> of {exercises.length}</>}</span>
                  <span>{correctCount} correct</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
                  <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${Math.round((answeredExerciseCount / exercises.length) * 100)}%` }} />
                </div>
              </div>
            )}
            {isProve && answeredAll && (
              <div className={`space-y-2 rounded-lg p-3 text-sm ${provePassed ? 'bg-success/15 text-tertiary' : 'bg-error-container text-on-error-container'}`}>
                <p>Score {liveScore}% {provePassed ? '· pass' : `· need ${PROVE_PASS_SCORE}%+`}</p>
                {!provePassed && remediateLinks.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <p className="font-semibold">Practice first, then retry this check:</p>
                    {remediateLinks.map((link) => (
                      <Link key={link.id} href={`/lesson/${link.id}/`} className="underline font-bold text-primary">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
            {currentExercise && (
              <ExerciseCard
                key={currentExercise.id}
                exercise={currentExercise}
                index={exerciseIndex}
                total={exercises.length}
                answer={answers[currentExercise.id]}
                allowHints={!isProve}
                onAnswer={(value) => setAnswers((current) => ({ ...current, [currentExercise.id]: value }))}
                onMistake={() =>
                  void recordMistake(
                    currentExercise.category,
                    `Lesson exercise: ${currentExercise.prompt}`,
                    lemmaIdFromExercise(currentExercise),
                  )
                }
                onRetry={() =>
                  setAnswers((current) => {
                    const next = { ...current }
                    delete next[currentExercise.id]
                    return next
                  })
                }
              />
            )}
            {error && <p role="alert" className="rounded-lg bg-error-container p-3 text-sm text-on-error-container">{error}</p>}
            <div className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[680px] gap-3 bg-white/95 px-5 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-xl">
              {exerciseIndex > 0 && (
                <button
                  type="button"
                  onClick={() => setExerciseIndex(exerciseIndex - 1)}
                  className="tactile-button min-h-14 flex-1 bg-surface-container-low text-body-ui text-on-surface"
                >
                  Back
                </button>
              )}
              {isLastExercise && answeredAll && replayable.length > 0 ? (
                <button
                  type="button"
                  onClick={startReplay}
                  className="tactile-button min-h-14 flex-[2] bg-primary text-body-ui text-on-primary"
                >
                  Try your {replayable.length} mistake{replayable.length > 1 ? 's' : ''} again
                </button>
              ) : isLastExercise && answeredAll ? (
                <button
                  type="button"
                  disabled={loading || (isProve && !provePassed)}
                  onClick={completeLesson}
                  className="tactile-button min-h-14 flex-[2] bg-success text-body-ui text-white disabled:opacity-50"
                >
                  {loading ? 'Saving…' : isProve ? 'Pass check' : 'Finish lesson'}
                </button>
              ) : isLastExercise && currentExerciseAnswered ? (
                <button
                  type="button"
                  onClick={() => setExerciseIndex(firstUnanswered)}
                  className="tactile-button min-h-14 flex-[2] bg-primary text-body-ui text-on-primary"
                >
                  Answer the skipped ones
                </button>
              ) : currentExerciseAnswered ? (
                <button
                  type="button"
                  onClick={() => setExerciseIndex(exerciseIndex + 1)}
                  className="tactile-button min-h-14 flex-[2] bg-primary text-body-ui text-on-primary"
                >
                  Continue
                </button>
              ) : null}
            </div>
          </section>
        )}
      </main>

      {conjugationWord && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${conjugationWord.word} conjugations`}
          className="fixed inset-0 z-[60] flex items-end bg-black/30 p-4 sm:items-center sm:justify-center"
          onClick={() => setConjugationWord(null)}
        >
          <section
            className="flex max-h-[85vh] w-full max-w-md flex-col rounded-xl bg-surface-container-lowest p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-label-caps text-primary">Conjugation</p>
                <h2 className="text-headline-md">{conjugationWord.word}</h2>
                <p className="mt-1 text-on-surface-variant">{conjugationWord.base_translation}</p>
              </div>
              <button type="button" onClick={() => setConjugationWord(null)} aria-label="Close conjugations" className="rounded-lg p-1 hover:bg-surface-container-low"><X /></button>
            </div>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {CONJUGATION_TENSES.map((tense) => (
                <button
                  key={tense}
                  type="button"
                  onClick={() => setConjugationTense(tense)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${conjugationTense === tense ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant'}`}
                >
                  {tense}
                </button>
              ))}
            </div>
            <div className="mt-4 flex-1 divide-y divide-surface-variant overflow-y-auto">
              {conjugationsForWord(conjugationWord, conjugations)
                .filter((conjugation) => conjugation.tense === conjugationTense)
                .map((conjugation) => (
                  <div key={conjugation.id} className="py-2.5 text-body-ui">
                    <strong className="font-semibold">{conjugationPhrase(conjugation)}</strong>
                  </div>
                ))}
            </div>
            {conjugationTense === 'Passé composé' && (
              <p className="mt-3 text-xs text-on-surface-variant">(e) and (s): add -e for a woman and -s for several people, only with être.</p>
            )}
          </section>
        </div>
      )}
    </div>
  )
}
