/**
 * The brief as short step cards: goal, words (6 per card), phrases, one card per grammar section,
 * traps, then a 3-question quick check. Hand-written units send `brief.steps`; older lessons are
 * split from the markdown `brief.body`.
 */
import type { BriefStep, BriefWord, LessonContent } from '@/lib/course'

export const WORDS_PER_CARD = 6

export type WordPiece = { group: string; items: BriefWord[] }

export type BriefCard =
  | { kind: 'goal'; text: string; wordTotal: number; patternTotal: number }
  | { kind: 'words'; pieces: WordPiece[]; seen: number; total: number }
  | { kind: 'chunks'; items: BriefWord[] }
  | { kind: 'pattern'; title: string; lines: string[] }
  | { kind: 'traps'; items: string[] }
  | { kind: 'check' }

const HEADING = /^\*\*\d+\.\s*(.+?)\*\*\s*$/
const GOAL_PREFIX = /^(What you will be able to do|What this lesson is for)\s*:\s*/i

function stripMarks(text: string): string {
  return text.replace(/\*\*?([^*]+)\*\*?/g, '$1').trim()
}

function parseWordLine(line: string): BriefWord | null {
  const match = line.match(/^\s*-\s+(.+?)\s+=\s+(.+)$/)
  if (!match) return null
  const fr = stripMarks(match[1])
  const en = stripMarks(match[2])
  if (!fr || !en) return null
  return { fr, en }
}

/** Split the markdown brief (`**1. Title**` sections) into steps. */
export function parseBriefBody(body: string): BriefStep[] {
  const lines = body.split('\n')
  const steps: BriefStep[] = []
  let index = 0
  const intro: string[] = []
  while (index < lines.length && !HEADING.test(lines[index].trim())) {
    if (lines[index].trim()) intro.push(lines[index].trim())
    index += 1
  }
  if (intro.length) steps.push({ kind: 'goal', text: intro[0].replace(GOAL_PREFIX, '') })

  while (index < lines.length) {
    const title = lines[index].trim().match(HEADING)?.[1] ?? ''
    index += 1
    const content: string[] = []
    while (index < lines.length && !HEADING.test(lines[index].trim())) {
      if (lines[index].trim()) content.push(lines[index].trim())
      index += 1
    }
    if (/how to do this lesson/i.test(title)) continue
    if (/words to learn/i.test(title)) {
      let group = 'Words'
      let items: BriefWord[] = []
      const flush = () => {
        if (items.length) steps.push({ kind: 'words', group, items })
        items = []
      }
      for (const line of content) {
        const word = parseWordLine(line)
        if (word) items.push(word)
        else if (!line.startsWith('-') && line.endsWith(':')) {
          flush()
          group = line.slice(0, -1).trim()
        }
      }
      flush()
      continue
    }
    if (/useful phrases|useful chunks/i.test(title)) {
      const items = content.map(parseWordLine).filter((word): word is BriefWord => Boolean(word))
      if (items.length) steps.push({ kind: 'chunks', items })
      continue
    }
    if (/trap/i.test(title)) {
      const items = content.map((line) => line.replace(/^-\s+/, ''))
      if (items.length) steps.push({ kind: 'traps', items })
      continue
    }
    if (content.length) steps.push({ kind: 'pattern', title: stripMarks(title), lines: content })
  }
  return steps
}

export function briefStepsOf(content: LessonContent): BriefStep[] {
  if (!content.brief) return []
  if (content.brief.steps?.length) return content.brief.steps
  return parseBriefBody(content.brief.body)
}

/** Split n items into near-equal pieces of at most `size` (7 → 4 + 3, not 6 + 1). */
function balanced<T>(items: T[], size: number): T[][] {
  if (!items.length) return []
  const count = Math.ceil(items.length / size)
  const per = Math.ceil(items.length / count)
  const out: T[][] = []
  for (let i = 0; i < items.length; i += per) out.push(items.slice(i, i + per))
  return out
}

