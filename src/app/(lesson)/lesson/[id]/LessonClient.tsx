'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Check, ChevronRight, Flame, Plus, MessagesSquare, Mic, Pause, RotateCcw, Timer, Volume2, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { conjugationPhrase } from '@/lib/tenses/format'
import type { BriefWord, ExerciseAnswer, GrammarRule, LessonContent, VerbConjugation, VocabularyWord, WordToken } from '@/lib/course'
import { ExerciseCard } from '@/components/lesson/ExerciseCard'
import { BriefSteps } from '@/components/lesson/BriefSteps'
import { YourTurn, pickTurnLines } from '@/components/lesson/YourTurn'
import { LeaveSheet } from '@/components/review/LeaveSheet'
import { Scorecard, SkillBars } from '@/components/scorecard/Scorecard'
import { isExerciseAnswered, isExerciseCorrect } from '@/lib/exercises/grading'
import { SpeakButton, speakFrenchLines } from '@/components/SpeakButton'
import { LifeDocuments } from '@/components/visual/LifeDocuments'
import { getLessonDocuments } from '@/lib/visual/module1-documents'
import { joinFrenchTokens, isPunctuationToken, tokenizeFrench } from '@/lib/clickable-text'
import { CONJUGATION_TENSES, conjugationsForWord, isConjugableVerb } from '@/lib/french-conjugations'
import { addLocalDailyWords, claimStreakMilestone, markLocalChapterCompleted, readLocalStreak, setLessonInProgress, shouldCountDailyArticle } from '@/lib/local-progress'
import { bumpLocalMistakeCount, enqueueLocalVocabulary, getAllLocalVocabulary } from '@/lib/local-vocab-vault'
import { BUNDLED_VOCABULARY } from '@/lib/bundled-vocabulary'
import { UNIT_BY_ID, UNIT_LESSONS } from '@/lib/pathway/units'
import { HAND_WRITTEN_UNIT_IDS, REWRITTEN_MODULE_ORDERS } from '@/lib/units/index.generated'
import { lemmaIdsFromLesson } from '@/lib/review/lemmas-from-lesson'
import { addLessonMistakes } from '@/lib/review/mistakes'
import { isReviewablePartOfSpeech } from '@/lib/exercises/validate'
import type { LessonExercise } from '@/lib/exercises/types'
import { briefCards, briefStepsOf, quickCheck } from '@/lib/lesson-steps'
import { bySkillRecord, localDate, recordFirstTry, saveLessonScore, tallyBySkill, type SkillTally } from '@/lib/scorecard'
import { ruleTitle } from '@/lib/rules/rule-titles'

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

type Stage = 'brief' | 'reading' | 'conversation' | 'exercise'

const STAGE_LABEL: Record<Stage, string> = { brief: 'Learn', reading: 'Read', conversation: 'Conversation', exercise: 'Practice' }

const STAGES: Stage[] = ['brief', 'reading', 'conversation', 'exercise']

/** Practice is played in up to 3 rounds with a short result between them. */
function roundCountFor(total: number) {
  return total >= 15 ? 3 : total >= 8 ? 2 : 1
}

/** First index of each round (near-equal sizes: 28 → 10 + 9 + 9). */
function roundStartsFor(total: number): number[] {
  const count = roundCountFor(total)
  const starts: number[] = []
  for (let r = 0; r < count; r += 1) starts.push(Math.round((r * total) / count))
  return starts
}

type Draft = {
  stage?: Stage
  answers?: Record<string, ExerciseAnswer>
  exerciseIndex?: number
  briefStep?: number
  firstTry?: Record<string, boolean>
  activeSeconds?: number
  spoken?: [number, number]
}

type Summary = {
  right: number
  total: number
  skills: SkillTally[]
  words: number
  minutes: number
  streak: number
  /** 7 / 30 / 100 the first time the streak reaches it, else null. */
  milestone: number | null
  missed: LessonExercise[]
  spoken: [number, number] | null
}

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

