import type { ReactNode } from 'react'
import { Flame } from 'lucide-react'
import { percentOf, type SkillTally } from '@/lib/scorecard'

/** Bar / ring colour: green 80%+, blue 60–79%, amber below. */
export function scoreTone(percent: number): { bar: string; stroke: string } {
  if (percent >= 80) return { bar: 'bg-success', stroke: 'var(--color-success)' }
  if (percent >= 60) return { bar: 'bg-primary', stroke: 'var(--color-primary)' }
  return { bar: 'bg-warning', stroke: 'var(--color-warning)' }
}

export function ScoreRing({ right, total, caption, size = 128 }: { right: number; total: number; caption?: string; size?: number }) {
  const percent = percentOf(right, total)
  const stroke = 10
  const radius = (size - stroke) / 2
  const length = 2 * Math.PI * radius
  const tone = scoreTone(percent)
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`${right} of ${total}${caption ? ` ${caption}` : ''}, ${percent}%`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--color-surface-container-high)" strokeWidth={stroke} />
        {percent > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={tone.stroke}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={length}
            strokeDashoffset={length * (1 - percent / 100)}
          />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-[28px] font-bold leading-none tracking-tight tabular-nums">
          {right}
          <span className="text-on-surface-variant">/{total}</span>
        </p>
        {caption && <p className="mt-1 text-xs text-on-surface-variant">{caption}</p>}
      </div>
    </div>
  )
}

export function ScoreBar({ label, right, total }: { label: string; right: number; total: number }) {
  const percent = percentOf(right, total)
  const tone = scoreTone(percent)
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-[72px] shrink-0 font-semibold">{label}</span>
      <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
        <span className={`block h-full rounded-full ${tone.bar}`} style={{ width: `${percent}%` }} />
      </span>
      <span className="w-11 shrink-0 text-right tabular-nums text-on-surface-variant">
        {right}/{total}
      </span>
    </div>
  )
}

export function SkillBars({ skills }: { skills: SkillTally[] }) {
  if (!skills.length) return null
  return (
    <div className="space-y-2.5">
      {skills.map((row) => (
        <ScoreBar key={row.skill} label={row.skill} right={row.right} total={row.total} />
      ))}
    </div>
  )
}

export type ScoreStat = { icon?: ReactNode; value: string; label: string }

export function StatTiles({ stats }: { stats: ScoreStat[] }) {
  if (!stats.length) return null
  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-2xl bg-surface-container-low px-2 py-3 text-center">
          <p className="flex items-center justify-center gap-1 text-lg font-bold leading-6 tabular-nums">
            {stat.icon}
            {stat.value}
          </p>
          <p className="mt-0.5 text-xs text-on-surface-variant">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}

/** One-time streak milestone line (7 / 30 / 100 days). */
export function StreakMoment({ days }: { days: number }) {
  return (
    <p role="status" className="flex items-center gap-2 self-start rounded-full bg-warning/15 py-1.5 pl-1.5 pr-4 text-body-ui font-bold text-on-surface">
      <span className="flex size-7 items-center justify-center rounded-full bg-warning text-white">
        <Flame className="size-4 fill-white" aria-hidden />
      </span>
      {days}-day streak
    </p>
  )
}

/**
 * One result screen: ring with the first-try score, bars by skill, optional rows
 * (e.g. one per unit in a module check), short stat tiles and the action buttons as children.
 */
export function Scorecard({
  eyebrow,
  title,
  right,
  total,
  caption = 'first try',
  verdict,
  skills = [],
  stats = [],
  rows = [],
  milestone,
  children,
}: {
  eyebrow?: string
  title: string
  right: number
  total: number
  caption?: string
  verdict?: { text: string; tone: 'pass' | 'fail' | 'neutral' }
  skills?: SkillTally[]
  stats?: ScoreStat[]
  rows?: { label: string; value: string }[]
  /** Streak milestone reached now (shown once, see claimStreakMilestone). */
  milestone?: number | null
  children?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-4">
      {milestone ? <StreakMoment days={milestone} /> : null}
      <div className="flex items-center gap-5">
        <ScoreRing right={right} total={total} caption={caption} size={112} />
        <div className="min-w-0">
          {eyebrow && <p className="text-sm text-on-surface-variant">{eyebrow}</p>}
          <h1 className="text-headline-lg">{title}</h1>
          {verdict && (
            <p
              className={`mt-2 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                verdict.tone === 'pass'
                  ? 'bg-success/15 text-tertiary'
                  : verdict.tone === 'fail'
                    ? 'bg-error-container text-on-error-container'
                    : 'bg-surface-container-high text-on-surface'
              }`}
            >
              {verdict.text}
            </p>
          )}
        </div>
      </div>
      {skills.length > 0 && (
        <section className="tactile-card p-4" aria-label="Results by skill">
          <SkillBars skills={skills} />
        </section>
      )}
      {rows.length > 0 && (
        <section className="tactile-card divide-y divide-surface-variant px-4 py-1">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between py-2.5 text-sm">
              <span>{row.label}</span>
              <span className="font-semibold tabular-nums">{row.value}</span>
            </div>
          ))}
        </section>
      )}
      <StatTiles stats={stats} />
      {children && <div className="flex flex-col gap-3">{children}</div>}
    </div>
  )
}
