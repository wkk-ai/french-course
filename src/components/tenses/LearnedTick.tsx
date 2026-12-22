'use client'

import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { mergeCompletedChapterIds, subscribeCompletedChapters } from '@/lib/local-progress'
import { completedUnitIds, UNIT_BY_ID } from '@/lib/pathway/units'
import { moduleStates, readSavedScores } from '@/lib/progress-stats'
import { TENSE_TAUGHT_IN } from '@/lib/tenses/learned'

/** Learned = the module that teaches this tense is passed (check passed, or all its lessons done). */
function isLearned(slug: string): boolean {
  const unit = UNIT_BY_ID.get(TENSE_TAUGHT_IN[slug] ?? '')
  if (!unit) return false
  const completed = mergeCompletedChapterIds([])
  const done = new Set([...completed, ...completedUnitIds(completed)])
  return moduleStates(done, readSavedScores()).some((module) => module.id === unit.moduleId && module.done)
}

/** Small green tick once the tense's module is passed. */
export function LearnedTick({ slug, className = 'size-4' }: { slug: string; className?: string }) {
  const [learned, setLearned] = useState(false)
  useEffect(() => {
    const refresh = () => setLearned(isLearned(slug))
    void Promise.resolve().then(refresh)
    return subscribeCompletedChapters(refresh)
  }, [slug])
  if (!learned) return null
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full bg-success text-white ${className}`} aria-label="Learned" title="Learned">
      <Check className="size-[70%]" strokeWidth={3} aria-hidden />
    </span>
  )
}
