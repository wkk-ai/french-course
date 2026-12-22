'use client'

import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import { AlertTriangle, BookOpen, Check, ChevronRight, Eye, EyeOff, Lightbulb, ListChecks, MessagesSquare, Target, X } from 'lucide-react'
import type { BriefWord } from '@/lib/course'
import type { BriefCard, QuickQuestion } from '@/lib/lesson-steps'
import { InlineText } from '@/components/RichText'
import { SpeakButton } from '@/components/SpeakButton'

function capitalize(text: string) {
  return text ? text[0].toUpperCase() + text.slice(1) : text
}

function CardLabel({ icon, children, aside }: { icon: ReactNode; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 text-primary">
        {icon}
        <p className="text-label-caps">{children}</p>
      </div>
      {aside}
    </div>
  )
}

function WordRow({ word, shown, onToggle }: { word: BriefWord; shown: boolean; onToggle: () => void }) {
  return (
    <div className="flex items-center gap-1 rounded-2xl bg-white pl-4 pr-1">
      <button type="button" onClick={onToggle} aria-expanded={shown} className="min-h-[60px] min-w-0 flex-1 py-2 text-left">
        <span lang="fr" className="block text-[19px] font-semibold leading-6">{word.fr}</span>
        {shown ? (
          <span className="mt-0.5 block text-sm text-on-surface-variant">
            {word.en}
            {word.note ? <span className="text-ink-medium"> · {word.note}</span> : null}
          </span>
        ) : (
          <span aria-hidden="true" className="mt-1.5 block h-2.5 w-24 rounded-full bg-surface-container-high" />
        )}
      </button>
      <SpeakButton text={word.fr} />
    </div>
  )
}

function WordList({ words }: { words: { word: BriefWord; group?: string }[] }) {
  const [shown, setShown] = useState<Record<string, boolean>>({})
  const all = words.every(({ word }) => shown[word.fr])
  const toggleAll = () => setShown(all ? {} : Object.fromEntries(words.map(({ word }) => [word.fr, true])))
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-on-surface-variant">Say it, then tap to check.</p>
        <button type="button" onClick={toggleAll} className="flex min-h-11 items-center gap-1.5 px-1 text-sm font-semibold text-primary">
          {all ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          {all ? 'Hide' : 'Show all'}
        </button>
      </div>
      <div className="mt-2 space-y-2">
        {words.map(({ word, group }, index) => (
          <div key={`${word.fr}-${index}`}>
            {group && <p className={`text-xs font-semibold text-on-surface-variant ${index > 0 ? 'mt-3' : ''} mb-1.5`}>{group}</p>}
            <WordRow word={word} shown={Boolean(shown[word.fr])} onToggle={() => setShown((current) => ({ ...current, [word.fr]: !current[word.fr] }))} />
          </div>
        ))}
      </div>
    </div>
  )
}

function LineList({ lines }: { lines: string[] }) {
  return (
    <div className="mt-3 space-y-2.5 text-body-ui">
      {lines.map((line, index) => {
        const bullet = line.match(/^\s*-\s+(.*)$/)
        return bullet ? (
          <p key={index} className="relative pl-4">
            <span aria-hidden="true" className="absolute left-0 top-[9px] size-1.5 rounded-full bg-primary" />
            <InlineText text={bullet[1]} />
          </p>
        ) : (
          <p key={index}>
            <InlineText text={line} />
          </p>
        )
      })}
    </div>
  )
}

