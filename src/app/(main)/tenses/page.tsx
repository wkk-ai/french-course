import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { GrammarTabs } from '@/components/GrammarTabs'
import { LearnedTick } from '@/components/tenses/LearnedTick'
import { TENSE_GOALS, type TenseGoal } from '@/lib/tenses/guide'

export const metadata = { title: 'Grammar · L’Art du Français' }

/** The French name of each page, as a learner would look it up. */
const NAME: Record<string, string> = {
  now: 'Présent',
  recent: 'Venir de · En train de',
  'while-doing': 'Gérondif',
  commands: 'Impératif',
  'past-done': 'Passé composé',
  'past-background': 'Imparfait',
  'past-before': 'Plus-que-parfait',
  plans: 'Futur proche',
  future: 'Futur simple',
  'will-have': 'Futur antérieur',
  polite: 'Conditionnel',
  if: 'Si (if)',
  'must-want': 'Subjonctif',
  'would-have': 'Conditionnel passé',
  'as-if': 'Comme si',
  'must-past': 'Subjonctif passé',
  'books-only': 'Passé simple',
}

/** Before / Now / Later: the six tenses for everyday conversation (approved Tenses artboard). */
const TIMELINE: Array<{ label: string; align: 'left' | 'center' | 'right'; items: Array<{ slug: string; name: string }> }> = [
  { label: 'Before', align: 'left', items: [{ slug: 'past-done', name: 'Passé composé' }, { slug: 'past-background', name: 'Imparfait' }] },
  { label: 'Now', align: 'center', items: [{ slug: 'now', name: 'Présent' }, { slug: 'recent', name: 'Venir de' }] },
  { label: 'Later', align: 'right', items: [{ slug: 'plans', name: 'Futur proche' }, { slug: 'future', name: 'Futur simple' }] },
]

const ALIGN = { left: 'text-left justify-start', center: 'text-center justify-center', right: 'text-right justify-end' }

/** "I want to…" cards: one goal, one French example with its English. */
const WANTS: Array<{ slug: string; tag: string; title: string; fr: string; en: string; tint: string; ink: string }> = [
  { slug: 'now', tag: 'NOW', title: 'Talk about now', fr: 'Je travaille à Paris.', en: 'I work in Paris.', tint: '#E4EBFF', ink: '#1A3BA8' },
  { slug: 'plans', tag: 'NEXT', title: 'Say my plans', fr: 'Je vais partir demain.', en: "I'm going to leave tomorrow.", tint: '#E3F4EC', ink: '#13693A' },
  { slug: 'past-done', tag: 'PAST', title: 'Say what happened', fr: 'J’ai envoyé le contrat.', en: 'I sent the contract.', tint: '#FCEBDD', ink: '#9A3A0A' },
  { slug: 'polite', tag: 'POL', title: 'Ask politely', fr: 'Je voudrais un café.', en: 'I would like a coffee.', tint: '#F1E6FB', ink: '#6B2BA3' },
]

type Group = { id: string; title: string; color: string; slugs: string[] }

/** Full list, ordered by what you need first to hold a conversation. */
const GROUPS: Group[] = [
  { id: 'now', title: 'Now', color: '#2450D6', slugs: ['now', 'recent', 'commands', 'while-doing'] },
  { id: 'past', title: 'Past', color: '#B4530F', slugs: ['past-done', 'past-background', 'past-before'] },
  { id: 'future', title: 'Future', color: '#13814A', slugs: ['plans', 'future', 'will-have'] },
  { id: 'polite', title: 'Polite, if & wishes', color: '#7A35B8', slugs: ['polite', 'if', 'must-want', 'would-have', 'as-if', 'must-past'] },
  { id: 'books', title: 'Only in books', color: '#5B5B66', slugs: ['books-only'] },
]

