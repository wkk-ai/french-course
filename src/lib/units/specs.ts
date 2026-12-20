import type { VocabularyWord } from '@/lib/course'
import type { UnitSpec } from '@/lib/units/kit'
import { M1U5 } from '@/lib/units/m01-u5'
import { M2U1 } from '@/lib/units/m02-u1'
import { M2U2 } from '@/lib/units/m02-u2'
import { M2U3 } from '@/lib/units/m02-u3'
import { M2U4 } from '@/lib/units/m02-u4'
import { M2U5 } from '@/lib/units/m02-u5'
import { M3U1 } from '@/lib/units/m03-u1'
import { M3U2 } from '@/lib/units/m03-u2'
import { M3U3 } from '@/lib/units/m03-u3'
import { M3U4 } from '@/lib/units/m03-u4'
import { M3U5 } from '@/lib/units/m03-u5'
import { M4U1 } from '@/lib/units/m04-u1'
import { M4U2 } from '@/lib/units/m04-u2'
import { M4U3 } from '@/lib/units/m04-u3'
import { M4U4 } from '@/lib/units/m04-u4'
import { M4U5 } from '@/lib/units/m04-u5'
import { M5U1 } from '@/lib/units/m05-u1'
import { M5U2 } from '@/lib/units/m05-u2'
import { M5U3 } from '@/lib/units/m05-u3'
import { M5U4 } from '@/lib/units/m05-u4'
import { M5U5 } from '@/lib/units/m05-u5'
import { M6U1 } from '@/lib/units/m06-u1'
import { M6U2 } from '@/lib/units/m06-u2'
import { M6U3 } from '@/lib/units/m06-u3'
import { M6U4 } from '@/lib/units/m06-u4'
import { M6U5 } from '@/lib/units/m06-u5'
import { M7U1 } from '@/lib/units/m07-u1'
import { M7U2 } from '@/lib/units/m07-u2'
import { M7U3 } from '@/lib/units/m07-u3'
import { M7U4 } from '@/lib/units/m07-u4'
import { M7U5 } from '@/lib/units/m07-u5'
import { M8U1 } from '@/lib/units/m08-u1'
import { M8U2 } from '@/lib/units/m08-u2'
import { M8U3 } from '@/lib/units/m08-u3'
import { M8U4 } from '@/lib/units/m08-u4'
import { M8U5 } from '@/lib/units/m08-u5'
import { M9U1 } from '@/lib/units/m09-u1'
import { M9U2 } from '@/lib/units/m09-u2'
import { M9U3 } from '@/lib/units/m09-u3'
import { M9U4 } from '@/lib/units/m09-u4'
import { M9U5 } from '@/lib/units/m09-u5'
import { M10U1 } from '@/lib/units/m10-u1'
import { M10U2 } from '@/lib/units/m10-u2'
import { M10U3 } from '@/lib/units/m10-u3'
import { M10U4 } from '@/lib/units/m10-u4'
import { M10U5 } from '@/lib/units/m10-u5'
import { M11U1 } from '@/lib/units/m11-u1'
import { M11U2 } from '@/lib/units/m11-u2'
import { M11U3 } from '@/lib/units/m11-u3'
import { M11U4 } from '@/lib/units/m11-u4'
import { M11U5 } from '@/lib/units/m11-u5'

/** Hand-written unit lessons, in course order. Add each new unit here. */
export const UNIT_SPECS: UnitSpec[] = [M1U5, M2U1, M2U2, M2U3, M2U4, M2U5,
  M3U1, M3U2, M3U3, M3U4, M3U5,
  M4U1, M4U2, M4U3, M4U4, M4U5,
  M5U1, M5U2, M5U3, M5U4, M5U5,
  M6U1, M6U2, M6U3, M6U4, M6U5,
  M7U1, M7U2, M7U3, M7U4, M7U5,
  M8U1, M8U2, M8U3, M8U4, M8U5,
  M9U1, M9U2, M9U3, M9U4, M9U5,
  M10U1, M10U2, M10U3, M10U4, M10U5,
  M11U1, M11U2, M11U3, M11U4, M11U5,
]


/** Split "city; town" into meanings, but never inside brackets: "letter (of the alphabet; a letter you send)". */
function splitMeanings(english: string): string[] {
  const parts: string[] = []
  let depth = 0
  let current = ''
  for (const ch of english) {
    if (ch === '(') depth += 1
    if (ch === ')') depth = Math.max(0, depth - 1)
    if (ch === ';' && depth === 0) {
      parts.push(current.trim())
      current = ''
    } else current += ch
  }
  if (current.trim()) parts.push(current.trim())
  return parts
}

function wordId(key: string, index: number): string {
  const [, module, unit] = key.match(/^m(\d+)u(\d+)$/) ?? ['', '0', '0']
  return `50000000-0000-0000-${module.padStart(4, '0')}-${(Number(unit) * 1000 + index).toString().padStart(12, '0')}`
}

/** Dictionary entries for every word the hand-written units teach. Written to index.generated.ts by scripts/emit-unit-index.ts. */
export function specVocabulary(spec: UnitSpec): VocabularyWord[] {
  return (
  spec.words
    .flatMap((group) => group.items.map((item) => ({ ...item, story: group.group === 'Also in the story' })))
    .map((word, index) => ({
      id: wordId(spec.key, index),
      word: word.fr,
      base_translation: word.en,
      meanings: splitMeanings(word.en),
      ...(word.example ? { example: { french: word.example[0], english: word.example[1] } } : {}),
      // Names in a story (Marco, Bernard, Mercière) are not vocabulary to review.
      part_of_speech: word.story && /^[A-ZÀ-Ý]/.test(word.fr) ? 'proper noun' : word.pos,
      gender: word.gender ?? null,
      register: 'Courant',
      ipa_pronunciation: null,
      is_idiom: word.pos === 'phrase',
      is_slang: false,
      idiom_explanation: null,
    }))
  )
}

export const UNIT_VOCABULARY_SOURCE: VocabularyWord[] = UNIT_SPECS.flatMap(specVocabulary)