function stableHash(text: string): number {
  let h = 2166136261
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return h >>> 0
}

/** A "Not yet" speaking line becomes a Review card: the cue, then pick the right reply. */
function sayItExercise(lines: { speaker: string; text: string }[], lineIndex: number): LessonExercise | null {
  const line = lines[lineIndex]
  const cue = lines[lineIndex - 1]
  if (!line || !cue) return null
  const others = [...new Set(lines.filter((other, i) => i !== lineIndex && other.text !== line.text && i > 0).map((other) => other.text))]
    .sort((a, b) => stableHash(line.text + a) - stableHash(line.text + b))
    .slice(0, 2)
  if (others.length < 2) return null
  const answer = stableHash(line.text) % 3
  const options = [...others]
  options.splice(answer, 0, line.text)
  return {
    id: `say-${lineIndex}`,
    type: 'dialogue',
    category: 'conversation',
    source: 'dialogue',
    context: `${cue.speaker}: « ${cue.text} »`,
    prompt: `What does ${line.speaker} say?`,
    explanation: `${line.speaker}: « ${line.text} »`,
    options,
    answer,
  }
}

const BAR = 'fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[680px] gap-3 bg-white/95 px-5 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-xl'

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
  const router = useRouter()
  const [stage, setStage] = useState<Stage>('brief')
  const [activeWordId, setActiveWordId] = useState<string | null>(null)
  const popupRef = useRef<HTMLDivElement | null>(null)
  const dictAnchorRef = useRef<HTMLButtonElement | null>(null)
  const [conjugationWord, setConjugationWord] = useState<VocabularyWord | null>(null)
  const [conjugationTense, setConjugationTense] = useState<string>('Présent')
  const [answers, setAnswers] = useState<Record<string, ExerciseAnswer>>({})
  /** Base question id → right on the first answer. Set once; "Try again" never changes it. */
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({})
  const [exerciseIndex, setExerciseIndex] = useState(0)
  const [briefStep, setBriefStep] = useState(0)
  const [roundBreak, setRoundBreak] = useState<number | null>(null)
  const [talkMode, setTalkMode] = useState<'read' | 'turn'>('read')
  const [shownEnglish, setShownEnglish] = useState<Set<number>>(() => new Set())
  const toggleEnglish = (index: number) =>
    setShownEnglish((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  const [spoken, setSpoken] = useState<[number, number] | null>(null)
  const [activeSeconds, setActiveSeconds] = useState(0)
  const [leaveOpen, setLeaveOpen] = useState(false)
  /** Word ids already in Review (read when a word popup opens). */
  const [inReview, setInReview] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(false)
  const unit = UNIT_BY_ID.get(chapterId)
  const nextLessonCandidate = UNIT_LESSONS[UNIT_LESSONS.findIndex((item) => item.id === chapterId) + 1]
  const nextLessonId =
    nextLessonCandidate && (HAND_WRITTEN_UNIT_IDS.includes(nextLessonCandidate.id) || REWRITTEN_MODULE_ORDERS.has(nextLessonCandidate.moduleOrder))
      ? nextLessonCandidate.id
      : undefined
  const [summary, setSummary] = useState<Summary | null>(null)
  /** After the score: play the missed questions once more (not scored). */
  const [retry, setRetry] = useState<{ items: LessonExercise[]; index: number } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [gate, setGate] = useState<'loading' | 'ready'>('loading')
  const hasConversation = Boolean(content.conversation?.lines.length)
  const stageSteps = STAGES.filter((item) => item !== 'conversation' || hasConversation)
  const stageIndex = Math.max(0, stageSteps.indexOf(stage))
  const lifeDocuments = useMemo(() => getLessonDocuments(chapterId), [chapterId])

  const briefStepsData = useMemo(() => briefStepsOf(content), [content])
  const cards = useMemo(() => briefCards(briefStepsData), [briefStepsData])
  const checkQuestions = useMemo(() => quickCheck(briefStepsData, chapterId), [briefStepsData, chapterId])
  const ruleChips = useMemo(() => (content.brief?.ruleSlugs ?? []).map((slug) => ({ slug, title: ruleTitle(slug) })), [content.brief?.ruleSlugs])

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

  useEffect(() => {
    if (activeWordId) setInReview(new Set(getAllLocalVocabulary().map((item) => item.vocab_id)))
  }, [activeWordId])

  const baseExercises = useMemo(() => content.exercises ?? [], [content.exercises])

  // Restore draft (URL stage wins over the draft stage when present)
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
        const parsed = JSON.parse(raw) as Draft
        if (!isStage(fromUrl) && isStage(parsed.stage)) setStage(parsed.stage)
        const restored = parsed.answers ?? {}
        setAnswers(restored)
        // Older drafts had no first-try record: their saved answer was the first one.
        const first: Record<string, boolean> = { ...(parsed.firstTry ?? {}) }
        for (const exercise of baseExercises) {
          if (first[exercise.id] === undefined && isExerciseAnswered(exercise, restored[exercise.id])) {
            first[exercise.id] = isExerciseCorrect(exercise, restored[exercise.id])
          }
        }
        setFirstTry(first)
        if (typeof parsed.exerciseIndex === 'number' && parsed.exerciseIndex >= 0) setExerciseIndex(parsed.exerciseIndex)
        if (typeof parsed.briefStep === 'number' && parsed.briefStep >= 0) setBriefStep(parsed.briefStep)
        if (typeof parsed.activeSeconds === 'number') setActiveSeconds(parsed.activeSeconds)
        if (Array.isArray(parsed.spoken)) setSpoken(parsed.spoken)
      }
    } catch {
      // ignore corrupt draft
    }
    setGate('ready')
  }, [chapterId, hasConversation, baseExercises])

  const goToStage = (next: Stage, historyMode: 'push' | 'replace' = 'push') => {
    let target = next
    if (target === 'conversation' && !hasConversation) target = 'exercise'
    setStage(target)
    setTalkMode('read')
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
        setTalkMode('read')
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

  // Time spent with the lesson on screen (for real lesson minutes).
  useEffect(() => {
    if (gate !== 'ready' || summary) return
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') setActiveSeconds((seconds) => seconds + 15)
    }, 15000)
    return () => window.clearInterval(timer)
  }, [gate, summary])

  // Persist draft while working (not after the lesson is finished)
  useEffect(() => {
    if (gate !== 'ready' || summary) return
    try {
      const draft: Draft = { stage, answers, exerciseIndex, briefStep, firstTry, activeSeconds, ...(spoken ? { spoken } : {}) }
      const payload = JSON.stringify(draft)
      localStorage.setItem(DRAFT_KEY(chapterId), payload)
      sessionStorage.setItem(DRAFT_KEY(chapterId), payload)
    } catch {
      // quota
    }
  }, [chapterId, stage, answers, exerciseIndex, briefStep, firstTry, activeSeconds, spoken, gate, summary])

  useEffect(() => {
    const dirty = Object.keys(answers).length > 0 && stage !== 'brief' && !summary
    if (!dirty) return
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [answers, stage, summary])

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
  const turnLines = useMemo(() => (conversationLines.length >= 6 ? pickTurnLines(conversationLines, 5) : []), [conversationLines])

  // Practice: base questions in rounds. Score = first answers only.
  const roundStarts = useMemo(() => roundStartsFor(baseExercises.length), [baseExercises.length])
  const roundCount = roundStarts.length
  const roundOf = (index: number) => {
    let round = 0
    for (let r = 0; r < roundStarts.length; r += 1) if (index >= roundStarts[r]) round = r
    return round
  }
  const roundEnd = (round: number) => (round + 1 < roundStarts.length ? roundStarts[round + 1] : baseExercises.length)
  const inRetry = Boolean(retry)
  const list = retry ? retry.items : baseExercises
  const listIndex = retry ? retry.index : exerciseIndex
  const currentExercise = list[listIndex]
  const currentExerciseAnswered = currentExercise ? isExerciseAnswered(currentExercise, answers[currentExercise.id]) : false
  const currentRound = roundOf(exerciseIndex)
  const roundFrom = roundStarts[currentRound] ?? 0
  const roundTo = roundEnd(currentRound)
  const firstTryRight = baseExercises.filter((exercise) => firstTry[exercise.id]).length
  const answeredAll = baseExercises.length > 0 && baseExercises.every((exercise) => isExerciseAnswered(exercise, answers[exercise.id]))
  const firstUnanswered = Math.max(0, baseExercises.findIndex((exercise) => !isExerciseAnswered(exercise, answers[exercise.id])))
  const isLastExercise = listIndex >= list.length - 1
  const answeredCount = baseExercises.filter((exercise) => firstTry[exercise.id] !== undefined).length
  const progress =
    stage === 'brief' ? 15
    : stage === 'reading' ? 30
    : stage === 'conversation' ? 45
    : answeredAll ? 100
    : 50 + Math.round((answeredCount / Math.max(1, baseExercises.length)) * 45)

  useEffect(() => {
    if (gate !== 'ready' || summary) return
    setLessonInProgress(chapterId, Math.min(99, Math.max(1, progress)))
  }, [chapterId, progress, gate, summary])

  useEffect(() => {
    if (baseExercises.length === 0) {
      if (exerciseIndex !== 0) setExerciseIndex(0)
      return
    }
    if (exerciseIndex >= baseExercises.length) setExerciseIndex(baseExercises.length - 1)
  }, [exerciseIndex, baseExercises.length])

  // Every new step (stage, card or question) starts at the top of the screen.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [exerciseIndex, stage, briefStep, roundBreak, talkMode, retry?.index, summary])

  const recordMistake = (vocabId?: string | null) => {
    if (vocabId) bumpLocalMistakeCount(vocabId)
  }

  const onBriefMiss = (word: BriefWord) => {
    const id = word.lemmaId ?? dictVocabulary.find((item) => item.word.toLowerCase() === word.fr.toLowerCase())?.id
    if (id) bumpLocalMistakeCount(id)
  }

  const onTurnRated = (lineIndex: number, ok: boolean) => {
    if (ok) return
    const exercise = sayItExercise(conversationLines, lineIndex)
    if (exercise) addLessonMistakes(chapterId, [exercise])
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
                base_translation: 'No entry yet',
                meanings: ['No entry yet'],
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
                className={`transition-colors select-none [-webkit-user-select:none] ${clickableClass} ${active ? 'bg-primary-fixed' : ''}`}
              >
                {token.text}
              </button>
            ) : (
              <span>{token.text}</span>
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
                {word.part_of_speech !== 'unknown' && !word.id.startsWith('missing:') && (
                  inReview.has(word.id) ? (
                    <p className="mt-4 flex min-h-11 items-center gap-2 text-sm font-semibold text-tertiary">
                      <Check className="size-4" /> In Review
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        enqueueLocalVocabulary([word.id], { stagger: false })
                        setInReview((current) => new Set(current).add(word.id))
                      }}
                      className="mt-4 flex min-h-11 items-center gap-2 text-sm font-semibold text-primary"
                    >
                      <Plus className="size-4" /> Add to Review
                    </button>
                  )
                )}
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
            {nextGlued ? <span>{`\u202F${tokens[index + 1].text}`}</span> : null}
            </span>
          </span>
        )
      })}
    </p>
  )

  const enqueueLessonVocabulary = () => {
    const lemmaIds = lemmaIdsFromLesson(content)
    if (!lemmaIds.length) return 0
    enqueueLocalVocabulary(lemmaIds)
    return lemmaIds.length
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

  const completeLesson = () => {
    if (loading || !answeredAll) return
    setLoading(true)
    setError(null)
    try {
      const isRight = (exercise: LessonExercise) => Boolean(firstTry[exercise.id])
      const missed = baseExercises.filter((exercise) => !isRight(exercise))
      for (const exercise of missed) recordMistake(lemmaIdFromExercise(exercise))
      addLessonMistakes(chapterId, missed)
      const words = enqueueLessonVocabulary()
      recordDailyReading(wordsReadInLesson)
      markLocalChapterCompleted(chapterId)
      const skills = tallyBySkill(baseExercises, isRight)
      const minutes = Math.max(1, Math.round(activeSeconds / 60))
      saveLessonScore({
        unitId: chapterId,
        date: localDate(),
        minutes,
        firstTry: baseExercises.length - missed.length,
        total: baseExercises.length,
        bySkill: bySkillRecord(skills),
        missedIds: missed.map((exercise) => exercise.id),
        kind: 'lesson',
        ...(unit ? { moduleOrder: unit.moduleOrder } : {}),
        ...(spoken ? { spoken } : {}),
      })
      try {
        sessionStorage.removeItem(DRAFT_KEY(chapterId))
        localStorage.removeItem(DRAFT_KEY(chapterId))
      } catch {
        // ignore
      }
      const streak = readLocalStreak()
      setSummary({
        right: baseExercises.length - missed.length,
        total: baseExercises.length,
        skills,
        words,
        minutes,
        streak,
        milestone: claimStreakMilestone(streak),
        missed,
        spoken,
      })
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Could not save. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const answerCurrent = (value: ExerciseAnswer) => {
    if (!currentExercise) return
    const id = currentExercise.id
    setAnswers((current) => ({ ...current, [id]: value }))
    if (!inRetry && isExerciseAnswered(currentExercise, value)) {
      const right = isExerciseCorrect(currentExercise, value)
      setFirstTry((current) => recordFirstTry(current, id, right))
    }
  }

  const continuePractice = () => {
    if (retry) {
      setRetry({ ...retry, index: retry.index + 1 })
      return
    }
    const next = exerciseIndex + 1
    if (next < baseExercises.length && roundOf(next) !== currentRound) {
      setExerciseIndex(next)
      setRoundBreak(currentRound)
      return
    }
    setExerciseIndex(next)
  }

  const askLeave = (event: React.MouseEvent) => {
    if (Object.keys(answers).length === 0 && stage === 'brief') return
    event.preventDefault()
    setLeaveOpen(true)
  }

  if (gate !== 'ready') {
    return (
      <main className="mx-auto flex min-h-screen max-w-[680px] items-center justify-center p-6">
        <p className="text-on-surface-variant">Loading lesson…</p>
      </main>
    )
  }

  if (summary && !retry) {
    const misses = summary.missed.length
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-[680px] flex-col justify-center px-5 pb-[calc(24px+env(safe-area-inset-bottom,0px))] pt-[calc(24px+env(safe-area-inset-top,0px))]">
        <Scorecard
          eyebrow={title}
          title="Lesson done"
          right={summary.right}
          total={summary.total}
          skills={summary.skills}
          milestone={summary.milestone}
          stats={[
            { value: `+${summary.words}`, label: 'to Review' },
            ...(summary.spoken ? [{ icon: <Mic className="size-4 text-primary" />, value: `${summary.spoken[0]}/${summary.spoken[1]}`, label: 'said' }] : []),
            { icon: <Timer className="size-4 text-primary" />, value: `${summary.minutes}`, label: 'min' },
            { icon: <Flame className="size-4 text-warning" />, value: `${summary.streak}`, label: summary.streak === 1 ? 'day' : 'days' },
          ]}
        >
          {misses > 0 && (
            <button
              type="button"
              onClick={() => {
                setRetry({ items: summary.missed.map((exercise) => ({ ...exercise, id: `${exercise.id}~again` })), index: 0 })
              }}
              className="tactile-button flex min-h-14 items-center justify-center gap-2 bg-surface-container-low text-body-ui text-on-surface"
            >
              <RotateCcw className="size-5" /> Retry {misses} miss{misses > 1 ? 'es' : ''}
            </button>
          )}
          {nextLessonId ? (
            <Link href={`/lesson/${nextLessonId}/`} className="tactile-button flex min-h-14 items-center justify-center gap-2 bg-primary text-body-ui text-on-primary">
              Next lesson <ChevronRight className="size-5" />
            </Link>
          ) : null}
          <div className="grid grid-cols-2 gap-3">
            <Link href="/review/" className="tactile-button flex min-h-12 items-center justify-center bg-surface-container-low text-body-ui text-on-surface">
              Review
            </Link>
            <Link href="/" className="tactile-button flex min-h-12 items-center justify-center bg-surface-container-low text-body-ui text-on-surface">
              Home
            </Link>
          </div>
        </Scorecard>
      </main>
    )
  }

  const roundBreakTally = roundBreak !== null ? tallyBySkill(baseExercises.slice(roundStarts[roundBreak], roundEnd(roundBreak)), (exercise) => Boolean(firstTry[exercise.id])) : []
  const roundBreakRight = roundBreakTally.reduce((sum, row) => sum + row.right, 0)
  const roundBreakTotal = roundBreakTally.reduce((sum, row) => sum + row.total, 0)
  const stageLabel =
    stage === 'exercise' && inRetry
      ? 'Your misses'
      : stage === 'exercise' && roundCount > 1 && roundBreak === null
        ? `Practice · Round ${currentRound + 1} of ${roundCount}`
        : STAGE_LABEL[stage]

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[680px] flex-col">
      <header className="sticky top-0 z-40 flex items-center gap-3 bg-white/90 px-5 pb-3 pt-[calc(12px+env(safe-area-inset-top,0px))] backdrop-blur-xl">
        <Link
          href="/"
          aria-label="Leave lesson"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-container-low text-on-surface"
          onClick={inRetry ? (event) => { event.preventDefault(); setRetry(null) } : askLeave}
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
        <p className="text-sm text-on-surface-variant">{stageLabel}</p>
        <h1 className="text-headline-lg">{title}</h1>

        {stage === 'brief' && (
          cards.length > 0 && content.brief ? (
            <BriefSteps
              cards={cards}
              step={briefStep}
              onStep={setBriefStep}
              questions={checkQuestions}
              onMiss={onBriefMiss}
              onDone={() => goToStage('reading')}
              rules={ruleChips}
            />
          ) : (
            <div className={BAR}>
              <button type="button" onClick={() => goToStage('reading')} className="tactile-button flex min-h-14 flex-1 items-center justify-center gap-2 bg-primary text-body-ui text-on-primary">
                Start reading <ChevronRight className="size-5" />
              </button>
            </div>
          )
        )}

        {stage === 'reading' && (
          <section className="mt-6">
            <LifeDocuments
              documents={lifeDocuments}
              renderFrench={(text, prefix) => renderTokens(tokenizeFrench(text, prefix, dictVocabulary))}
            />
            <div className="relative rounded-xl bg-reading-bg p-6">
              <p className="mb-4 text-sm text-on-surface-variant">Tap a word for its meaning.</p>
              <div className="space-y-6">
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
            </div>
            <div className={BAR}>
              <button type="button" onClick={() => goToStage('brief')} className="tactile-button flex-1 rounded-xl bg-surface-container-low py-4 font-bold text-on-surface">
                Back
              </button>
              <button
                type="button"
                onClick={() => goToStage(hasConversation ? 'conversation' : 'exercise')}
                className="tactile-button flex-[2] flex items-center justify-center gap-2 rounded-xl bg-primary py-4 font-bold text-on-primary"
              >
                {hasConversation ? 'Conversation' : 'Practice'} <ChevronRight className="size-5" />
              </button>
            </div>
          </section>
        )}

        {stage === 'conversation' && content.conversation && talkMode === 'turn' && (
          <YourTurn
            lines={conversationLines}
            turns={turnLines}
            onRate={onTurnRated}
            onBack={() => setTalkMode('read')}
            onDone={(said, total) => {
              setSpoken([said, total])
              goToStage('exercise')
            }}
          />
        )}

        {stage === 'conversation' && content.conversation && talkMode === 'read' && (
          <section className="mt-6 space-y-5">
            <div className="tactile-card p-5">
              <div className="flex items-center gap-2 text-primary"><MessagesSquare className="size-5" /><p className="text-label-caps">{content.conversation.title}</p></div>
              <p className="mt-2 text-sm text-on-surface-variant">{content.conversation.setting}</p>
              <button
                type="button"
                onClick={() => speakFrenchLines(conversationLines.map((line) => line.text))}
                className="tactile-button mt-4 flex min-h-11 items-center gap-2 bg-white px-4 text-sm text-primary"
              >
                <Volume2 className="size-4" /> Listen to all
              </button>
            </div>
            <div className="space-y-3">
              {conversationLines.map((line, index) => (
                <article key={`${line.speaker}-${index}`} className={`rounded-xl p-4 pr-2 ${index % 2 === 0 ? 'mr-8 bg-surface-container-low' : 'ml-8 bg-primary-fixed/60'}`}>
                  <div className="flex items-start gap-1">
                    <div className="min-w-0 flex-1">
                      <p className="text-label-caps text-primary">{line.speaker}</p>
                      <div className="mt-2">{renderTokens(line.tokens)}</div>
                      {line.en && shownEnglish.has(index) && <p className="mt-2 text-sm text-on-surface-variant">{line.en}</p>}
                    </div>
                    <div className="flex shrink-0 flex-col items-center">
                      <SpeakButton text={line.text} label="Listen" />
                      {line.en && (
                        <button
                          type="button"
                          aria-pressed={shownEnglish.has(index)}
                          aria-label={shownEnglish.has(index) ? 'Hide English' : 'Show English'}
                          onClick={() => toggleEnglish(index)}
                          className={`flex min-h-11 min-w-11 items-center justify-center rounded-full text-xs font-bold ${shownEnglish.has(index) ? 'text-primary' : 'text-on-surface-variant'}`}
                        >
                          EN
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {turnLines.length >= 3 && spoken && (
              <button type="button" onClick={() => setTalkMode('turn')} className="flex min-h-11 items-center gap-2 text-sm font-semibold text-primary">
                <Mic className="size-4" /> Your turn again
              </button>
            )}

            <div className={BAR}>
              <button type="button" onClick={() => goToStage('reading')} className="tactile-button flex-1 rounded-xl bg-surface-container-low py-4 font-bold text-on-surface">
                Back
              </button>
              {turnLines.length >= 3 && !spoken ? (
                <button
                  type="button"
                  onClick={() => setTalkMode('turn')}
                  className="tactile-button flex-[2] flex items-center justify-center gap-2 rounded-xl bg-primary py-4 font-bold text-on-primary"
                >
                  <Mic className="size-5" /> Your turn
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goToStage('exercise')}
                  className="tactile-button flex-[2] flex items-center justify-center gap-2 rounded-xl bg-primary py-4 font-bold text-on-primary"
                >
                  Practice <ChevronRight className="size-5" />
                </button>
              )}
            </div>
          </section>
        )}

        {stage === 'exercise' && roundBreak !== null && !inRetry && (
          <section className="mt-6 space-y-5">
            <div className="tactile-card p-6">
              <p className="text-label-caps text-primary">Round {roundBreak + 1} done</p>
              <p className="mt-2 text-[40px] font-bold leading-none tabular-nums">
                {roundBreakRight}<span className="text-on-surface-variant">/{roundBreakTotal}</span>
              </p>
              <p className="mt-1 text-sm text-on-surface-variant">first try</p>
              <div className="mt-5">
                <SkillBars skills={roundBreakTally} />
              </div>
            </div>
            <div className={BAR}>
              <button
                type="button"
                onClick={() => router.push('/')}
                className="tactile-button flex min-h-14 flex-1 items-center justify-center gap-2 bg-surface-container-low text-body-ui text-on-surface"
              >
                <Pause className="size-5" /> Pause
              </button>
              <button
                type="button"
                onClick={() => setRoundBreak(null)}
                className="tactile-button flex min-h-14 flex-[2] items-center justify-center gap-2 bg-primary text-body-ui text-on-primary"
              >
                Round {roundBreak + 2} <ChevronRight className="size-5" />
              </button>
            </div>
          </section>
        )}

        {stage === 'exercise' && (roundBreak === null || inRetry) && (
          <section className="mt-6 space-y-5">
            {list.length > 0 && (
              <div>
                <div className="flex items-center justify-between text-sm text-on-surface-variant">
                  {inRetry ? (
                    <span>
                      <span className="font-semibold text-on-surface">{listIndex + 1}</span> of {list.length}
                    </span>
                  ) : (
                    <span>
                      Question <span className="font-semibold text-on-surface">{exerciseIndex - roundFrom + 1}</span> of {roundTo - roundFrom}
                    </span>
                  )}
                  {!inRetry && <span>{firstTryRight} right</span>}
                </div>
                {inRetry ? (
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
                    <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${Math.round((listIndex / list.length) * 100)}%` }} />
                  </div>
                ) : (
                  <div className="mt-2 flex gap-1.5" aria-hidden="true">
                    {roundStarts.map((start, round) => {
                      const end = roundEnd(round)
                      const done = baseExercises.slice(start, end).filter((exercise) => firstTry[exercise.id] !== undefined).length
                      return (
                        <div key={start} className="h-1.5 overflow-hidden rounded-full bg-surface-container-high" style={{ flex: end - start }}>
                          <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${Math.round((done / Math.max(1, end - start)) * 100)}%` }} />
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}
            {currentExercise && (
              <ExerciseCard
                key={currentExercise.id}
                exercise={currentExercise}
                index={listIndex}
                total={list.length}
                answer={answers[currentExercise.id]}
                retrying={!inRetry && firstTry[currentExercise.id] === false && answers[currentExercise.id] === undefined}
                onAnswer={answerCurrent}
                onMistake={() => recordMistake(lemmaIdFromExercise(currentExercise))}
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
            <div className={BAR}>
              {listIndex > 0 && (
                <button
                  type="button"
                  onClick={() => (retry ? setRetry({ ...retry, index: retry.index - 1 }) : setExerciseIndex(exerciseIndex - 1))}
                  className="tactile-button min-h-14 flex-1 bg-surface-container-low text-body-ui text-on-surface"
                >
                  Back
                </button>
              )}
              {inRetry && isLastExercise && currentExerciseAnswered ? (
                <button type="button" onClick={() => setRetry(null)} className="tactile-button min-h-14 flex-[2] bg-primary text-body-ui text-on-primary">
                  Back to score
                </button>
              ) : !inRetry && isLastExercise && answeredAll ? (
                <button
                  type="button"
                  disabled={loading}
                  onClick={completeLesson}
                  className="tactile-button min-h-14 flex-[2] bg-success text-body-ui text-white disabled:opacity-50"
                >
                  {loading ? 'Saving…' : 'See my score'}
                </button>
              ) : !inRetry && isLastExercise && currentExerciseAnswered ? (
                <button
                  type="button"
                  onClick={() => setExerciseIndex(firstUnanswered)}
                  className="tactile-button min-h-14 flex-[2] bg-primary text-body-ui text-on-primary"
                >
                  Answer the skipped ones
                </button>
              ) : currentExerciseAnswered ? (
                <button type="button" onClick={continuePractice} className="tactile-button min-h-14 flex-[2] bg-primary text-body-ui text-on-primary">
                  Continue
                </button>
              ) : null}
            </div>
          </section>
        )}
      </main>

      <LeaveSheet open={leaveOpen} onStay={() => setLeaveOpen(false)} onLeave={() => router.push('/')} />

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