export function briefCards(steps: BriefStep[]): BriefCard[] {
  const words = steps.flatMap((step) => (step.kind === 'words' ? step.items : []))
  const wordTotal = words.length
  const patternTotal = steps.filter((step) => step.kind === 'pattern').length
  const cards: BriefCard[] = []
  const goal = steps.find((step) => step.kind === 'goal')
  cards.push({ kind: 'goal', text: goal?.kind === 'goal' ? goal.text : '', wordTotal, patternTotal })

  // Small groups share a card; big groups are split evenly.
  let seen = 0
  let current: WordPiece[] = []
  let currentSize = 0
  const flush = () => {
    if (!current.length) return
    seen += currentSize
    cards.push({ kind: 'words', pieces: current, seen, total: wordTotal })
    current = []
    currentSize = 0
  }
  for (const step of steps) {
    if (step.kind !== 'words') continue
    for (const piece of balanced(step.items, WORDS_PER_CARD)) {
      if (currentSize + piece.length > WORDS_PER_CARD) flush()
      current.push({ group: step.group, items: piece })
      currentSize += piece.length
    }
  }
  flush()

  for (const step of steps) {
    if (step.kind === 'chunks') for (const items of balanced(step.items, WORDS_PER_CARD)) cards.push({ kind: 'chunks', items })
  }
  for (const step of steps) if (step.kind === 'pattern') cards.push({ kind: 'pattern', title: step.title, lines: step.lines })
  for (const step of steps) if (step.kind === 'traps') cards.push({ kind: 'traps', items: step.items })
  if (words.length >= 4) cards.push({ kind: 'check' })
  return cards
}

function hash(text: string): number {
  let h = 2166136261
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return h >>> 0
}

export type QuickQuestion = { word: BriefWord; options: string[]; answer: number }

/** Three FR → EN questions from the lesson words, stable for a given lesson. */
export function quickCheck(steps: BriefStep[], seed: string, count = 3): QuickQuestion[] {
  const words = steps.flatMap((step) => (step.kind === 'words' ? step.items : []))
  const seenEn = new Set<string>()
  const pool = words.filter((word) => {
    const key = word.en.toLowerCase()
    if (seenEn.has(key) || word.en.length > 48) return false
    seenEn.add(key)
    return true
  })
  if (pool.length < 4) return []
  const order = [...pool].sort((a, b) => hash(seed + a.fr) - hash(seed + b.fr))
  return order.slice(0, count).map((word) => {
    const wrong = order
      .filter((other) => other !== word)
      .sort((a, b) => hash(word.fr + a.fr) - hash(word.fr + b.fr))
      .slice(0, 3)
      .map((other) => other.en)
    const answer = hash(seed + word.fr + 'answer') % (wrong.length + 1)
    const options = [...wrong]
    options.splice(answer, 0, word.en)
    return { word, options, answer }
  })
}

type TurnLine = { speaker: string; text: string }

/**
 * Lines the learner says: the replies of one speaker (the one who answers first), spread over the
 * dialogue, at most `max`. Each one has the line before it as the cue.
 */
export function pickTurnLines(lines: TurnLine[], max = 5): number[] {
  if (lines.length < 2) return []
  const spread = <T,>(items: T[], count: number) =>
    items.length <= count ? items : Array.from({ length: count }, (_, i) => items[Math.floor((i * items.length) / count)])
  const role = lines[1].speaker
  const indexed = lines.map((line, index) => ({ line, index })).filter(({ line, index }) => index > 0 && line.text.trim())
  const mine = indexed.filter(({ line }) => line.speaker === role)
  // Not enough lines for one role: fill with other speakers' replies, spread over the dialogue.
  const picked = mine.length >= max ? spread(mine, max) : [...mine, ...spread(indexed.filter(({ line }) => line.speaker !== role), max - mine.length)]
  return picked.map(({ index }) => index).sort((a, b) => a - b)
}