function QuickCheck({
  questions,
  onMiss,
  index,
  picks,
  onPick,
}: {
  questions: QuickQuestion[]
  onMiss: (word: BriefWord) => void
  index: number
  picks: Record<number, number>
  onPick: (question: number, option: number) => void
}) {
  if (index >= questions.length) {
    const right = questions.filter((question, i) => picks[i] === question.answer).length
    return (
      <div className="tactile-card p-6 text-center">
        <span className={`mx-auto flex size-14 items-center justify-center rounded-full ${right === questions.length ? 'bg-success/15 text-tertiary' : 'bg-primary-fixed text-primary'}`}>
          <ListChecks className="size-7" />
        </span>
        <p className="mt-4 text-[28px] font-bold leading-none">
          {right}/{questions.length}
        </p>
        <p className="mt-2 text-sm text-on-surface-variant">
          {right === questions.length ? 'Ready for the story.' : 'Missed words go to Review.'}
        </p>
      </div>
    )
  }
  const question = questions[index]
  const picked = picks[index]
  const locked = picked !== undefined
  return (
    <div className="tactile-card p-5">
      <CardLabel icon={<ListChecks className="size-5" />} aside={<span className="text-sm text-on-surface-variant">{index + 1} of {questions.length}</span>}>
        Quick check
      </CardLabel>
      <div className="mt-4 flex items-center gap-1">
        <p lang="fr" className="text-[26px] font-bold leading-8">{question.word.fr}</p>
        <SpeakButton text={question.word.fr} />
      </div>
      <p className="text-sm text-on-surface-variant">means…</p>
      <div className="mt-4 grid gap-2">
        {question.options.map((option, optionIndex) => {
          const isRight = optionIndex === question.answer
          const isPicked = optionIndex === picked
          const tone = !locked
            ? 'bg-white active:bg-primary-fixed/40'
            : isRight
              ? 'bg-success/15 text-tertiary'
              : isPicked
                ? 'bg-error-container/70 text-on-error-container'
                : 'bg-white text-on-surface-variant'
          return (
            <button
              key={option}
              type="button"
              disabled={locked}
              onClick={() => {
                onPick(index, optionIndex)
                if (!isRight) onMiss(question.word)
              }}
              className={`flex min-h-12 items-center justify-between gap-2 rounded-xl p-3.5 text-left text-sm font-semibold disabled:cursor-default ${tone}`}
            >
              <span>{option}</span>
              {locked && isRight && <Check className="size-4 shrink-0" />}
              {locked && isPicked && !isRight && <X className="size-4 shrink-0" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export type RuleChip = { slug: string; title: string }

/** The Learn stage: one short card per screen, step dots, Back / Next at the bottom. */
export function BriefSteps({
  cards,
  step,
  onStep,
  questions,
  onMiss,
  onDone,
  rules = [],
}: {
  cards: BriefCard[]
  step: number
  onStep: (next: number) => void
  questions: QuickQuestion[]
  onMiss: (word: BriefWord) => void
  onDone: () => void
  rules?: RuleChip[]
}) {
  const [checkIndex, setCheckIndex] = useState(0)
  const [picks, setPicks] = useState<Record<number, number>>({})
  const index = Math.min(Math.max(0, step), cards.length - 1)
  const card = cards[index]
  const isLast = index === cards.length - 1
  let lastContent = cards.length - 1
  while (lastContent > 0 && cards[lastContent].kind === 'check') lastContent -= 1
  const inCheck = card?.kind === 'check'
  const checkDone = checkIndex >= questions.length
  const checkWaiting = inCheck && !checkDone && picks[checkIndex] === undefined

  const next = () => {
    if (inCheck && !checkDone) {
      setCheckIndex(checkIndex + 1)
      window.scrollTo({ top: 0 })
      return
    }
    if (isLast) onDone()
    else onStep(index + 1)
  }
  const back = () => {
    if (inCheck && checkIndex > 0) {
      setCheckIndex(checkIndex - 1)
      return
    }
    onStep(index - 1)
  }

  if (!card) return null

  return (
    <section className="mt-4">
      <div className="flex flex-wrap gap-1.5" role="img" aria-label={`Card ${index + 1} of ${cards.length}`}>
        {cards.map((item, i) => (
          <span key={i} className={`h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-primary' : i < index ? 'w-1.5 bg-primary/50' : 'w-1.5 bg-surface-container-highest'}`} />
        ))}
      </div>

      <div className="mt-5">
        {card.kind === 'goal' && (
          <div className="tactile-card p-6">
            <CardLabel icon={<Target className="size-5" />}>Goal</CardLabel>
            <p className="mt-3 text-body-reading">{capitalize(card.text)}</p>
            <ul className="mt-5 space-y-3 text-body-ui">
              <li className="flex items-center gap-3"><BookOpen className="size-5 text-primary" /> {card.wordTotal} words, then {card.patternTotal} pattern{card.patternTotal === 1 ? '' : 's'}</li>
              <li className="flex items-center gap-3"><ListChecks className="size-5 text-primary" /> Quick check</li>
              <li className="flex items-center gap-3"><MessagesSquare className="size-5 text-primary" /> Story, conversation, practice</li>
            </ul>
          </div>
        )}

        {card.kind === 'words' && (
          <div className="tactile-card p-5">
            <CardLabel icon={<BookOpen className="size-5" />} aside={<span className="text-sm text-on-surface-variant">{card.seen} of {card.total}</span>}>
              New words
            </CardLabel>
            <div className="mt-2">
              <WordList
                key={`w-${index}`}
                words={card.pieces.flatMap((piece) => piece.items.map((word, i) => ({ word, group: i === 0 ? piece.group : undefined })))}
              />
            </div>
          </div>
        )}

        {card.kind === 'chunks' && (
          <div className="tactile-card p-5">
            <CardLabel icon={<MessagesSquare className="size-5" />}>Phrases to learn whole</CardLabel>
            <div className="mt-2">
              <WordList key={`c-${index}`} words={card.items.map((word) => ({ word }))} />
            </div>
          </div>
        )}

        {card.kind === 'pattern' && (
          <div className="tactile-card p-5">
            <CardLabel icon={<Lightbulb className="size-5" />}>How it works</CardLabel>
            <h2 className="mt-2 text-headline-md">{card.title}</h2>
            <LineList lines={card.lines} />
          </div>
        )}

        {card.kind === 'traps' && (
          <div className="tactile-card p-5">
            <CardLabel icon={<AlertTriangle className="size-5" />}>Watch out</CardLabel>
            <LineList lines={card.items.map((item) => `- ${item}`)} />
          </div>
        )}

        {card.kind === 'check' && <QuickCheck questions={questions} onMiss={onMiss} index={checkIndex} picks={picks} onPick={(q, o) => setPicks((current) => ({ ...current, [q]: o }))} />}

        {index === lastContent && rules.length > 0 && (
          <div className="mt-5">
            <p className="text-sm text-on-surface-variant">More on this</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {rules.map((rule) => (
                <Link key={rule.slug} href={`/rules/${rule.slug}/`} className="rounded-full bg-primary-fixed/60 px-3 py-2 text-sm font-semibold text-primary">
                  {rule.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[680px] gap-3 bg-white/95 px-5 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-xl">
        {index > 0 && (
          <button type="button" onClick={back} className="tactile-button min-h-14 flex-1 bg-surface-container-low text-body-ui text-on-surface">
            Back
          </button>
        )}
        <button
          type="button"
          onClick={next}
          disabled={checkWaiting}
          className="tactile-button flex min-h-14 flex-[2] items-center justify-center gap-2 bg-primary text-body-ui text-on-primary disabled:opacity-40"
        >
          {isLast && (!inCheck || checkDone) ? 'Start reading' : inCheck && !checkDone ? (checkWaiting ? 'Pick an answer' : 'Next') : 'Next'}
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  )
}
