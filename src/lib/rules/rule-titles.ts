/** Rule titles for the chips in a lesson (without loading every rule document in the lesson page). */
const RULE_TITLES: Record<string, string> = {
  'passe-compose-avoir': 'Passé composé with avoir',
  imparfait: 'Imparfait',
  futur: 'Futur proche & futur simple',
  'subjonctif-full': 'Subjunctive (full triggers)',
  administratif: 'Administratif',
  science: 'Science & technologie',
  'francophonie-deep': 'Francophonie (deep)',
  'passe-simple': 'Passé simple (recognition)',
  economie: 'Économie & consommation',
  medias: 'Médias & actualité',
  'pro-avance': 'Monde professionnel',
  'subjonctif-intro': 'Subjunctive intro (il faut que)',
  'medias-longs': 'Médias longs',
  philosophie: 'Philosophie & idées',
  registre: 'Register: soutenu / courant / familier',
  opinions: 'Opinion & debate markers',
  'pronoms-cod-coi': 'Pronoms COD / COI / y / en',
  emotions: 'Emotions & relationships',
  'relatifs-intro': 'Relative pronouns qui / que',
  passif: 'Passive voice intro',
  litterature: 'Littérature (intro)',
  'devoir-pouvoir': 'Devoir, pouvoir, falloir',
  histoire: 'Histoire & mémoire',
  environnement: 'Environnement & climat',
  francophonie: 'Voyages & francophonie',
  droit: 'Droit & société',
  'conditionnel-passe': 'Conditionnel & past conditional',
  'numbers-and-age': 'Numbers and age',
  'articles-partitives': 'Articles for food and drink',
  'er-present': 'Regular -ER verbs in the present',
  'silent-final-consonants': 'Silent final consonants',
  'possessive-adjectives': 'Possessive adjectives: mon, ma, mes',
  'subject-pronouns': 'Subject pronouns',
  'etre-present': 'Être in the present tense',
  'cest-versus-il-est': "C'est vs il/elle est",
}

export function ruleTitle(slug: string): string {
  const known = RULE_TITLES[slug]
  if (known) return known
  const words = slug.replace(/-/g, ' ').trim()
  return words ? words[0].toUpperCase() + words.slice(1) : slug
}
