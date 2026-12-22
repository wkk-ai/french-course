/**
 * Build-time data for Home (imported by the server page only, never by HomeClient):
 * - an honest "~N min" per unit, from the unit's real content;
 * - lemma ids that Review never quizzes (proper nouns), so Home's "due" count matches Review.
 */
import { BUNDLED_VOCABULARY } from '@/lib/bundled-vocabulary'
import { isReviewablePartOfSpeech } from '@/lib/exercises/validate'
import { HAND_WRITTEN_UNIT_MINUTES } from '@/lib/units/index.generated'

/** Module 1 predates the unit kit; its minutes were measured once from the full lessons (all ~35 min). */
const MODULE1_MINUTES: Record<string, number> = {
  '22222222-0000-0000-0000-000000000101': 35,
  '22222222-0000-0000-0000-000000000102': 35,
  '22222222-0000-0000-0000-000000000103': 35,
  '22222222-0000-0000-0000-000000000104': 35,
  '22222222-0000-0000-0000-000000000151': 35,
}

/** Cheap lookup (no lesson resolving), so the Home page builds in seconds. */
export function unitMinutesById(): Record<string, number> {
  return { ...MODULE1_MINUTES, ...HAND_WRITTEN_UNIT_MINUTES }
}

export function unreviewableLemmaIds(): string[] {
  return BUNDLED_VOCABULARY.filter((word) => !isReviewablePartOfSpeech(word.part_of_speech)).map((word) => word.id)
}
