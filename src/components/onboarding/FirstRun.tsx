'use client'

import { useState } from 'react'
import { BookOpen, Briefcase, Check, Headphones, Lightbulb, MessageCircle, PenLine, Repeat, Trophy, type LucideIcon } from 'lucide-react'

/** First-run screens (P1-3): goal, daily plan, how a lesson works. Shown once, skippable, stored locally. */

export const FIRST_RUN_KEY = 'french-course:first-run'
export const DAILY_PLAN_KEY = 'french-course:daily-plan'

export type Goal = 'conversation' | 'business'
export type DailyPlan = 'lesson-review' | 'review-on-busy-days'

export function readFirstRunDone(): boolean {
  try {
    return Boolean(localStorage.getItem(FIRST_RUN_KEY))
  } catch {
    return true
  }
}

export function markFirstRunDone(choice: { goal?: Goal; plan?: DailyPlan } = {}) {
  try {
    localStorage.setItem(FIRST_RUN_KEY, JSON.stringify({ done: true, ...choice, at: new Date().toISOString() }))
    if (choice.plan) localStorage.setItem(DAILY_PLAN_KEY, choice.plan)
  } catch {
    // storage blocked: the screens may show again next time
  }
}

export function readDailyPlan(): DailyPlan {
  try {
    return localStorage.getItem(DAILY_PLAN_KEY) === 'review-on-busy-days' ? 'review-on-busy-days' : 'lesson-review'
  } catch {
    return 'lesson-review'
  }
}

type Option<T extends string> = { value: T; title: string; note: string; icon: LucideIcon }

const GOALS: Option<Goal>[] = [
  { value: 'conversation', title: 'Conversation', note: 'Everyday French', icon: MessageCircle },
  { value: 'business', title: 'Business', note: 'French for work', icon: Briefcase },
]

const PLANS: Option<DailyPlan>[] = [
  { value: 'lesson-review', title: '1 lesson + review', note: 'About 45 min a day', icon: BookOpen },
  { value: 'review-on-busy-days', title: 'Review only on busy days', note: '10 cards keep your streak', icon: Repeat },
]

const LESSON_STEPS: Array<{ label: string; icon: LucideIcon }> = [
  { label: 'Learn', icon: Lightbulb },
  { label: 'Read', icon: BookOpen },
  { label: 'Listen', icon: Headphones },
  { label: 'Practise', icon: PenLine },
  { label: 'Score', icon: Trophy },
]

function Choice<T extends string>({ options, value, onChange }: { options: Option<T>[]; value: T; onChange: (value: T) => void }) {
  return (
    <div role="radiogroup" className="flex flex-col gap-3">
      {options.map((option) => {
        const active = option.value === value
        const Icon = option.icon
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={`flex min-h-16 items-center gap-3 rounded-2xl px-4 py-3 text-left ${active ? 'bg-primary-fixed shadow-[inset_0_0_0_2px_var(--color-primary)]' : 'bg-surface-container-low'}`}
          >
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${active ? 'bg-primary text-white' : 'bg-white text-on-surface-variant'}`}>
              <Icon className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-body-ui font-semibold">{option.title}</span>
              <span className="block text-sm text-on-surface-variant">{option.note}</span>
            </span>
            {active ? <Check className="size-5 shrink-0 text-primary" strokeWidth={3} /> : null}
          </button>
        )
      })}
    </div>
  )
}

export function FirstRun({ initialGoal, onDone }: { initialGoal: Goal; onDone: (choice: { goal?: Goal; plan?: DailyPlan }) => void }) {
  const [step, setStep] = useState(0)
  const [goal, setGoal] = useState<Goal>(initialGoal)
  const [plan, setPlan] = useState<DailyPlan>('lesson-review')
  const last = step === 2
  const titles = ["What's your goal?", 'Daily plan', 'How a lesson works']

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="first-run-title" className="fixed inset-0 z-[60] flex flex-col bg-white pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] pt-[max(1rem,env(safe-area-inset-top,0px))]">
      <div className="mx-auto flex w-full max-w-[520px] flex-1 flex-col px-5">
        <div className="flex min-h-11 items-center justify-between">
          <div className="flex gap-1.5" aria-label={`Step ${step + 1} of 3`}>
            {[0, 1, 2].map((index) => (
              <span key={index} className={`h-1.5 rounded-full ${index === step ? 'w-6 bg-primary' : 'w-1.5 bg-outline-variant'}`} />
            ))}
          </div>
          <button type="button" onClick={() => onDone({})} className="min-h-11 px-2 text-sm font-semibold text-on-surface-variant">
            Skip
          </button>
        </div>

        <h1 id="first-run-title" className="mt-8 text-headline-lg">{titles[step]}</h1>

        <div className="mt-6 flex-1">
          {step === 0 ? <Choice options={GOALS} value={goal} onChange={setGoal} /> : null}
          {step === 1 ? <Choice options={PLANS} value={plan} onChange={setPlan} /> : null}
          {step === 2 ? (
            <ol className="flex flex-col gap-2">
              {LESSON_STEPS.map((item, index) => {
                const Icon = item.icon
                return (
                  <li key={item.label} className="flex min-h-12 items-center gap-3 rounded-2xl bg-surface-container-low px-4 py-2">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-body-ui font-semibold">{index + 1}. {item.label}</span>
                  </li>
                )
              })}
              <li className="mt-2 text-sm text-on-surface-variant">About 35 min. Your answers save as you go.</li>
            </ol>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => (last ? onDone({ goal, plan }) : setStep((value) => value + 1))}
          className="mt-6 min-h-12 w-full rounded-2xl bg-primary text-body-ui font-semibold text-on-primary"
        >
          {last ? 'Start' : 'Next'}
        </button>
      </div>
    </div>
  )
}
