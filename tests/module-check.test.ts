import assert from 'node:assert/strict'
import test from 'node:test'

test('module check: every module with hand-written units yields 15 self-contained questions from its own units', async () => {
  const { PATHWAY_MODULES } = await import('../src/lib/pathway/catalog')
  const { resolveUnitLesson, isJunkExercise, isRewrittenModule } = await import('../src/lib/units/lessons')
  const { validateLessonExercise } = await import('../src/lib/exercises/validate')
  const { skillOf } = await import('../src/lib/scorecard')
  const { buildModuleCheck, checkUnits, isCheckQuestion, CHECK_SIZE } = await import('../src/lib/module-check')
  let checked = 0
  for (const module of PATHWAY_MODULES) {
    const units = checkUnits(module.id)
    if (!isRewrittenModule(module.orderIndex, units.map((unit) => unit.id))) continue
    checked += 1
    const lessons = Object.fromEntries(units.map((unit) => [unit.id, resolveUnitLesson(unit.id)]))
    const questions = buildModuleCheck(module.id, lessons)
    const label = `M${module.orderIndex}`
    assert.equal(questions.length, CHECK_SIZE, `${label}: ${questions.length} questions`)
    assert.equal(new Set(questions.map((q) => q.key)).size, questions.length, `${label}: duplicate keys`)
    const unitIds = new Set(units.map((unit) => unit.id))
    for (const question of questions) {
      assert.ok(unitIds.has(question.unitId), `${label}: question from another module`)
      const own = lessons[question.unitId]?.exercises ?? []
      assert.ok(own.includes(question.exercise), `${label}: ${question.key} is not in its unit`)
      assert.ok(!isJunkExercise(question.exercise), `${label}: junk ${question.exercise.prompt}`)
      assert.ok(validateLessonExercise(question.exercise).ok, `${label}: invalid ${question.exercise.prompt}`)
      assert.ok(isCheckQuestion(question.exercise), `${label}: not self-contained ${question.exercise.prompt}`)
    }
    // 3 from each unit, and a mix of skills.
    for (const unit of units) assert.equal(questions.filter((q) => q.unitId === unit.id).length, 3, `${label} unit ${unit.unitIndex}`)
    const skills = new Set(questions.map((q) => skillOf(q.exercise)))
    assert.ok(skills.size >= 3, `${label}: only ${[...skills].join(', ')}`)
    // Stable: same module → same check.
    assert.deepEqual(buildModuleCheck(module.id, lessons).map((q) => q.key), questions.map((q) => q.key), `${label}: not stable`)
  }
  assert.equal(checked, 36)
})

test('module check: story-bound reading questions are left out', async () => {
  const { isCheckQuestion } = await import('../src/lib/module-check')
  const base = { category: 'reading', source: 'reading', explanation: '', options: ['a', 'b'], answer: 0 }
  assert.equal(isCheckQuestion({ ...base, id: 'r1', type: 'reading', prompt: '« C’est trop cher pour moi. » Why no mirror?' } as never), false)
  assert.equal(isCheckQuestion({ ...base, id: 'r2', type: 'reading', prompt: '« Je ne prends plus la voiture. » What does it mean?' } as never), true)
  assert.equal(isCheckQuestion({ ...base, id: 's1', type: 'mcq', source: 'spiral', prompt: 'What does “merci” mean?' } as never), false)
})

test('module check: pass at 70%, fail at 69%', async () => {
  const { didPassCheck, CHECK_PASS_PERCENT } = await import('../src/lib/module-check')
  assert.equal(CHECK_PASS_PERCENT, 70)
  assert.equal(didPassCheck(70, 100), true)
  assert.equal(didPassCheck(69, 100), false)
  assert.equal(didPassCheck(11, 15), true) // 73%
  assert.equal(didPassCheck(10, 15), false) // 67%
  assert.equal(didPassCheck(0, 0), false)
})

test('module check: saved record is what Home and Progress read', async () => {
  const { PATHWAY_MODULES } = await import('../src/lib/pathway/catalog')
  const { checkScoreRecord, scoreModuleCheck, checkUnits, levelCompletedBy } = await import('../src/lib/module-check')
  const { parseSavedScores, bestChecks, moduleStates } = await import('../src/lib/progress-stats')
  const module = PATHWAY_MODULES[1]
  const units = checkUnits(module.id)
  const questions = units.flatMap((unit) =>
    [0, 1, 2].map((n) => ({
      key: `u${unit.unitIndex}-q${n}`,
      unitId: unit.id,
      unitIndex: unit.unitIndex,
      exercise: { id: `q${n}`, type: 'translate', category: 'translate', prompt: 'x', explanation: '', direction: 'en-fr', answers: ['x'] } as never,
    })),
  )
  const wrong = new Set(['u1-q0', 'u3-q0', 'u3-q1', 'u5-q2'])
  const result = scoreModuleCheck(module.id, questions, (q) => !wrong.has(q.key))
  assert.equal(result.right, 11)
  assert.equal(result.percent, 73)
  assert.equal(result.passed, true)
  assert.equal(result.missed.length, 4)
  assert.deepEqual(result.weakUnits.map((row) => row.unitIndex), [3, 1])
  assert.equal(result.weakestSkill, "Writing")
  const record = checkScoreRecord(module.id, result, 9)
  assert.equal(record.kind, 'check')
  assert.equal(record.moduleId, module.id)
  assert.equal(record.moduleOrder, module.orderIndex)
  const [saved] = parseSavedScores([record])
  assert.equal(saved.kind, 'check')
  assert.equal(saved.passed, true)
  assert.deepEqual(bestChecks([saved]).get(module.orderIndex), { percent: 73, passed: true })
  const state = moduleStates(new Set(), [saved]).find((row) => row.id === module.id)
  assert.equal(state?.checkPassed, true)
  assert.equal(state?.done, true)
  // Last module of a CEFR level says "A1 complete".
  const lastA1 = [...PATHWAY_MODULES].reverse().find((item) => item.cefr === 'A1')!
  assert.equal(levelCompletedBy(lastA1.id), 'A1')
  assert.equal(levelCompletedBy(PATHWAY_MODULES[0].id), null)
})
