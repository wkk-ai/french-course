import assert from 'node:assert/strict'
import test from 'node:test'

test('scorecard: a retried question keeps its first (wrong) answer', async () => {
  const { recordFirstTry } = await import('../src/lib/scorecard')
  let first: Record<string, boolean> = {}
  first = recordFirstTry(first, 'q1', false) // wrong
  first = recordFirstTry(first, 'q1', true) // Try again → right
  first = recordFirstTry(first, 'q2', true)
  assert.deepEqual(first, { q1: false, q2: true })
})

test('scorecard: skills tally by first answer', async () => {
  const { skillOf, tallyBySkill } = await import('../src/lib/scorecard')
  const exercises = [
    { id: 'a', type: 'translate', category: 'translate', prompt: '', explanation: '', direction: 'en-fr', answers: ['x'] },
    { id: 'b', type: 'cloze', category: 'grammar', prompt: '', explanation: '', answers: ['x'] },
    { id: 'c', type: 'match', category: 'meaning', prompt: '', explanation: '', left: [], right: [], pairs: [] },
    { id: 'd', type: 'dialogue', category: 'conversation', prompt: '', explanation: '', context: '', options: [], answer: 0 },
  ] as never[]
  assert.deepEqual(exercises.map(skillOf), ['Writing', 'Grammar', 'Words', 'Speaking'])
  const first: Record<string, boolean> = { a: true, b: false, c: true, d: true }
  const tally = tallyBySkill(exercises, (exercise: { id: string }) => first[exercise.id])
  assert.deepEqual(
    tally.map((row) => [row.skill, row.right, row.total]),
    [['Words', 1, 1], ['Grammar', 0, 1], ['Speaking', 1, 1], ['Writing', 1, 1]],
  )
})

test('brief steps: every hand-written unit gives word cards of 6 max, a pattern card and a quick check; body unchanged', async () => {
  const { UNIT_LESSON_IDS } = await import('../src/lib/pathway/units')
  const { HAND_WRITTEN_UNIT_IDS } = await import('../src/lib/units/index.generated')
  const { resolveUnitLesson } = await import('../src/lib/units/lessons')
  const { briefCards, briefStepsOf, quickCheck } = await import('../src/lib/lesson-steps')
  for (const id of UNIT_LESSON_IDS.filter((unitId) => HAND_WRITTEN_UNIT_IDS.includes(unitId))) {
    const lesson = resolveUnitLesson(id)
    assert.ok(lesson?.brief, `${id}: no brief`)
    assert.ok(lesson.brief.body.length > 200, `${id}: brief body missing`)
    const steps = briefStepsOf(lesson)
    const cards = briefCards(steps)
    const words = cards.filter((card) => card.kind === 'words')
    const total = words[0]?.kind === 'words' ? words[0].total : 0
    assert.ok(total >= 8 && words.length >= Math.ceil(total / 6), `${id}: ${total} words on ${words.length} cards`)
    for (const card of words) assert.ok(card.kind === 'words' && card.pieces.reduce((n, piece) => n + piece.items.length, 0) <= 6, `${id}: word card over 6`)
    assert.ok(cards.some((card) => card.kind === 'pattern'), `${id}: no pattern card`)
    assert.equal(quickCheck(steps, id).length, 3, `${id}: quick check`)
  }
})

test('your turn: units with 12+ dialogue lines give 5 speaking lines', async () => {
  const { UNIT_LESSON_IDS } = await import('../src/lib/pathway/units')
  const { HAND_WRITTEN_UNIT_IDS } = await import('../src/lib/units/index.generated')
  const { resolveUnitLesson } = await import('../src/lib/units/lessons')
  const { pickTurnLines } = await import('../src/lib/lesson-steps')
  for (const id of UNIT_LESSON_IDS.filter((unitId) => HAND_WRITTEN_UNIT_IDS.includes(unitId))) {
    const lines = resolveUnitLesson(id)?.conversation?.lines ?? []
    if (lines.length < 12) continue
    assert.equal(pickTurnLines(lines, 5).length, 5, `${id}: turn lines`)
  }
})
