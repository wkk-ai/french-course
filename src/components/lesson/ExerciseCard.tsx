'use client'

import { useEffect, useMemo, useState } from 'react'
import type { ExerciseAnswer, LessonExercise } from '@/lib/exercises/types'
import { skillOf } from '@/lib/scorecard'
import { correctAnswerLabel, isExerciseCorrect, normalizeFrenchInput } from '@/lib/exercises/grading'
import { InlineText } from '@/components/RichText'

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Stable shuffle from a string seed (avoids hydration mismatch; mix left/right lines). */
function seededOrder(length: number, seed: string): number[] {
  const order = Array.from({ length }, (_, index) => index)
  let hash = 2166136261
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  for (let i = length - 1; i > 0; i -= 1) {
    hash = Math.imul(hash ^ (hash >>> 13), 1274126177)
    const j = Math.abs(hash) % (i + 1)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  // If seed somehow left identity order, rotate so answers are never same-line.
  if (length > 1 && order.every((value, index) => value === index)) {
    return order.map((_, index) => (index + 1) % length)
  }
  return order
}

/** Correct but typed without accents (cafe for café): show the proper spelling. */
function spellingHint(exercise: LessonExercise, typed: string): string | null {
  if (!('answers' in exercise) || !Array.isArray(exercise.answers)) return null
  const keepAccents = (text: string) => text.toLowerCase().replace(/[\u2018\u2019`]/g, "'").replace(/[.,!?;:…«»"()-]+/g, ' ').replace(/\s+/g, ' ').trim()
  const match = exercise.answers.find((candidate) => normalizeFrenchInput(candidate) === normalizeFrenchInput(typed))
  if (!match || keepAccents(match) === keepAccents(typed)) return null
  return match
}

function optionClasses(locked: boolean, isSelected: boolean, isCorrectOption: boolean, userCorrect: boolean) {
  if (locked && isCorrectOption) return 'bg-success/15 text-tertiary'
  if (locked && isSelected && !userCorrect) return 'bg-error-container/70 text-on-error-container'
  if (!locked) return 'bg-white active:bg-primary-fixed/40'
  return 'bg-white text-on-surface-variant'
}

export function ExerciseCard({
  exercise,
  index,
  total,
  answer,
  onAnswer,
  onMistake,
  onRetry,
  allowHints = true,
  retrying = false,
}: {
  exercise: LessonExercise
  index: number
  total: number
  answer: ExerciseAnswer | undefined
  onAnswer: (value: ExerciseAnswer) => void
  onMistake: () => void
  onRetry?: () => void
  /** Checks turn hints off. */
  allowHints?: boolean
  /** A second go after "Try again": the first answer already counted. */
  retrying?: boolean
}) {
  const locked = answer !== undefined
  const correct = locked && isExerciseCorrect(exercise, answer)
  const [hintShown, setHintShown] = useState(false)
  const [draftText, setDraftText] = useState('')
  const [orderBank, setOrderBank] = useState<string[]>(() => {
    if ('type' in exercise && exercise.type === 'order') {
      if (answer?.kind === 'order') return exercise.words.filter((word) => !answer.value.includes(word))
      return shuffle(exercise.words)
    }
    return []
  })
  const [orderPicked, setOrderPicked] = useState<string[]>(() => (answer?.kind === 'order' ? answer.value : []))
  const [matchSelection, setMatchSelection] = useState<{ side: 'left' | 'right'; index: number } | null>(null)
  const [matchPairOrder, setMatchPairOrder] = useState<Array<{ left: number; right: number }>>(() => {
    if (answer?.kind === 'match') {
      return Object.entries(answer.value).map(([left, right]) => ({ left: Number(left), right }))
    }
    return []
  })

  const matchPairs = useMemo(() => {
    const pairs: Record<number, number> = {}
    for (const { left, right } of matchPairOrder) pairs[left] = right
    return pairs
  }, [matchPairOrder])

  useEffect(() => {
    setDraftText('')
    setHintShown(false)
    if (exercise.type === 'order') {
      const picked = answer?.kind === 'order' ? answer.value : []
      setOrderPicked(picked)
      setOrderBank(answer?.kind === 'order' ? exercise.words.filter((word) => !picked.includes(word)) : shuffle(exercise.words))
    }
    if (exercise.type === 'match') {
      setMatchPairOrder(
        answer?.kind === 'match'
          ? Object.entries(answer.value).map(([left, right]) => ({ left: Number(left), right }))
          : [],
      )
      setMatchSelection(null)
    }
  }, [exercise.id, exercise.type, answer])

  const confirmDraftText = () => {
    if (!draftText.trim()) return
    submitText(draftText)
  }

  const usedRight = useMemo(() => new Set(Object.values(matchPairs)), [matchPairs])
  const matchRightOrder = useMemo(() => {
    if (!('type' in exercise) || exercise.type !== 'match') return []
    return seededOrder(exercise.right.length, `${exercise.id}:right`)
  }, [exercise])
  const matchLeftOrder = useMemo(() => {
    if (!('type' in exercise) || exercise.type !== 'match') return []
    return seededOrder(exercise.left.length, `${exercise.id}:left`)
  }, [exercise])

  const submitChoice = (value: number) => {
    if (locked) return
    onAnswer({ kind: 'choice', value })
    if (!isExerciseCorrect(exercise, { kind: 'choice', value })) onMistake()
  }

  const submitText = (value: string) => {
    if (locked) return
    const response = { kind: 'text' as const, value }
    onAnswer(response)
    if (!isExerciseCorrect(exercise, response)) onMistake()
  }

  const submitBoolean = (value: boolean) => {
    if (locked) return
    const response = { kind: 'boolean' as const, value }
    onAnswer(response)
    if (!isExerciseCorrect(exercise, response)) onMistake()
  }

  const submitIndex = (value: number) => {
    if (locked) return
    const response = { kind: 'index' as const, value }
    onAnswer(response)
    if (!isExerciseCorrect(exercise, response)) onMistake()
  }

  const lockOrder = (picked: string[]) => {
    const response = { kind: 'order' as const, value: picked }
    onAnswer(response)
    if (!isExerciseCorrect(exercise, response)) onMistake()
  }

  const lockMatch = (pairs: Record<number, number>) => {
    const response = { kind: 'match' as const, value: pairs }
    onAnswer(response)
    if (!isExerciseCorrect(exercise, response)) onMistake()
  }

  const pickOrderWord = (word: string, wordIndex: number) => {
    if (locked || exercise.type !== 'order') return
    const next = [...orderPicked, word]
    const nextBank = orderBank.filter((_, i) => i !== wordIndex)
    setOrderPicked(next)
    setOrderBank(nextBank)
  }

  const undoLastOrderWord = () => {
    if (locked || exercise.type !== 'order' || orderPicked.length === 0) return
    const last = orderPicked[orderPicked.length - 1]
    setOrderPicked((current) => current.slice(0, -1))
    setOrderBank((current) => [...current, last])
  }

  const confirmOrder = () => {
    if (locked || exercise.type !== 'order') return
    if (orderPicked.length !== exercise.answer.length) return
    lockOrder(orderPicked)
  }

  const resetOrder = () => {
    if (locked || exercise.type !== 'order') return
    setOrderPicked([])
    setOrderBank(shuffle(exercise.words))
  }

  const handleMatchClick = (side: 'left' | 'right', index: number) => {
    if (locked || exercise.type !== 'match') return
    if (!matchSelection) {
      setMatchSelection({ side, index })
      return
    }
    if (matchSelection.side === side) {
      setMatchSelection({ side, index })
      return
    }
    const leftIndex = side === 'left' ? index : matchSelection.index
    const rightIndex = side === 'right' ? index : matchSelection.index
    setMatchPairOrder((current) => [...current, { left: leftIndex, right: rightIndex }])
    setMatchSelection(null)
  }

  const undoLastMatchPair = () => {
    if (locked || exercise.type !== 'match' || matchPairOrder.length === 0) return
    setMatchPairOrder((current) => current.slice(0, -1))
    setMatchSelection(null)
  }

  const confirmMatch = () => {
    if (locked || exercise.type !== 'match') return
    if (matchPairOrder.length !== exercise.pairs.length) return
    lockMatch(matchPairs)
  }

  const sourceLabel = exercise.source === 'spiral' ? ' · spiral review' : exercise.source === 'remediation' ? ' · from your mistakes' : ''

  return (
    <article className="tactile-card p-5">
      <p className="text-label-caps text-primary">
        {skillOf(exercise)}{sourceLabel}{retrying ? ' · Retry' : ''}
      </p>
      <h2 className="mt-2 text-body-ui font-bold"><InlineText text={exercise.prompt} /></h2>

      {exercise.type === 'cloze' && (
        <div className="mt-4">
          <p className="text-body-reading">{exercise.text.replace(/___+/g, '______')}</p>
          <input
            type="text"
            value={locked && answer?.kind === 'text' ? answer.value : draftText}
            disabled={locked}
            placeholder="Type your answer…"
            className="mt-3 w-full rounded-xl bg-white px-3.5 py-3 text-base disabled:opacity-70"
            onChange={(event) => setDraftText(event.target.value)}
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            lang="fr"
            enterKeyHint="done"
            onKeyDown={(event) => {
              if (event.key === 'Enter') confirmDraftText()
            }}
          />
          {!locked && (
            <button
              type="button"
              onClick={confirmDraftText}
              disabled={!draftText.trim()}
              className="tactile-button mt-3 min-h-12 w-full bg-primary text-body-ui text-on-primary disabled:opacity-40"
            >
              Check
            </button>
          )}
        </div>
      )}

      {exercise.type === 'translate' && (
        <div className="mt-4">
          <p className="text-sm text-on-surface-variant">{exercise.direction === 'en-fr' ? 'English → French' : 'French → English'}</p>
          <input
            type="text"
            value={locked && answer?.kind === 'text' ? answer.value : draftText}
            disabled={locked}
            placeholder="Type your translation…"
            className="mt-3 w-full rounded-xl bg-white px-3.5 py-3 text-base disabled:opacity-70"
            onChange={(event) => setDraftText(event.target.value)}
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            lang="fr"
            enterKeyHint="done"
            onKeyDown={(event) => {
              if (event.key === 'Enter') confirmDraftText()
            }}
          />
          {!locked && (
            <button
              type="button"
              onClick={confirmDraftText}
              disabled={!draftText.trim()}
              className="tactile-button mt-3 min-h-12 w-full bg-primary text-body-ui text-on-primary disabled:opacity-40"
            >
              Check
            </button>
          )}
        </div>
      )}

      {exercise.type === 'conjugation' && (
        <div className="mt-4">
          <p className="text-body-reading">
            <span className="font-semibold">{exercise.verb}</span> · {exercise.tense} · <span className="text-primary">{exercise.pronoun}</span> ______
          </p>
          <input
            type="text"
            value={locked && answer?.kind === 'text' ? answer.value : draftText}
            disabled={locked}
            placeholder="Type the conjugated form…"
            className="mt-3 w-full rounded-xl bg-white px-3.5 py-3 text-base disabled:opacity-70"
            onChange={(event) => setDraftText(event.target.value)}
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            lang="fr"
            enterKeyHint="done"
            onKeyDown={(event) => {
              if (event.key === 'Enter') confirmDraftText()
            }}
          />
          {!locked && (
            <button
              type="button"
              onClick={confirmDraftText}
              disabled={!draftText.trim()}
              className="tactile-button mt-3 min-h-12 w-full bg-primary text-body-ui text-on-primary disabled:opacity-40"
            >
              Check
            </button>
          )}
        </div>
      )}

      {exercise.type === 'true-false' && (
        <div className="mt-4 grid grid-cols-2 gap-2">
          <p className="col-span-2 rounded-xl bg-white/60 p-3 text-body-ui"><InlineText text={exercise.statement} /></p>
          {([true, false] as const).map((value) => {
            const isSelected = answer?.kind === 'boolean' && answer.value === value
            const isCorrectOption = value === exercise.answer
            return (
              <button
                key={String(value)}
                type="button"
                disabled={locked}
                onClick={() => submitBoolean(value)}
                className={`rounded-xl p-3.5 text-sm font-semibold disabled:cursor-default ${optionClasses(locked, isSelected, isCorrectOption, correct)}`}
              >
                {value ? 'True' : 'False'}
              </button>
            )
          })}
        </div>
      )}

      {exercise.type === 'spot-error' && (
        <div className="mt-4">
          <div className="flex flex-wrap gap-2">
            {exercise.words.map((word, wordIndex) => {
              const isSelected = answer?.kind === 'index' && answer.value === wordIndex
              const isCorrectOption = wordIndex === exercise.errorIndex
              return (
                <button
                  key={`${word}-${wordIndex}`}
                  type="button"
                  disabled={locked}
                  onClick={() => submitIndex(wordIndex)}
                  className={`rounded-xl px-3 py-2 text-sm font-semibold disabled:cursor-default ${optionClasses(locked, isSelected, isCorrectOption, correct)}`}
                >
                  {word}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {exercise.type === 'order' && (
        <div className="mt-4 space-y-3">
          <p className="rounded-lg border-2 border-dashed border-primary/40 bg-primary-fixed/10 p-3 text-body-reading min-h-[3rem]">
            {orderPicked.length ? orderPicked.join(' ') : 'Tap words below to build the sentence…'}
          </p>
          <div className="flex flex-wrap gap-2">
            {orderBank.map((word, wordIndex) => (
              <button
                key={`${word}-${wordIndex}`}
                type="button"
                disabled={locked}
                onClick={() => pickOrderWord(word, wordIndex)}
                className="rounded-lg bg-surface-container-low px-3 py-2 text-sm font-semibold hover:bg-surface-container-high disabled:opacity-60"
              >
                {word}
              </button>
            ))}
          </div>
          {!locked && (
            <div className="flex flex-wrap items-center gap-3">
              {orderPicked.length > 0 && (
                <>
                  <button type="button" onClick={undoLastOrderWord} className="text-xs font-bold text-primary underline">
                    Undo
                  </button>
                  <button type="button" onClick={resetOrder} className="text-xs font-bold text-primary underline">
                    Reset
                  </button>
                </>
              )}
              {orderPicked.length === exercise.answer.length && (
                <button
                  type="button"
                  onClick={confirmOrder}
                  className="tactile-button min-h-12 w-full bg-primary text-body-ui text-on-primary"
                >
              Check
            </button>
              )}
            </div>
          )}
        </div>
      )}

      {exercise.type === 'match' && (
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="space-y-2">
            {matchLeftOrder.map((leftIndex) => {
              const item = exercise.left[leftIndex]
              const pairedRight = matchPairs[leftIndex]
              const isSelected = matchSelection?.side === 'left' && matchSelection.index === leftIndex
              return (
                <button
                  key={`L-${leftIndex}-${item}`}
                  type="button"
                  disabled={locked || pairedRight !== undefined}
                  onClick={() => handleMatchClick('left', leftIndex)}
                  className={`min-h-12 w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold disabled:cursor-default ${isSelected ? 'bg-primary text-on-primary' : locked && pairedRight !== undefined ? (exercise.pairs.some(([l, r]) => l === leftIndex && r === pairedRight) ? 'bg-success/15 text-tertiary' : 'bg-error-container/70 text-on-error-container') : pairedRight !== undefined ? 'bg-primary-fixed/50 text-on-surface' : 'bg-white'}`}
                >
                  {item}
                  {pairedRight !== undefined && <span className="block text-xs font-normal text-on-surface-variant">= {exercise.right[pairedRight]}</span>}
                </button>
              )
            })}
          </div>
          <div className="space-y-2">
            {matchRightOrder.map((rightIndex) => {
              const item = exercise.right[rightIndex]
              const isUsed = usedRight.has(rightIndex)
              const isSelected = matchSelection?.side === 'right' && matchSelection.index === rightIndex
              return (
                <button
                  key={`R-${rightIndex}-${item}`}
                  type="button"
                  disabled={locked || isUsed}
                  onClick={() => handleMatchClick('right', rightIndex)}
                  className={`min-h-12 w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold disabled:cursor-default ${isSelected ? 'bg-primary text-on-primary' : isUsed ? 'bg-white opacity-35' : 'bg-white'}`}
                >
                  {item}
                </button>
              )
            })}
          </div>
          {!locked && (
            <div className="col-span-full flex flex-wrap items-center gap-3">
              {matchPairOrder.length > 0 && (
                <button type="button" onClick={undoLastMatchPair} className="text-xs font-bold text-primary underline">
                  Undo
                </button>
              )}
              {matchPairOrder.length === exercise.pairs.length && (
                <button
                  type="button"
                  onClick={confirmMatch}
                  className="tactile-button min-h-12 w-full bg-primary text-body-ui text-on-primary"
                >
                  Check
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {(exercise.type === 'register' || exercise.type === 'dialogue') && (
        <div className="mt-4 space-y-3">
          {'situation' in exercise && <p className="rounded-xl bg-white/60 p-3 text-sm text-on-surface-variant"><InlineText text={exercise.situation} /></p>}
          {'context' in exercise && <p className="rounded-xl bg-white/60 p-3 text-sm text-on-surface-variant"><InlineText text={exercise.context} /></p>}
          <div className="grid gap-2">
            {exercise.options.map((option, optionIndex) => {
              const isSelected = answer?.kind === 'choice' && answer.value === optionIndex
              const isCorrectOption = optionIndex === exercise.answer
              return (
                <button
                  key={option}
                  type="button"
                  disabled={locked}
                  onClick={() => submitChoice(optionIndex)}
                  className={`rounded-xl p-3.5 text-left text-sm font-semibold disabled:cursor-default ${optionClasses(locked, isSelected, isCorrectOption, correct)}`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {(!exercise.type || exercise.type === 'mcq' || exercise.type === 'reading' || exercise.type === 'minimal-pair') && (
        <div className="mt-4 grid gap-2">
          {exercise.options.map((option, optionIndex) => {
            const isSelected = answer?.kind === 'choice' && answer.value === optionIndex
            const isCorrectOption = optionIndex === exercise.answer
            return (
              <button
                key={option}
                type="button"
                disabled={locked}
                onClick={() => submitChoice(optionIndex)}
                className={`rounded-xl p-3.5 text-left text-sm font-semibold disabled:cursor-default ${optionClasses(locked, isSelected, isCorrectOption, correct)}`}
              >
                {option}
                {locked && isCorrectOption ? ' ✓' : ''}
                {locked && isSelected && !correct ? ' ✗' : ''}
              </button>
            )
          })}
        </div>
      )}

      {!locked && allowHints && exercise.hint && !hintShown && (
        <button type="button" onClick={() => setHintShown(true)} className="mt-3 text-xs font-bold text-primary underline">
          Show hint
        </button>
      )}
      {!locked && allowHints && hintShown && exercise.hint && (
        <p className="mt-3 rounded-lg bg-primary-fixed/20 p-3 text-sm text-on-surface-variant"><InlineText text={exercise.hint} /></p>
      )}

      {locked && (
        <div className="mt-4 space-y-3">
          <div role="status" className={`rounded-xl p-3.5 text-sm ${correct ? 'bg-success/15 text-tertiary' : 'bg-error-container/60 text-on-error-container'}`}>
            <p className="font-bold">{correct ? 'Correct!' : 'Not quite'}</p>
            {correct && answer?.kind === 'text' && spellingHint(exercise, answer.value) && (
              <p className="mt-1">Watch the accents: <span className="font-semibold">{spellingHint(exercise, answer.value)}</span></p>
            )}
            {!correct && answer?.kind === 'text' && <p className="mt-1">You wrote: <span className="font-semibold">{answer.value}</span></p>}
            {!correct && <p className="mt-1">Answer: <span className="font-semibold">{correctAnswerLabel(exercise)}</span></p>}
            <p className="mt-1 text-on-surface"><InlineText text={exercise.explanation} /></p>
          </div>
          {!correct && onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="tactile-button rounded-lg bg-surface-container-low px-4 py-2 text-sm font-bold text-on-surface"
            >
              Try again
            </button>
          )}
        </div>
      )}
    </article>
  )
}
