import type { VocabularyWord } from '@/lib/course'
import { MODULE1_VOCABULARY } from '@/lib/module1-content'
import { PHASE1_VOCABULARY } from '@/lib/phase1/vocabulary'
import { LATER_VOCABULARY } from '@/lib/pathway/vocabulary-later'
import { CORE_EXTRA_VOCABULARY } from '@/lib/pathway/vocabulary-core-extra'
import { TAP_FILL_VOCABULARY } from '@/lib/pathway/vocabulary-tap-fill'
import { PROPER_NAME_VOCABULARY } from '@/lib/pathway/vocabulary-proper-names'
import { TENSES_VOCABULARY } from '@/lib/tenses/vocabulary-tenses'
import { UNIT_VOCABULARY } from '@/lib/units/index.generated'

/** Collapse duplicate lemma surfaces; keep first (earlier bank wins). Letters keep case. */
export function dedupeVocabularySurfaces(words: VocabularyWord[]): VocabularyWord[] {
  const seen = new Set<string>()
  const out: VocabularyWord[] = []
  for (const word of words) {
    const key =
      [...word.word].length === 1 && /[A-Za-zÀ-ÿ]/.test(word.word)
        ? `letter:${word.word}`
        : word.word.normalize('NFC').toLowerCase().replace(/’/g, "'")
    // A verb and a noun can share a spelling (conseiller = to advise / an adviser): keep both, so the verb's forms tap.
    const fullKey = word.part_of_speech === 'verb' ? `${key}:verb` : key
    if (seen.has(fullKey)) continue
    seen.add(fullKey)
    out.push(word)
  }
  return out
}

/** Full dictionary only — no lesson/theme side effects. Safe for client imports. */
export const BUNDLED_VOCABULARY: VocabularyWord[] = dedupeVocabularySurfaces([
  ...MODULE1_VOCABULARY,
  ...PHASE1_VOCABULARY,
  ...LATER_VOCABULARY,
  ...CORE_EXTRA_VOCABULARY,
  ...TAP_FILL_VOCABULARY,
  ...PROPER_NAME_VOCABULARY,
  ...TENSES_VOCABULARY,
  ...UNIT_VOCABULARY,
])