function GoalRow({ goal, group }: { goal: TenseGoal; group: Group }) {
  const later = goal.level !== 'Core'
  return (
    <li>
      <Link href={`/tenses/${goal.slug}/`} className="flex min-h-[56px] items-center gap-3 px-4 py-2.5 active:bg-surface-container">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ background: later ? 'var(--color-outline-variant)' : group.color }} />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 text-body-ui font-bold text-on-surface">
            {NAME[goal.slug] ?? goal.timeline.label}
            <LearnedTick slug={goal.slug} />
          </span>
          <span className="block text-sm text-on-surface-variant">{goal.title}</span>
        </span>
        {later && <span className="shrink-0 rounded-full bg-surface-container px-2 py-0.5 text-[11px] font-semibold text-on-surface-variant">Later</span>}
        <ChevronRight className="size-5 shrink-0 text-outline" aria-hidden />
      </Link>
    </li>
  )
}

export default function TensesHub() {
  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-headline-lg">Grammar</h1>
      <GrammarTabs active="tenses" />

      <section aria-label="Timeline" className="flex flex-col gap-3.5 rounded-[20px] bg-surface-container-low px-4 pb-4 pt-[18px]">
        <div className="relative h-[22px]" aria-hidden="true">
          <span className="absolute inset-x-1.5 top-[10px] h-0.5 bg-outline-variant" />
          <span className="absolute left-0 top-1 size-3.5 rounded-full bg-white shadow-[inset_0_0_0_3px_var(--color-outline)]" />
          <span className="absolute left-[calc(50%-7px)] top-1 size-3.5 rounded-full bg-primary" />
          <span className="absolute right-0 top-1 size-3.5 rounded-full bg-white shadow-[inset_0_0_0_3px_var(--color-outline)]" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {TIMELINE.map((column) => (
            <div key={column.label} className="flex flex-col gap-1.5">
              <p className={`text-xs font-semibold ${ALIGN[column.align]} ${column.label === 'Now' ? 'text-primary' : 'text-on-surface-variant'}`}>
                {column.label}
              </p>
              {column.items.map((item, index) => {
                const hero = column.label === 'Now' && index === 0
                return (
                  <Link
                    key={item.slug}
                    href={`/tenses/${item.slug}/`}
                    className={`flex min-h-11 items-center gap-1 rounded-[10px] p-2 text-[13px] font-semibold leading-tight ${ALIGN[column.align]} ${
                      hero ? 'bg-primary text-on-primary' : 'bg-white text-on-surface'
                    }`}
                  >
                    {item.name}
                    <LearnedTick slug={item.slug} className="size-3.5" />
                  </Link>
                )
              })}
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="want-title" className="flex flex-col">
        <h2 id="want-title" className="mb-1 text-[17px] font-bold">I want to…</h2>
        <ul className="divide-y divide-surface-variant">
          {WANTS.map((want) => (
            <li key={want.tag}>
              <Link href={`/tenses/${want.slug}/`} className="flex min-h-11 items-center gap-3.5 py-2.5 active:bg-surface-container-low">
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-xl text-[13px] font-bold"
                  style={{ background: want.tint, color: want.ink }}
                >
                  {want.tag}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[15px] font-semibold">{want.title}</span>
                  <span className="font-reading text-[15px] text-on-surface" lang="fr">{want.fr}</span>
                  <span className="text-xs text-on-surface-variant">{want.en}</span>
                </span>
                <ChevronRight className="size-[18px] shrink-0 text-outline" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-title" className="flex flex-col gap-4">
        <h2 id="all-title" className="text-[17px] font-bold">All tenses</h2>
        {GROUPS.map((group) => {
          const goals = group.slugs.map((slug) => TENSE_GOALS.find((goal) => goal.slug === slug)).filter((goal): goal is TenseGoal => Boolean(goal))
          return (
            <div key={group.id} id={group.id} className="scroll-mt-6">
              <h3 className="mb-1.5 px-1 text-sm font-bold" style={{ color: group.color }}>{group.title}</h3>
              <ul className="divide-y divide-surface-variant overflow-hidden rounded-[20px] bg-surface-container-low">
                {goals.map((goal) => <GoalRow key={goal.slug} goal={goal} group={group} />)}
              </ul>
            </div>
          )
        })}
      </section>
    </div>
  )
}
