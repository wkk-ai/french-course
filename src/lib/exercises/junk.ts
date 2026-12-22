import type { LessonExercise } from '@/lib/exercises/types'

const JUNK_OPTION = /^(Je suis Paris\.$|C'est française\.$|Yo\.?$|Hé$|Je pratique :|Tu utilises «)/

export function optionsOf(exercise: LessonExercise): string[] | null {
  return 'options' in exercise && Array.isArray(exercise.options) ? exercise.options : null
}

/** Questions from the old generator that teach nothing or have more than one right answer. */
export function isJunkExercise(exercise: LessonExercise): boolean {
  const options = optionsOf(exercise)
  if (/fits this lesson|matches this lesson|^Prove —/i.test(exercise.prompt)) return true
  if (options?.some((option) => JUNK_OPTION.test(option))) return true
  const meaning = exercise.prompt.match(/^What does [“"'](.+?)[”"'] mean\?$/)
  if (meaning && options && 'answer' in exercise && typeof exercise.answer === 'number') {
    const asked = meaning[1].toLowerCase().trim()
    const right = (options[exercise.answer] ?? '').toLowerCase().trim()
    if (asked === right) return true
    if (/passé|imparfait|subjonctif|conditionnel|futur|présent|infinitif|participe|gérondif/.test(asked)) return true
  }
  return false
}
