/**
 * Which unit first teaches each tense page (from the unit focus lines in src/lib/pathway/units.ts).
 * A tense shows "Learned" once the module of that unit is passed. Slugs with no teaching unit yet get no tick.
 */
export const TENSE_TAUGHT_IN: Record<string, string> = {
  // M3 U1 — Present of -er verbs
  now: '22222222-0000-0000-0000-000000000301',
  // M7 U1 — The past with avoir
  'past-done': '22222222-0000-0000-0000-000000000701',
  // M9 U1 — The imparfait
  'past-background': '22222222-0000-0000-0000-000000000901',
  // M10 U1 — The near future
  plans: '22222222-0000-0000-0000-000000001001',
  // M10 U2 — The futur simple
  future: '22222222-0000-0000-0000-000000001002',
}
