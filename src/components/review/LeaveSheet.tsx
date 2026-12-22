'use client'

/** Bottom sheet instead of window.confirm (no native iOS dialog). */
export function LeaveSheet({ open, onStay, onLeave, note = 'Your answers are saved.' }: { open: boolean; onStay: () => void; onLeave: () => void; note?: string }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/30" onClick={onStay}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="leave-title"
        className="w-full max-w-[680px] rounded-t-[24px] bg-white px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] pt-5 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <p id="leave-title" className="text-headline-md">Leave?</p>
        <p className="mt-1 text-sm text-on-surface-variant">{note}</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" onClick={onStay} className="tactile-button min-h-12 bg-surface-container-low text-on-surface">Stay</button>
          <button type="button" onClick={onLeave} className="tactile-button min-h-12 bg-primary text-on-primary">Leave</button>
        </div>
      </div>
    </div>
  )
}
