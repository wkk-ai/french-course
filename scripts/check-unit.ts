/**
 * Check one hand-written unit file before (or after) it is registered in specs.ts.
 *
 *   npx tsx scripts/check-unit.ts src/lib/units/m12-u1.ts          # the bar + missing taps
 *   npx tsx scripts/check-unit.ts src/lib/units/m12-u1.ts --map    # also show what each word opens
 *
 * It runs the same checks as tests/unit-lessons.test.ts for that one file, plus warnings
 * for story words that would hijack common words in every other lesson.
 */
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { BUNDLED_VOCABULARY } from '@/lib/bundled-vocabulary'
import { buildUnitLesson, STORY_GROUP, type UnitSpec } from '@/lib/units/kit'
import { specVocabulary } from '@/lib/units/specs'
import { validateLessonExercise } from '@/lib/exercises/validate'
import { isExerciseCorrect } from '@/lib/exercises/grading'

/** Words that appear everywhere: a unit entry with the same spelling changes what they open in every lesson. */
const DANGER = new Set([
  'le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'en', 'y', 'a', 'à', 'et', 'est', 'son', 'sa', 'ses', 'mon', 'ma', 'mes',
  'ton', 'ta', 'tes', 'leur', 'leurs', 'lui', 'bon', 'bien', 'pas', 'plus', 'avoir', 'être', 'faire', 'aller', 'devoir', 'pouvoir',
  'passer', 'avant', 'après', 'premier', 'dernier', 'été', 'reçu', 'tout', 'tous', 'toute', 'même', 'si', 'que', 'qui',
  'où', 'ce', 'cette', 'il', 'elle', 'on', 'nous', 'vous', 'je', 'tu', 'ne', 'personne', 'rien', 'fait', 'dit', 'pris', 'mis',
  'vu', 'eu', 'lu', 'bu', 'fin', 'fois', 'temps', 'heure', 'moins', 'car', 'or', 'mais', 'ou', 'donc', 'par', 'pour', 'sur', 'sous',
])

async function main() {
  const file = process.argv[2]
  const showMap = process.argv.includes('--map')
  if (!file) throw new Error('usage: npx tsx scripts/check-unit.ts src/lib/units/mNN-uN.ts [--map]')
  const mod = await import(pathToFileURL(path.resolve(file)).href)
  const spec = Object.values(mod).find((v): v is UnitSpec => typeof v === 'object' && v !== null && 'key' in v && 'reading' in v)
  if (!spec) throw new Error(`no UnitSpec exported from ${file}`)

  const own = specVocabulary(spec)
  const ownIds = new Set(own.map((w) => w.id))
  const vocabulary = [...BUNDLED_VOCABULARY.filter((w) => !ownIds.has(w.id)), ...own]
  const lesson = buildUnitLesson(spec, vocabulary)
  const errors: string[] = []
  const warnings: string[] = []

  if (!/\*\*1\. Words to learn first \(meanings\)\*\*/.test(lesson.brief!.body)) errors.push('brief must open with meanings')
  if ((lesson.wordCount ?? 0) < 220) errors.push(`reading has ${lesson.wordCount} words (need 220+)`)
  if (lesson.conversation!.lines.length < 12) errors.push(`dialogue has ${lesson.conversation!.lines.length} lines (need 12+)`)
  if (lesson.exercises!.length < 24) errors.push(`${lesson.exercises!.length} exercises (need 24+)`)
  const types = new Set(lesson.exercises!.map((e) => e.type))
  if (types.size < 7) errors.push(`only ${types.size} exercise types (need 7+)`)

  const ids = new Set<string>()
  for (const exercise of lesson.exercises!) {
    if (ids.has(exercise.id)) errors.push(`${exercise.id} duplicated`)
    ids.add(exercise.id)
    const verdict = validateLessonExercise(exercise)
    if (!verdict.ok) errors.push(`${exercise.id} rejected by validator: ${JSON.stringify(verdict)} — prompt: ${exercise.prompt}`)
    if (exercise.type === 'spot-error' && exercise.errorIndex < 0) errors.push(`${exercise.id}: error word not found (it must be a whole word, not the last word with its full stop)`)
    if ('options' in exercise && new Set(exercise.options).size !== exercise.options.length) errors.push(`${exercise.id}: duplicate options`)
    if (exercise.type === 'order') {
      if (!isExerciseCorrect(exercise, { kind: 'order', value: exercise.answer })) errors.push(`${exercise.id}: order answer fails`)
      if (JSON.stringify(exercise.words) === JSON.stringify(exercise.answer)) errors.push(`${exercise.id}: words already in order`)
    }
  }

  const missing = new Set<string>()
  const tokens = [...lesson.reading!.flatMap((p) => p.tokens), ...lesson.conversation!.lines.flatMap((l) => l.tokens ?? [])]
  for (const token of tokens) if (/[A-Za-zÀ-ÿœ]/.test(token.text) && !token.lemmaId) missing.add(token.text)
  if (missing.size) errors.push(`words with no dictionary entry (add them to "${STORY_GROUP}"): ${[...missing].join(', ')}`)

  const bundledByWord = new Map<string, string[]>()
  for (const w of BUNDLED_VOCABULARY) {
    if (ownIds.has(w.id)) continue
    const k = w.word.normalize('NFC').toLowerCase()
    bundledByWord.set(k, [...(bundledByWord.get(k) ?? []), `${w.part_of_speech}|${w.base_translation}`])
  }
  for (const group of spec.words) for (const word of group.items) {
    if (word.pos === 'verb' && !/(er|ir|re|oir)$/.test(word.fr)) errors.push(`verb not an infinitive: ${word.fr}`)
    const k = word.fr.normalize('NFC').toLowerCase()
    const samePos = (bundledByWord.get(k) ?? []).some((e) => e.startsWith(`${word.pos}|`))
    if (DANGER.has(k) && !samePos) warnings.push(`"${word.fr}" is a very common word: an entry for it can change what it opens in every lesson. Keep it only if this unit teaches that very word; never add it to "${STORY_GROUP}" (use a phrase like "un avoir" instead).`)
    else if (bundledByWord.has(k) && !bundledByWord.get(k)!.some((e) => e.startsWith(`${word.pos}|`) || (word.pos === 'noun' && e.startsWith('proper noun|'))))
      warnings.push(`"${word.fr}" already exists as ${bundledByWord.get(k)!.map((e) => e.replace('|', ': ')).slice(0, 2).join(' / ')}; your entry may change what it opens elsewhere: keep it only if needed`)
  }

  console.log(`${spec.key}: reading ${lesson.wordCount} words · dialogue ${lesson.conversation!.lines.length} lines · ${lesson.exercises!.length} exercises · ${types.size} types`)
  for (const w of warnings) console.log(`  warn: ${w}`)
  for (const e of errors) console.log(`  ERROR: ${e}`)

  if (showMap) {
    const byId = new Map(vocabulary.map((w) => [w.id, w]))
    const seen = new Set<string>()
    const rows: string[] = []
    for (const token of tokens) {
      const w = token.lemmaId ? byId.get(token.lemmaId) : undefined
      if (!w) continue
      const key = `${token.text}→${w.word}`
      if (seen.has(key) || token.text.toLowerCase() === w.word.toLowerCase()) continue
      seen.add(key)
      rows.push(`${token.text} → ${w.word} [${w.part_of_speech}] ${String(w.base_translation).slice(0, 40)}`)
    }
    console.log('  what each changed word opens (check verbs open their infinitive, nouns their noun):')
    for (const r of rows) console.log(`    ${r}`)
  }
  if (errors.length) process.exitCode = 1
  else console.log('  OK')
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
