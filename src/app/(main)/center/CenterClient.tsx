'use client'

import { useEffect, useState } from 'react'
import { Flame } from 'lucide-react'
import { mergeCompletedChapterIds, readLocalDailyReadingHistory, readLocalStreak, subscribeCompletedChapters } from '@/lib/local-progress'
import { AccountMenu } from '@/components/auth/AccountMenu'
import { SaveCourseCard } from '@/components/SaveCourseCard'
import { SoundTest } from '@/components/SoundTest'
import { StatTiles } from '@/components/scorecard/Scorecard'
import { ActivityGrid, Bar, Card, LevelBadges, ModuleGrid, PractiseLink, SkillRows, WordSplit } from '@/components/progress/ProgressParts'
import { getAllLocalVocabulary } from '@/lib/local-vocab-vault'
import { completedUnitIds, UNIT_LESSONS, unitIsDone } from '@/lib/pathway/units'
import {
  activityDays,
  levelSummary,
  moduleStates,
  readReviewSessions,
  readSavedScores,
  skillScores,
  wordBuckets,
  type ActivityDay,
  type LevelSummary,
  type ModuleState,
  type SkillScore,
  type WordBuckets,
} from '@/lib/progress-stats'

type Snapshot = {
  streak: number
  lessonsDone: number
  wordsTotal: number
  level: LevelSummary
  skills: SkillScore[]
  words: WordBuckets
  modules: ModuleState[]
  activity: ActivityDay[]
}

function readSnapshot(): Snapshot {
  const completed = mergeCompletedChapterIds([])
  const unitIds = completedUnitIds(completed)
  const scores = readSavedScores()
  const vault = getAllLocalVocabulary()
  const modules = moduleStates(new Set([...completed, ...unitIds]), scores)
  return {
    streak: readLocalStreak(),
    lessonsDone: UNIT_LESSONS.filter((unit) => unitIsDone(unit, completed) || unitIds.has(unit.id)).length,
    wordsTotal: vault.length,
    level: levelSummary(modules),
    skills: skillScores(scores, 30),
    words: wordBuckets(vault),
    modules,
    activity: activityDays({
      dailyWords: readLocalDailyReadingHistory(),
      scores,
      sessions: readReviewSessions(),
      reviewedAt: vault.map((item) => item.last_reviewed_at),
    }),
  }
}

export default function CenterClient() {
  const [data, setData] = useState<Snapshot | null>(null)

  useEffect(() => {
    const refresh = () => setData(readSnapshot())
    void Promise.resolve().then(refresh)
    const unsubscribe = subscribeCompletedChapters(refresh)
    const onVisible = () => {
      if (document.visibilityState === 'visible') refresh()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      unsubscribe()
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  if (!data) {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-headline-lg text-on-surface">Progress</h1>
        <p className="text-sm text-on-surface-variant">Loading…</p>
      </div>
    )
  }

  const scored = data.skills.some((row) => row.total > 0)
  const weakest = data.skills
    .filter((row) => row.weak)
    .sort((a, b) => (a.percent ?? 0) - (b.percent ?? 0))[0]
  const activeDays = data.activity.filter((day) => day.lesson || day.review).length

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-headline-lg text-on-surface">Progress</h1>

      <section className="tactile-card space-y-4 p-5" aria-label="Level">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-headline-md">Level {data.level.current}</p>
          <p className="text-headline-md tabular-nums text-primary">{data.level.percent}%</p>
        </div>
        <Bar percent={data.level.percent} />
        <p className="-mt-1 text-xs text-on-surface-variant">
          {data.level.modulesDone} of {data.level.modulesTotal} modules done
        </p>
        <LevelBadges current={data.level.current} earned={data.level.earned} />
      </section>

      <StatTiles
        stats={[
          { icon: <Flame className="size-4 text-warning" aria-hidden />, value: String(data.streak), label: 'Day streak' },
          { value: String(data.lessonsDone), label: 'Lessons' },
          { value: String(data.wordsTotal), label: 'Words' },
        ]}
      />

      <Card title="Skills" aside="First try · 30 days">
        {scored ? (
          <>
            <SkillRows skills={data.skills} />
            {weakest && <PractiseLink skill={weakest.skill} />}
          </>
        ) : (
          <p className="text-sm text-on-surface-variant">Finish a lesson to see your scores.</p>
        )}
      </Card>

      <Card title="Words" aside="Known = 21+ days">
        {data.wordsTotal > 0 ? (
          <WordSplit words={data.words} />
        ) : (
          <p className="text-sm text-on-surface-variant">Finish a lesson. Its words land here.</p>
        )}
      </Card>

      <Card title="Modules" aside={`${data.modules.filter((module) => module.done).length} of ${data.modules.length}`}>
        <ModuleGrid modules={data.modules} />
      </Card>

      <Card title="Last 30 days" aside={`${activeDays} active ${activeDays === 1 ? 'day' : 'days'}`}>
        <ActivityGrid days={data.activity} />
      </Card>

      <section aria-label="Settings" className="space-y-2">
        <h2 className="px-1 text-headline-md">Settings</h2>
        <div className="tactile-card divide-y divide-surface-variant overflow-hidden">
          <AccountMenu variant="row" />
          <SaveCourseCard />
          <SoundTest />
        </div>
      </section>
    </div>
  )
}
