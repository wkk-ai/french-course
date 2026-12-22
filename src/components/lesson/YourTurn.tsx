'use client'

import { useState } from 'react'
import { ChevronRight, Mic } from 'lucide-react'
import { SpeakButton, speakFrench } from '@/components/SpeakButton'
import { pickTurnLines } from '@/lib/lesson-steps'

type Line = { speaker: string; text: string }

export { pickTurnLines }

/** Self-rated speaking: read the cue, say the reply aloud, show it, rate yourself. */
export function YourTurn({
  lines,
  turns,
  onRate,
  onBack,
  onDone,
}: {
  lines: Line[]
  turns: number[]
  onRate: (lineIndex: number, ok: boolean) => void
  onBack: () => void
  onDone: (said: number, total: number) => void
}) {
  const [at, setAt] = useState(0)
  const [shown, setShown] = useState(false)
  const [results, setResults] = useState<Record<number, boolean>>({})
  const done = at >= turns.length
  const said = Object.values(results).filter(Boolean).length

  const rate = (ok: boolean) => {
    const lineIndex = turns[at]
    setResults((current) => ({ ...current, [lineIndex]: ok }))
    onRate(lineIndex, ok)
    setShown(false)
    setAt(at + 1)
    window.scrollTo({ top: 0 })
  }

  const bar = 'fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[680px] gap-3 bg-white/95 px-5 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-xl'

  if (done) {
    return (
      <section className="mt-6">
        <div className="tactile-card p-6 text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary-fixed text-primary">
            <Mic className="size-7" />
          </span>
          <p className="mt-4 text-[28px] font-bold leading-none">
            {said}/{turns.length}
          </p>
          <p className="mt-2 text-sm text-on-surface-variant">{said === turns.length ? 'All lines said.' : 'Lines marked "Not yet" go to Review.'}</p>
        </div>
        <div className={bar}>
          <button
            type="button"
            onClick={() => onDone(said, turns.length)}
            className="tactile-button flex min-h-14 flex-1 items-center justify-center gap-2 bg-primary text-body-ui text-on-primary"
          >
            Practice <ChevronRight className="size-5" />
          </button>
        </div>
      </section>
    )
  }

  const lineIndex = turns[at]
  const line = lines[lineIndex]
  const cue = lines[lineIndex - 1]

  return (
    <section className="mt-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-primary">
          <Mic className="size-5" />
          <p className="text-label-caps">Your turn</p>
        </div>
        <span className="text-sm text-on-surface-variant">{at + 1} of {turns.length}</span>
      </div>
      {cue && (
        <article className="mr-8 rounded-xl bg-surface-container-low p-4 pr-2">
          <div className="flex items-start gap-1">
            <div className="min-w-0 flex-1">
              <p className="text-label-caps text-primary">{cue.speaker}</p>
              <p lang="fr" className="mt-2 text-body-reading">{cue.text}</p>
            </div>
            <SpeakButton text={cue.text} />
          </div>
        </article>
      )}
      <article className="ml-8 rounded-xl bg-primary-fixed/60 p-4 pr-2">
        <div className="flex items-start gap-1">
          <div className="min-w-0 flex-1">
            <p className="text-label-caps text-primary">You, as {line.speaker}</p>
            {shown ? (
              <p lang="fr" className="mt-2 text-body-reading">{line.text}</p>
            ) : (
              <p className="mt-2 text-body-ui text-on-surface-variant">Say the reply aloud.</p>
            )}
          </div>
          {shown && <SpeakButton text={line.text} />}
        </div>
      </article>

      <div className={bar}>
        {shown ? (
          <>
            <button type="button" onClick={() => rate(false)} className="tactile-button min-h-14 flex-1 bg-surface-container-low text-body-ui text-on-surface">
              Not yet
            </button>
            <button type="button" onClick={() => rate(true)} className="tactile-button min-h-14 flex-1 bg-success text-body-ui text-white">
              Got it
            </button>
          </>
        ) : (
          <>
            <button type="button" onClick={at === 0 ? onBack : () => setAt(at - 1)} className="tactile-button min-h-14 flex-1 bg-surface-container-low text-body-ui text-on-surface">
              Back
            </button>
            <button
              type="button"
              onClick={() => {
                setShown(true)
                speakFrench(line.text)
              }}
              className="tactile-button min-h-14 flex-[2] bg-primary text-body-ui text-on-primary"
            >
              Show answer
            </button>
          </>
        )}
      </div>
    </section>
  )
}
