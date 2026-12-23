export type SyntaxClass = 'noun' | 'verb' | 'adj' | 'none'

export type WordToken = {
  id: string
  text: string
  syntax: SyntaxClass
  lemmaId?: string
  silentTail?: string
  liaisonAfter?: boolean
}

export type ReadingParagraph = {
  tokens: WordToken[]
  /** When true, render as a bullet list item (grouped with neighbors). */
  listItem?: boolean
  /** A spoken line in a story ("— Bonjour !"), shown on its own line, close to its neighbours. */
  speech?: boolean
  /** Narration that introduces speech ("Marie dit :"); kept close to the lines that follow. */
  leadsSpeech?: boolean
  /** Lines split out of one story paragraph share this number (used by content checks). */
  story?: number
}

import type { LessonExercise } from '@/lib/exercises/types'

export type { ExerciseAnswer, ExerciseSource, LessonExercise } from '@/lib/exercises/types'

export type ConversationLine = {
  speaker: string
  text: string
  /** English meaning, hidden until the learner asks for it. */
  en?: string
  tokens?: WordToken[]
}

/** One word or phrase in the brief: French, English meaning, optional note and dictionary id. */
export type BriefWord = { fr: string; en: string; note?: string; lemmaId?: string }

/** The brief as short steps (shown one card per screen). `body` keeps the same content as text. */
export type BriefStep =
  | { kind: 'goal'; text: string }
  | { kind: 'words'; group: string; items: BriefWord[] }
  | { kind: 'chunks'; items: BriefWord[] }
  | { kind: 'pattern'; title: string; lines: string[] }
  | { kind: 'traps'; items: string[] }

export type LessonContent = {
  /** The words this lesson teaches (hand-written units). Review queues these, not every word read. */
  coreLemmaIds?: string[]
  brief?: {
    title: string
    body: string
    ruleSlugs: string[]
    /** Structured copy of the body (hand-written units). Older lessons are split from `body`. */
    steps?: BriefStep[]
  }
  reading?: ReadingParagraph[]
  conversation?: {
    title: string
    setting: string
    lines: ConversationLine[]
  }
  exercises?: LessonExercise[]
  wordCount?: number
}

export type VocabularyWord = {
  id: string
  word: string
  base_translation: string
  /** Additional senses beyond the primary translation. */
  meanings?: string[]
  /** Short usage example shown in the dictionary popup. */
  example?: { french: string; english: string }
  part_of_speech: string | null
  gender: string | null
  register: string
  ipa_pronunciation: string | null
  is_idiom: boolean
  is_slang: boolean
  idiom_explanation: string | null
}

export type VerbConjugation = {
  id: string
  vocab_id: string
  tense: string
  pronoun: string
  form: string
  order_index: number
}

export type { GrammarRule, GrammarRuleDocument, GrammarRuleSummary } from '@/lib/rules/types'

export function hasLessonContent(content: unknown): content is LessonContent {
  if (!content || typeof content !== 'object') return false
  const lesson = content as LessonContent
  return Boolean(lesson.brief && lesson.reading?.length && lesson.exercises?.length)
}
