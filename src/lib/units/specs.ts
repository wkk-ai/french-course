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
import { M15U1 } from '@/lib/units/m15-u1'
import { M15U2 } from '@/lib/units/m15-u2'
import { M15U3 } from '@/lib/units/m15-u3'
import { M15U4 } from '@/lib/units/m15-u4'
import { M15U5 } from '@/lib/units/m15-u5'
import { M16U1 } from '@/lib/units/m16-u1'
import { M16U2 } from '@/lib/units/m16-u2'
import { M16U3 } from '@/lib/units/m16-u3'
import { M16U4 } from '@/lib/units/m16-u4'
import { M16U5 } from '@/lib/units/m16-u5'
import { M12U1 } from '@/lib/units/m12-u1'
import { M12U2 } from '@/lib/units/m12-u2'
import { M12U3 } from '@/lib/units/m12-u3'
import { M12U4 } from '@/lib/units/m12-u4'
import { M12U5 } from '@/lib/units/m12-u5'
import { M13U1 } from '@/lib/units/m13-u1'
import { M13U2 } from '@/lib/units/m13-u2'
import { M13U3 } from '@/lib/units/m13-u3'
import { M13U4 } from '@/lib/units/m13-u4'
import { M13U5 } from '@/lib/units/m13-u5'
import { M14U1 } from '@/lib/units/m14-u1'
import { M14U2 } from '@/lib/units/m14-u2'
import { M14U3 } from '@/lib/units/m14-u3'
import { M14U4 } from '@/lib/units/m14-u4'
import { M14U5 } from '@/lib/units/m14-u5'
import { M17U1 } from '@/lib/units/m17-u1'
import { M17U2 } from '@/lib/units/m17-u2'
import { M17U3 } from '@/lib/units/m17-u3'
import { M17U4 } from '@/lib/units/m17-u4'
import { M17U5 } from '@/lib/units/m17-u5'
import { M18U1 } from '@/lib/units/m18-u1'
import { M18U2 } from '@/lib/units/m18-u2'
import { M18U3 } from '@/lib/units/m18-u3'
import { M18U4 } from '@/lib/units/m18-u4'
import { M18U5 } from '@/lib/units/m18-u5'
import { M19U1 } from '@/lib/units/m19-u1'
import { M19U2 } from '@/lib/units/m19-u2'
import { M19U3 } from '@/lib/units/m19-u3'
import { M19U4 } from '@/lib/units/m19-u4'
import { M19U5 } from '@/lib/units/m19-u5'
import { M20U1 } from '@/lib/units/m20-u1'
import { M20U2 } from '@/lib/units/m20-u2'
import { M20U3 } from '@/lib/units/m20-u3'
import { M20U4 } from '@/lib/units/m20-u4'
import { M20U5 } from '@/lib/units/m20-u5'
import { M21U1 } from '@/lib/units/m21-u1'
import { M21U2 } from '@/lib/units/m21-u2'
import { M21U3 } from '@/lib/units/m21-u3'
import { M21U4 } from '@/lib/units/m21-u4'
import { M21U5 } from '@/lib/units/m21-u5'
import { M22U1 } from '@/lib/units/m22-u1'
import { M22U2 } from '@/lib/units/m22-u2'
import { M22U3 } from '@/lib/units/m22-u3'
import { M22U4 } from '@/lib/units/m22-u4'
import { M22U5 } from '@/lib/units/m22-u5'
import { M23U1 } from '@/lib/units/m23-u1'
import { M23U2 } from '@/lib/units/m23-u2'
import { M23U3 } from '@/lib/units/m23-u3'
import { M23U4 } from '@/lib/units/m23-u4'
import { M23U5 } from '@/lib/units/m23-u5'
import { M24U1 } from '@/lib/units/m24-u1'
import { M24U2 } from '@/lib/units/m24-u2'
import { M24U3 } from '@/lib/units/m24-u3'
import { M24U4 } from '@/lib/units/m24-u4'
import { M24U5 } from '@/lib/units/m24-u5'
import { M27U1 } from '@/lib/units/m27-u1'
import { M27U2 } from '@/lib/units/m27-u2'
import { M27U3 } from '@/lib/units/m27-u3'
import { M27U4 } from '@/lib/units/m27-u4'
import { M27U5 } from '@/lib/units/m27-u5'
import { M25U1 } from '@/lib/units/m25-u1'
import { M25U2 } from '@/lib/units/m25-u2'
import { M25U3 } from '@/lib/units/m25-u3'
import { M25U4 } from '@/lib/units/m25-u4'
import { M25U5 } from '@/lib/units/m25-u5'
import { M26U1 } from '@/lib/units/m26-u1'
import { M26U2 } from '@/lib/units/m26-u2'
import { M26U3 } from '@/lib/units/m26-u3'
import { M26U4 } from '@/lib/units/m26-u4'
import { M26U5 } from '@/lib/units/m26-u5'
import { M28U1 } from '@/lib/units/m28-u1'
import { M28U2 } from '@/lib/units/m28-u2'
import { M28U3 } from '@/lib/units/m28-u3'
import { M28U4 } from '@/lib/units/m28-u4'
import { M28U5 } from '@/lib/units/m28-u5'
import { M29U1 } from '@/lib/units/m29-u1'
import { M29U2 } from '@/lib/units/m29-u2'
import { M29U3 } from '@/lib/units/m29-u3'
import { M29U4 } from '@/lib/units/m29-u4'
import { M29U5 } from '@/lib/units/m29-u5'
import { M30U1 } from '@/lib/units/m30-u1'
import { M30U2 } from '@/lib/units/m30-u2'
import { M30U3 } from '@/lib/units/m30-u3'
import { M30U4 } from '@/lib/units/m30-u4'
import { M30U5 } from '@/lib/units/m30-u5'
import { M31U1 } from '@/lib/units/m31-u1'
import { M31U2 } from '@/lib/units/m31-u2'
import { M31U3 } from '@/lib/units/m31-u3'
import { M31U4 } from '@/lib/units/m31-u4'
import { M31U5 } from '@/lib/units/m31-u5'
import { M32U1 } from '@/lib/units/m32-u1'
import { M32U2 } from '@/lib/units/m32-u2'
import { M32U3 } from '@/lib/units/m32-u3'
import { M32U4 } from '@/lib/units/m32-u4'
import { M32U5 } from '@/lib/units/m32-u5'
import { M33U1 } from '@/lib/units/m33-u1'
import { M33U2 } from '@/lib/units/m33-u2'
import { M33U3 } from '@/lib/units/m33-u3'
import { M33U4 } from '@/lib/units/m33-u4'
import { M33U5 } from '@/lib/units/m33-u5'
import { M34U1 } from '@/lib/units/m34-u1'
import { M34U2 } from '@/lib/units/m34-u2'
import { M34U3 } from '@/lib/units/m34-u3'
import { M34U4 } from '@/lib/units/m34-u4'
import { M34U5 } from '@/lib/units/m34-u5'
import { M35U1 } from '@/lib/units/m35-u1'
import { M35U2 } from '@/lib/units/m35-u2'
import { M35U3 } from '@/lib/units/m35-u3'
import { M35U4 } from '@/lib/units/m35-u4'
import { M35U5 } from '@/lib/units/m35-u5'
import { M36U1 } from '@/lib/units/m36-u1'
import { M36U2 } from '@/lib/units/m36-u2'
import { M36U3 } from '@/lib/units/m36-u3'
import { M36U4 } from '@/lib/units/m36-u4'
import { M36U5 } from '@/lib/units/m36-u5'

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
  M12U1, M12U2, M12U3, M12U4, M12U5,
  M13U1, M13U2, M13U3, M13U4, M13U5,
  M14U1, M14U2, M14U3, M14U4, M14U5,
  M15U1, M15U2, M15U3, M15U4, M15U5,
  M16U1, M16U2, M16U3, M16U4, M16U5,
  M17U1, M17U2, M17U3, M17U4, M17U5,
  M18U1, M18U2, M18U3, M18U4, M18U5,
  M19U1, M19U2, M19U3, M19U4, M19U5,
  M20U1, M20U2, M20U3, M20U4, M20U5,
  M21U1, M21U2, M21U3, M21U4, M21U5,
  M22U1, M22U2, M22U3, M22U4, M22U5,
  M23U1, M23U2, M23U3, M23U4, M23U5,
  M24U1, M24U2, M24U3, M24U4, M24U5,
  M25U1, M25U2, M25U3, M25U4, M25U5,
  M26U1, M26U2, M26U3, M26U4, M26U5,
  M27U1, M27U2, M27U3, M27U4, M27U5,
  M28U1, M28U2, M28U3, M28U4, M28U5,
  M29U1, M29U2, M29U3, M29U4, M29U5,
  M30U1, M30U2, M30U3, M30U4, M30U5,
  M31U1, M31U2, M31U3, M31U4, M31U5,
  M32U1, M32U2, M32U3, M32U4, M32U5,
  M33U1, M33U2, M33U3, M33U4, M33U5,
  M34U1, M34U2, M34U3, M34U4, M34U5,
  M35U1, M35U2, M35U3, M35U4, M35U5,
  M36U1, M36U2, M36U3, M36U4, M36U5,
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
