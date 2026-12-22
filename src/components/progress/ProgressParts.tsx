import Link from 'next/link'
import { Check } from 'lucide-react'
import { scoreTone } from '@/components/scorecard/Scorecard'
import type { ActivityDay, ModuleState, SkillScore, WordBuckets } from '@/lib/progress-stats'
import { STAGES } from '@/lib/progress-stats'

export function Bar({ percent, className }: { percent: number; className?: string }) {
  return (
    <span className="block h-2 overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
      <span className={`block h-full rounded-full ${className ?? 'bg-primary'}`} style={{ width: `${Math.max(0, Math.min(100, percent))}%` }} />
    </span>
  )
}

export function LevelBadges({ current, earned }: { current: string; earned: string[] }) {
  return (
    <ul className="flex gap-1.5" aria-label="Levels">
      {STAGES.map((stage) => {
        const won = earned.includes(stage)
        const now = stage === current && !won
        return (
          <li
            key={stage}
            className={`flex h-8 flex-1 items-center justify-center gap-1 rounded-full text-xs font-bold ${
              won ? 'bg-success text-white' : now ? 'bg-primary-fixed text-on-primary-fixed ring-1 ring-primary' : 'bg-surface-container text-outline'
            }`}
            aria-label={`${stage}${won ? ' complete' : now ? ' in progress' : ''}`}
          >
            {won && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
            {stage}
          </li>
        )
      })}
    </ul>
  )
}

export function SkillRows({ skills }: { skills: SkillScore[] }) {
  return (
    <ul className="-mx-2 space-y-1">
      {skills.map((row) => {
        const tone = row.percent === null ? null : scoreTone(row.percent)
        const inner = (
          <>
            <span className="w-[72px] shrink-0 font-semibold">{row.skill}</span>
            <span className="flex-1">
              <Bar percent={row.percent ?? 0} className={tone?.bar} />
            </span>
            <span className="w-10 shrink-0 text-right tabular-nums text-on-surface-variant">{row.percent === null ? '–' : `${row.percent}%`}</span>
            <span className="w-12 shrink-0 text-right">
              {row.weak && <span className="rounded-full bg-warning/15 px-2 py-0.5 text-[11px] font-bold text-[#9A5A00]">Weak</span>}
            </span>
          </>
        )
        const rowClass = 'flex min-h-10 items-center gap-3 rounded-xl px-2 text-sm'
        return (
          <li key={row.skill}>
            {row.total > 0 ? (
              <Link
                href={`/review/?skill=${row.skill}`}
                className={`${rowClass} active:bg-surface-container`}
                aria-label={`${row.skill}: ${row.percent}% first try${row.weak ? ', weak' : ''}. Practise ${row.skill}`}
              >
                {inner}
              </Link>
            ) : (
              <div className={rowClass} aria-label={`${row.skill}: no answers yet`}>{inner}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function WordSplit({ words }: { words: WordBuckets }) {
  const total = words.fresh + words.learning + words.known
  const parts = [
    { key: 'New', value: words.fresh, color: 'bg-outline-variant', text: 'text-on-surface-variant' },
    { key: 'Learning', value: words.learning, color: 'bg-primary', text: 'text-primary' },
    { key: 'Known', value: words.known, color: 'bg-success', text: 'text-tertiary' },
  ]
  return (
    <div className="space-y-3">
      <span className="flex h-2 overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
        {total > 0 && parts.map((part) => <span key={part.key} className={part.color} style={{ width: `${(part.value / total) * 100}%` }} />)}
      </span>
      <div className="grid grid-cols-3 gap-2">
        {parts.map((part) => (
          <div key={part.key} className="rounded-2xl bg-surface-container-low px-2 py-3 text-center">
            <p className={`text-lg font-bold leading-6 tabular-nums ${part.text}`}>{part.value}</p>
            <p className="mt-0.5 text-xs text-on-surface-variant">{part.key}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function moduleChipClass(module: ModuleState) {
  if (module.done) return 'bg-success text-white'
  if (module.unitsDone > 0) return 'bg-primary-fixed text-on-primary-fixed ring-1 ring-primary'
  return 'bg-surface-container text-on-surface-variant'
}

export function ModuleGrid({ modules }: { modules: ModuleState[] }) {
  return (
    <div className="space-y-3">
      {STAGES.map((stage) => {
        const list = modules.filter((module) => module.cefr === stage)
        if (!list.length) return null
        return (
          <div key={stage} className="flex items-start gap-3">
            <span className="w-7 shrink-0 pt-2 text-xs font-bold text-on-surface-variant">{stage}</span>
            <ul className="grid flex-1 grid-cols-6 gap-1.5">
              {list.map((module) => {
                const sub = module.checkPercent !== null ? `${module.checkPercent}%` : module.done ? '' : module.unitsDone > 0 ? `${module.unitsDone}/${module.unitsTotal}` : ''
                return (
                  <li
                    key={module.id}
                    className={`flex h-11 flex-col items-center justify-center rounded-xl leading-none ${moduleChipClass(module)}`}
                    aria-label={`Module ${module.order}: ${module.done ? 'done' : `${module.unitsDone} of ${module.unitsTotal} lessons`}${module.checkPercent !== null ? `, check ${module.checkPercent}%` : ''}`}
                  >
                    <span className="flex items-center gap-0.5 text-sm font-bold tabular-nums">
                      {module.done && module.checkPercent === null && <Check className="size-3" strokeWidth={3} aria-hidden />}
                      {module.order}
                    </span>
                    {sub && <span className="mt-0.5 text-[10px] font-semibold tabular-nums opacity-80">{sub}</span>}
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

const WEEKDAY = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

export function ActivityGrid({ days }: { days: ActivityDay[] }) {
  return (
    <div className="space-y-3">
      <ul className="grid grid-cols-10 gap-1.5" aria-label="Last 30 days">
        {days.map((day, index) => {
          const both = day.lesson && day.review
          const one = day.lesson || day.review
          const today = index === days.length - 1
          const label = new Date(`${day.date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
          return (
            <li
              key={day.date}
              title={`${label}: ${both ? 'lesson + review' : day.lesson ? 'lesson' : day.review ? 'review' : 'nothing'}`}
              aria-label={`${label}${today ? ' (today)' : ''}: ${both ? 'lesson and review' : day.lesson ? 'lesson' : day.review ? 'review' : 'no activity'}`}
              className={`flex aspect-square items-center justify-center rounded-md text-[10px] font-semibold ${
                both ? 'bg-success text-white' : one ? 'bg-success/35 text-tertiary' : 'bg-surface-container-high text-outline'
              } ${today ? 'ring-2 ring-primary ring-offset-1' : ''}`}
            >
              {WEEKDAY[new Date(`${day.date}T12:00:00`).getDay()]}
            </li>
          )
        })}
      </ul>
      <div className="flex items-center gap-4 text-xs text-on-surface-variant">
        <span className="flex items-center gap-1.5"><span className="size-3 rounded-sm bg-success/35" />Lesson or review</span>
        <span className="flex items-center gap-1.5"><span className="size-3 rounded-sm bg-success" />Both</span>
      </div>
    </div>
  )
}

export function Card({ title, aside, children }: { title: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="tactile-card space-y-4 p-5" aria-label={title}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-headline-md">{title}</h2>
        {aside && <span className="text-xs text-on-surface-variant">{aside}</span>}
      </div>
      {children}
    </section>
  )
}

export function PractiseLink({ skill }: { skill: string }) {
  return (
    <Link href={`/review/?skill=${skill}`} className="tactile-button flex min-h-11 w-full items-center justify-center bg-surface-container-low text-sm text-on-surface">
      Practise {skill}
    </Link>
  )
}
