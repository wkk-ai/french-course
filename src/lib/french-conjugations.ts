import type { VerbConjugation, VocabularyWord } from '@/lib/course'

const PRONOUNS = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'] as const

const TENSES = [
  'Présent',
  'Passé composé',
  'Imparfait',
  'Futur simple',
  'Conditionnel présent',
  'Plus-que-parfait',
  'Futur antérieur',
  'Conditionnel passé',
  'Subjonctif présent',
  'Impératif',
] as const

type Tense = (typeof TENSES)[number]

type IrregularBundle = {
  present: string[]
  imparfait: string[]
  futur: string[]
  conditionnel: string[]
  subjonctif: string[]
  participePasse: string
  auxiliaire: 'avoir' | 'être'
  imperatif: string[] // tu, nous, vous
}

const AVOIR_PRESENT = ['ai', 'as', 'a', 'avons', 'avez', 'ont']
const ETRE_PRESENT = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont']
const AVOIR_IMPARFAIT = ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient']
const ETRE_IMPARFAIT = ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient']
const AVOIR_FUTUR = ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront']
const ETRE_FUTUR = ['serai', 'seras', 'sera', 'serons', 'serez', 'seront']
const AVOIR_COND = ['aurais', 'aurais', 'aurait', 'aurions', 'auriez', 'auraient']
const ETRE_COND = ['serais', 'serais', 'serait', 'serions', 'seriez', 'seraient']
const AVOIR_SUBJ = ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient']
const ETRE_SUBJ = ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient']

const IRREGULAR: Record<string, IrregularBundle> = {
  être: {
    present: ETRE_PRESENT,
    imparfait: ETRE_IMPARFAIT,
    futur: ETRE_FUTUR,
    conditionnel: ETRE_COND,
    subjonctif: ETRE_SUBJ,
    participePasse: 'été',
    auxiliaire: 'avoir',
    imperatif: ['sois', 'soyons', 'soyez'],
  },
  avoir: {
    present: AVOIR_PRESENT,
    imparfait: AVOIR_IMPARFAIT,
    futur: AVOIR_FUTUR,
    conditionnel: AVOIR_COND,
    subjonctif: AVOIR_SUBJ,
    participePasse: 'eu',
    auxiliaire: 'avoir',
    imperatif: ['aie', 'ayons', 'ayez'],
  },
  aller: {
    present: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
    imparfait: ['allais', 'allais', 'allait', 'allions', 'alliez', 'allaient'],
    futur: ['irai', 'iras', 'ira', 'irons', 'irez', 'iront'],
    conditionnel: ['irais', 'irais', 'irait', 'irions', 'iriez', 'iraient'],
    subjonctif: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'],
    participePasse: 'allé',
    auxiliaire: 'être',
    imperatif: ['va', 'allons', 'allez'],
  },
  faire: {
    present: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
    imparfait: ['faisais', 'faisais', 'faisait', 'faisions', 'faisiez', 'faisaient'],
    futur: ['ferai', 'feras', 'fera', 'ferons', 'ferez', 'feront'],
    conditionnel: ['ferais', 'ferais', 'ferait', 'ferions', 'feriez', 'feraient'],
    subjonctif: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'],
    participePasse: 'fait',
    auxiliaire: 'avoir',
    imperatif: ['fais', 'faisons', 'faites'],
  },
  venir: {
    present: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
    imparfait: ['venais', 'venais', 'venait', 'venions', 'veniez', 'venaient'],
    futur: ['viendrai', 'viendras', 'viendra', 'viendrons', 'viendrez', 'viendront'],
    conditionnel: ['viendrais', 'viendrais', 'viendrait', 'viendrions', 'viendriez', 'viendraient'],
    subjonctif: ['vienne', 'viennes', 'vienne', 'venions', 'veniez', 'viennent'],
    participePasse: 'venu',
    auxiliaire: 'être',
    imperatif: ['viens', 'venons', 'venez'],
  },
  revenir: {
    present: ['reviens', 'reviens', 'revient', 'revenons', 'revenez', 'reviennent'],
    imparfait: ['revenais', 'revenais', 'revenait', 'revenions', 'reveniez', 'revenaient'],
    futur: ['reviendrai', 'reviendras', 'reviendra', 'reviendrons', 'reviendrez', 'reviendront'],
    conditionnel: ['reviendrais', 'reviendrais', 'reviendrait', 'reviendrions', 'reviendriez', 'reviendraient'],
    subjonctif: ['revienne', 'reviennes', 'revienne', 'revenions', 'reveniez', 'reviennent'],
    participePasse: 'revenu',
    auxiliaire: 'être',
    imperatif: ['reviens', 'revenons', 'revenez'],
  },
  apprendre: {
    present: ['apprends', 'apprends', 'apprend', 'apprenons', 'apprenez', 'apprennent'],
    imparfait: ['apprenais', 'apprenais', 'apprenait', 'apprenions', 'appreniez', 'apprenaient'],
    futur: ['apprendrai', 'apprendras', 'apprendra', 'apprendrons', 'apprendrez', 'apprendront'],
    conditionnel: ['apprendrais', 'apprendrais', 'apprendrait', 'apprendrions', 'apprendriez', 'apprendraient'],
    subjonctif: ['apprenne', 'apprennes', 'apprenne', 'apprenions', 'appreniez', 'apprennent'],
    participePasse: 'appris',
    auxiliaire: 'avoir',
    imperatif: ['apprends', 'apprenons', 'apprenez'],
  },
  comprendre: {
    present: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'],
    imparfait: ['comprenais', 'comprenais', 'comprenait', 'comprenions', 'compreniez', 'comprenaient'],
    futur: ['comprendrai', 'comprendras', 'comprendra', 'comprendrons', 'comprendrez', 'comprendront'],
    conditionnel: ['comprendrais', 'comprendrais', 'comprendrait', 'comprendrions', 'comprendriez', 'comprendraient'],
    subjonctif: ['comprenne', 'comprennes', 'comprenne', 'comprenions', 'compreniez', 'comprennent'],
    participePasse: 'compris',
    auxiliaire: 'avoir',
    imperatif: ['comprends', 'comprenons', 'comprenez'],
  },
  devoir: {
    present: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'],
    imparfait: ['devais', 'devais', 'devait', 'devions', 'deviez', 'devaient'],
    futur: ['devrai', 'devras', 'devra', 'devrons', 'devrez', 'devront'],
    conditionnel: ['devrais', 'devrais', 'devrait', 'devrions', 'devriez', 'devraient'],
    subjonctif: ['doive', 'doives', 'doive', 'devions', 'deviez', 'doivent'],
    participePasse: 'dû',
    auxiliaire: 'avoir',
    imperatif: ['—', '—', '—'],
  },
  prendre: {
    present: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
    imparfait: ['prenais', 'prenais', 'prenait', 'prenions', 'preniez', 'prenaient'],
    futur: ['prendrai', 'prendras', 'prendra', 'prendrons', 'prendrez', 'prendront'],
    conditionnel: ['prendrais', 'prendrais', 'prendrait', 'prendrions', 'prendriez', 'prendraient'],
    subjonctif: ['prenne', 'prennes', 'prenne', 'prenions', 'preniez', 'prennent'],
    participePasse: 'pris',
    auxiliaire: 'avoir',
    imperatif: ['prends', 'prenons', 'prenez'],
  },
  vouloir: {
    present: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'],
    imparfait: ['voulais', 'voulais', 'voulait', 'voulions', 'vouliez', 'voulaient'],
    futur: ['voudrai', 'voudras', 'voudra', 'voudrons', 'voudrez', 'voudront'],
    conditionnel: ['voudrais', 'voudrais', 'voudrait', 'voudrions', 'voudriez', 'voudraient'],
    subjonctif: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'],
    participePasse: 'voulu',
    auxiliaire: 'avoir',
    imperatif: ['veuille', 'voulons', 'voulez'],
  },
  pouvoir: {
    present: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
    imparfait: ['pouvais', 'pouvais', 'pouvait', 'pouvions', 'pouviez', 'pouvaient'],
    futur: ['pourrai', 'pourras', 'pourra', 'pourrons', 'pourrez', 'pourront'],
    conditionnel: ['pourrais', 'pourrais', 'pourrait', 'pourrions', 'pourriez', 'pourraient'],
    subjonctif: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'],
    participePasse: 'pu',
    auxiliaire: 'avoir',
    imperatif: ['—', '—', '—'],
  },
  voir: {
    present: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'],
    imparfait: ['voyais', 'voyais', 'voyait', 'voyions', 'voyiez', 'voyaient'],
    futur: ['verrai', 'verras', 'verra', 'verrons', 'verrez', 'verront'],
    conditionnel: ['verrais', 'verrais', 'verrait', 'verrions', 'verriez', 'verraient'],
    subjonctif: ['voie', 'voies', 'voie', 'voyions', 'voyiez', 'voient'],
    participePasse: 'vu',
    auxiliaire: 'avoir',
    imperatif: ['vois', 'voyons', 'voyez'],
  },
  dire: {
    present: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'],
    imparfait: ['disais', 'disais', 'disait', 'disions', 'disiez', 'disaient'],
    futur: ['dirai', 'diras', 'dira', 'dirons', 'direz', 'diront'],
    conditionnel: ['dirais', 'dirais', 'dirait', 'dirions', 'diriez', 'diraient'],
    subjonctif: ['dise', 'dises', 'dise', 'disions', 'disiez', 'disent'],
    participePasse: 'dit',
    auxiliaire: 'avoir',
    imperatif: ['dis', 'disons', 'dites'],
  },
  boire: {
    present: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'],
    imparfait: ['buvais', 'buvais', 'buvait', 'buvions', 'buviez', 'buvaient'],
    futur: ['boirai', 'boiras', 'boira', 'boirons', 'boirez', 'boiront'],
    conditionnel: ['boirais', 'boirais', 'boirait', 'boirions', 'boiriez', 'boiraient'],
    subjonctif: ['boive', 'boives', 'boive', 'buvions', 'buviez', 'boivent'],
    participePasse: 'bu',
    auxiliaire: 'avoir',
    imperatif: ['bois', 'buvons', 'buvez'],
  },
  partir: {
    present: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'],
    imparfait: ['partais', 'partais', 'partait', 'partions', 'partiez', 'partaient'],
    futur: ['partirai', 'partiras', 'partira', 'partirons', 'partirez', 'partiront'],
    conditionnel: ['partirais', 'partirais', 'partirait', 'partirions', 'partiriez', 'partiraient'],
    subjonctif: ['parte', 'partes', 'parte', 'partions', 'partiez', 'partent'],
    participePasse: 'parti',
    auxiliaire: 'être',
    imperatif: ['pars', 'partons', 'partez'],
  },
  sortir: {
    present: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'],
    imparfait: ['sortais', 'sortais', 'sortait', 'sortions', 'sortiez', 'sortaient'],
    futur: ['sortirai', 'sortiras', 'sortira', 'sortirons', 'sortirez', 'sortiront'],
    conditionnel: ['sortirais', 'sortirais', 'sortirait', 'sortirions', 'sortiriez', 'sortiraient'],
    subjonctif: ['sorte', 'sortes', 'sorte', 'sortions', 'sortiez', 'sortent'],
    participePasse: 'sorti',
    auxiliaire: 'être',
    imperatif: ['sors', 'sortons', 'sortez'],
  },
  dormir: {
    present: ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'],
    imparfait: ['dormais', 'dormais', 'dormait', 'dormions', 'dormiez', 'dormaient'],
    futur: ['dormirai', 'dormiras', 'dormira', 'dormirons', 'dormirez', 'dormiront'],
    conditionnel: ['dormirais', 'dormirais', 'dormirait', 'dormirions', 'dormiriez', 'dormiraient'],
    subjonctif: ['dorme', 'dormes', 'dorme', 'dormions', 'dormiez', 'dorment'],
    participePasse: 'dormi',
    auxiliaire: 'avoir',
    imperatif: ['dors', 'dormons', 'dormez'],
  },
  servir: {
    present: ['sers', 'sers', 'sert', 'servons', 'servez', 'servent'],
    imparfait: ['servais', 'servais', 'servait', 'servions', 'serviez', 'servaient'],
    futur: ['servirai', 'serviras', 'servira', 'servirons', 'servirez', 'serviront'],
    conditionnel: ['servirais', 'servirais', 'servirait', 'servirions', 'serviriez', 'serviraient'],
    subjonctif: ['serve', 'serves', 'serve', 'servions', 'serviez', 'servent'],
    participePasse: 'servi',
    auxiliaire: 'avoir',
    imperatif: ['sers', 'servons', 'servez'],
  },
  sentir: {
    present: ['sens', 'sens', 'sent', 'sentons', 'sentez', 'sentent'],
    imparfait: ['sentais', 'sentais', 'sentait', 'sentions', 'sentiez', 'sentaient'],
    futur: ['sentirai', 'sentiras', 'sentira', 'sentirons', 'sentirez', 'sentiront'],
    conditionnel: ['sentirais', 'sentirais', 'sentirait', 'sentirions', 'sentiriez', 'sentiraient'],
    subjonctif: ['sente', 'sentes', 'sente', 'sentions', 'sentiez', 'sentent'],
    participePasse: 'senti',
    auxiliaire: 'avoir',
    imperatif: ['sens', 'sentons', 'sentez'],
  },
  mentir: {
    present: ['mens', 'mens', 'ment', 'mentons', 'mentez', 'mentent'],
    imparfait: ['mentais', 'mentais', 'mentait', 'mentions', 'mentiez', 'mentaient'],
    futur: ['mentirai', 'mentiras', 'mentira', 'mentirons', 'mentirez', 'mentiront'],
    conditionnel: ['mentirais', 'mentirais', 'mentirait', 'mentirions', 'mentiriez', 'mentiraient'],
    subjonctif: ['mente', 'mentes', 'mente', 'mentions', 'mentiez', 'mentent'],
    participePasse: 'menti',
    auxiliaire: 'avoir',
    imperatif: ['mens', 'mentons', 'mentez'],
  },
  écrire: {
    present: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'],
    imparfait: ['écrivais', 'écrivais', 'écrivait', 'écrivions', 'écriviez', 'écrivaient'],
    futur: ['écrirai', 'écriras', 'écrira', 'écrirons', 'écrirez', 'écriront'],
    conditionnel: ['écrirais', 'écrirais', 'écrirait', 'écririons', 'écririez', 'écriraient'],
    subjonctif: ['écrive', 'écrives', 'écrive', 'écrivions', 'écriviez', 'écrivent'],
    participePasse: 'écrit',
    auxiliaire: 'avoir',
    imperatif: ['écris', 'écrivons', 'écrivez'],
  },
  ecrire: {
    present: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'],
    imparfait: ['écrivais', 'écrivais', 'écrivait', 'écrivions', 'écriviez', 'écrivaient'],
    futur: ['écrirai', 'écriras', 'écrira', 'écrirons', 'écrirez', 'écriront'],
    conditionnel: ['écrirais', 'écrirais', 'écrirait', 'écririons', 'écririez', 'écriraient'],
    subjonctif: ['écrive', 'écrives', 'écrive', 'écrivions', 'écriviez', 'écrivent'],
    participePasse: 'écrit',
    auxiliaire: 'avoir',
    imperatif: ['écris', 'écrivons', 'écrivez'],
  },
  lire: {
    present: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'],
    imparfait: ['lisais', 'lisais', 'lisait', 'lisions', 'lisiez', 'lisaient'],
    futur: ['lirai', 'liras', 'lira', 'lirons', 'lirez', 'liront'],
    conditionnel: ['lirais', 'lirais', 'lirait', 'lirions', 'liriez', 'liraient'],
    subjonctif: ['lise', 'lises', 'lise', 'lisions', 'lisiez', 'lisent'],
    participePasse: 'lu',
    auxiliaire: 'avoir',
    imperatif: ['lis', 'lisons', 'lisez'],
  },
  mettre: {
    present: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'],
    imparfait: ['mettais', 'mettais', 'mettait', 'mettions', 'mettiez', 'mettaient'],
    futur: ['mettrai', 'mettras', 'mettra', 'mettrons', 'mettrez', 'mettront'],
    conditionnel: ['mettrais', 'mettrais', 'mettrait', 'mettrions', 'mettriez', 'mettraient'],
    subjonctif: ['mette', 'mettes', 'mette', 'mettions', 'mettiez', 'mettent'],
    participePasse: 'mis',
    auxiliaire: 'avoir',
    imperatif: ['mets', 'mettons', 'mettez'],
  },
  ouvrir: {
    present: ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent'],
    imparfait: ['ouvrais', 'ouvrais', 'ouvrait', 'ouvrions', 'ouvriez', 'ouvraient'],
    futur: ['ouvrirai', 'ouvriras', 'ouvrira', 'ouvrirons', 'ouvrirez', 'ouvriront'],
    conditionnel: ['ouvrirais', 'ouvrirais', 'ouvrirait', 'ouvririons', 'ouvririez', 'ouvriraient'],
    subjonctif: ['ouvre', 'ouvres', 'ouvre', 'ouvrions', 'ouvriez', 'ouvrent'],
    participePasse: 'ouvert',
    auxiliaire: 'avoir',
    imperatif: ['ouvre', 'ouvrons', 'ouvrez'],
  },
  suivre: {
    present: ['suis', 'suis', 'suit', 'suivons', 'suivez', 'suivent'],
    imparfait: ['suivais', 'suivais', 'suivait', 'suivions', 'suiviez', 'suivaient'],
    futur: ['suivrai', 'suivras', 'suivra', 'suivrons', 'suivrez', 'suivront'],
    conditionnel: ['suivrais', 'suivrais', 'suivrait', 'suivrions', 'suivriez', 'suivraient'],
    subjonctif: ['suive', 'suives', 'suive', 'suivions', 'suiviez', 'suivent'],
    participePasse: 'suivi',
    auxiliaire: 'avoir',
    imperatif: ['suis', 'suivons', 'suivez'],
  },
  conclure: {
    present: ['conclus', 'conclus', 'conclut', 'concluons', 'concluez', 'concluent'],
    imparfait: ['concluais', 'concluais', 'concluait', 'concluions', 'concluiez', 'concluaient'],
    futur: ['conclurai', 'concluras', 'conclura', 'conclurons', 'conclurez', 'concluront'],
    conditionnel: ['conclurais', 'conclurais', 'conclurait', 'conclurions', 'concluriez', 'concluraient'],
    subjonctif: ['conclue', 'conclues', 'conclue', 'concluions', 'concluiez', 'concluent'],
    participePasse: 'conclu',
    auxiliaire: 'avoir',
    imperatif: ['conclus', 'concluons', 'concluez'],
  },
  appartenir: {
    present: ['appartiens', 'appartiens', 'appartient', 'appartenons', 'appartenez', 'appartiennent'],
    imparfait: ['appartenais', 'appartenais', 'appartenait', 'appartenions', 'apparteniez', 'appartenaient'],
    futur: ['appartiendrai', 'appartiendras', 'appartiendra', 'appartiendrons', 'appartiendrez', 'appartiendront'],
    conditionnel: ['appartiendrais', 'appartiendrais', 'appartiendrait', 'appartiendrions', 'appartiendriez', 'appartiendraient'],
    subjonctif: ['appartienne', 'appartiennes', 'appartienne', 'appartenions', 'apparteniez', 'appartiennent'],
    participePasse: 'appartenu',
    auxiliaire: 'avoir',
    imperatif: ['appartiens', 'appartenons', 'appartenez'],
  },
  savoir: {
    present: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'],
    imparfait: ['savais', 'savais', 'savait', 'savions', 'saviez', 'savaient'],
    futur: ['saurai', 'sauras', 'saura', 'saurons', 'saurez', 'sauront'],
    conditionnel: ['saurais', 'saurais', 'saurait', 'saurions', 'sauriez', 'sauraient'],
    subjonctif: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'],
    participePasse: 'su',
    auxiliaire: 'avoir',
    imperatif: ['sache', 'sachons', 'sachez'],
  },
  connaître: {
    present: ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'],
    imparfait: ['connaissais', 'connaissais', 'connaissait', 'connaissions', 'connaissiez', 'connaissaient'],
    futur: ['connaîtrai', 'connaîtras', 'connaîtra', 'connaîtrons', 'connaîtrez', 'connaîtront'],
    conditionnel: ['connaîtrais', 'connaîtrais', 'connaîtrait', 'connaîtrions', 'connaîtriez', 'connaîtraient'],
    subjonctif: ['connaisse', 'connaisses', 'connaisse', 'connaissions', 'connaissiez', 'connaissent'],
    participePasse: 'connu',
    auxiliaire: 'avoir',
    imperatif: ['connais', 'connaissons', 'connaissez'],
  },
  connaitre: {
    present: ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'],
    imparfait: ['connaissais', 'connaissais', 'connaissait', 'connaissions', 'connaissiez', 'connaissaient'],
    futur: ['connaîtrai', 'connaîtras', 'connaîtra', 'connaîtrons', 'connaîtrez', 'connaîtront'],
    conditionnel: ['connaîtrais', 'connaîtrais', 'connaîtrait', 'connaîtrions', 'connaîtriez', 'connaîtraient'],
    subjonctif: ['connaisse', 'connaisses', 'connaisse', 'connaissions', 'connaissiez', 'connaissent'],
    participePasse: 'connu',
    auxiliaire: 'avoir',
    imperatif: ['connais', 'connaissons', 'connaissez'],
  },
  naître: {
    present: ['nais', 'nais', 'naît', 'naissons', 'naissez', 'naissent'],
    imparfait: ['naissais', 'naissais', 'naissait', 'naissions', 'naissiez', 'naissaient'],
    futur: ['naîtrai', 'naîtras', 'naîtra', 'naîtrons', 'naîtrez', 'naîtront'],
    conditionnel: ['naîtrais', 'naîtrais', 'naîtrait', 'naîtrions', 'naîtriez', 'naîtraient'],
    subjonctif: ['naisse', 'naisses', 'naisse', 'naissions', 'naissiez', 'naissent'],
    participePasse: 'né',
    auxiliaire: 'être',
    imperatif: ['nais', 'naissons', 'naissez'],
  },
  naitre: {
    present: ['nais', 'nais', 'naît', 'naissons', 'naissez', 'naissent'],
    imparfait: ['naissais', 'naissais', 'naissait', 'naissions', 'naissiez', 'naissaient'],
    futur: ['naîtrai', 'naîtras', 'naîtra', 'naîtrons', 'naîtrez', 'naîtront'],
    conditionnel: ['naîtrais', 'naîtrais', 'naîtrait', 'naîtrions', 'naîtriez', 'naîtraient'],
    subjonctif: ['naisse', 'naisses', 'naisse', 'naissions', 'naissiez', 'naissent'],
    participePasse: 'né',
    auxiliaire: 'être',
    imperatif: ['nais', 'naissons', 'naissez'],
  },
  "s'appeler": {
    present: ["m'appelle", "t'appelles", "s'appelle", 'nous appelons', 'vous appelez', "s'appellent"],
    imparfait: ["m'appelais", "t'appelais", "s'appelait", 'nous appelions', 'vous appeliez', "s'appelaient"],
    futur: ["m'appellerai", "t'appelleras", "s'appellera", 'nous appellerons', 'vous appellerez', "s'appelleront"],
    conditionnel: ["m'appellerais", "t'appellerais", "s'appellerait", 'nous appellerions', 'vous appelleriez', "s'appelleraient"],
    subjonctif: ["m'appelle", "t'appelles", "s'appelle", 'nous appelions', 'vous appeliez', "s'appellent"],
    participePasse: 'appelé',
    auxiliaire: 'être',
    imperatif: ['appelle-toi', 'appelons-nous', 'appelez-vous'],
  },
}

function elideJeCompound(form: string) {
  if (form.startsWith('ai ') || form.startsWith('avais ') || form.startsWith('aurai ') || form.startsWith('aurais ')) {
    return `j'${form}`
  }
  return form
}

function withAux(auxForms: string[], participle: string, _auxiliaire: 'avoir' | 'être') {
  return auxForms.map((aux) => `${aux} ${participle}`)
}

function erPresentVowel(infinitive: string): { singular: string; plural: string } {
  const lower = infinitive.normalize('NFC').toLowerCase()
  // -eter / -éter verbs: répéter → répète, acheter → achète
  if (/(?:eter|éter)$/.test(lower)) {
    return { singular: 'è', plural: 'ènt' }
  }
  return { singular: 'e', plural: 'ent' }
}

function regularEr(infinitive: string): IrregularBundle {
  const lower = infinitive.normalize('NFC').toLowerCase()
  const isEter = /(?:eter|éter)$/.test(lower)
  const isYer = lower === 'envoyer' || /[^e]yer$/.test(lower)

  let stem = infinitive.slice(0, -2)
  // Soft g/c only before a/o/u — NOT before i (mangions, not mangeions).
  const softG = stem.endsWith('g')
  const softC = stem.endsWith('c')
  const softStem = softG ? `${stem}e` : softC ? `${stem.slice(0, -1)}ç` : stem

  // jeter / rejeter / feuilleter: double the t before a silent e (jette, feuillette)
  if (/(?:jeter|feuilleter|cacheter)$/.test(lower)) {
    const sgStem = `${stem}t`
    const fut = `${sgStem}er`
    return {
      present: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${stem}ons`, `${stem}ez`, `${sgStem}ent`],
      imparfait: sixFrom(stem, ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
      futur: sixFrom(fut, ['ai', 'as', 'a', 'ons', 'ez', 'ont']),
      conditionnel: sixFrom(fut, ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
      subjonctif: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${stem}ions`, `${stem}iez`, `${sgStem}ent`],
      participePasse: `${stem}é`,
      auxiliaire: 'avoir',
      imperatif: [`${sgStem}e`, `${stem}ons`, `${stem}ez`],
    }
  }

  if (isEter && stem.length > 1) {
    const cons = stem.slice(-1)
    const base = stem.slice(0, -1).replace(/é$/, 'è').replace(/e$/, 'è')
    const sg = `${base}${cons}e`
    const pl = `${base}${cons}ent`
    const fut = /éter$/.test(lower) ? infinitive : `${base}${cons}er`
    return {
      present: [sg, `${sg}s`, sg, `${softStem}ons`, `${stem}ez`, pl],
      imparfait: [`${softStem}ais`, `${softStem}ais`, `${softStem}ait`, `${stem}ions`, `${stem}iez`, `${softStem}aient`],
      futur: [`${fut}ai`, `${fut}as`, `${fut}a`, `${fut}ons`, `${fut}ez`, `${fut}ont`],
      conditionnel: [`${fut}ais`, `${fut}ais`, `${fut}ait`, `${fut}ions`, `${fut}iez`, `${fut}aient`],
      subjonctif: [sg, `${sg}s`, sg, `${stem}ions`, `${stem}iez`, pl],
      participePasse: `${stem}é`,
      auxiliaire: 'avoir',
      imperatif: [sg, `${softStem}ons`, `${stem}ez`],
    }
  }

  // lever / promener family: lève, lèves, lève, levons…
  if (/^(lever|soulever|relever|enlever|mener|amener|emmener|promener|semer|peser)$/.test(lower)) {
    const sgStem = stem.replace(/e([^e]*)$/, 'è$1')
    const fut = `${sgStem}er`
    return {
      present: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${softStem}ons`, `${stem}ez`, `${sgStem}ent`],
      imparfait: [`${softStem}ais`, `${softStem}ais`, `${softStem}ait`, `${stem}ions`, `${stem}iez`, `${softStem}aient`],
      futur: [`${fut}ai`, `${fut}as`, `${fut}a`, `${fut}ons`, `${fut}ez`, `${fut}ont`],
      conditionnel: [`${fut}ais`, `${fut}ais`, `${fut}ait`, `${fut}ions`, `${fut}iez`, `${fut}aient`],
      subjonctif: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${stem}ions`, `${stem}iez`, `${sgStem}ent`],
      participePasse: `${stem}é`,
      auxiliaire: 'avoir',
      imperatif: [`${sgStem}e`, `${softStem}ons`, `${stem}ez`],
    }
  }

  // appeler / épeler: -eler → èll before silent e (appelle, épelle)
  if (/^(appeler|épeler|epeler|rappeler|renouveler)$/.test(lower) || /[^g]eler$/.test(lower)) {
    const sgStem = `${stem}l`
    const fut = `${sgStem}er`
    return {
      present: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${softStem}ons`, `${stem}ez`, `${sgStem}ent`],
      imparfait: [`${softStem}ais`, `${softStem}ais`, `${softStem}ait`, `${stem}ions`, `${stem}iez`, `${softStem}aient`],
      futur: [`${fut}ai`, `${fut}as`, `${fut}a`, `${fut}ons`, `${fut}ez`, `${fut}ont`],
      conditionnel: [`${fut}ais`, `${fut}ais`, `${fut}ait`, `${fut}ions`, `${fut}iez`, `${fut}aient`],
      subjonctif: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${stem}ions`, `${stem}iez`, `${sgStem}ent`],
      participePasse: `${stem}é`,
      auxiliaire: 'avoir',
      imperatif: [`${sgStem}e`, `${softStem}ons`, `${stem}ez`],
    }
  }

  // préférer / espérer family: é → è in singular (préfère)
  if (/^(préférer|preferer|espérer|esperer|répéter|repeter|compléter|completer|inquiéter|inquieter|protéger)$/.test(lower)) {
    const sgStem = stem.replace(/é([^é]*)$/i, 'è$1')
    return {
      present: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${softStem}ons`, `${stem}ez`, `${sgStem}ent`],
      imparfait: [`${softStem}ais`, `${softStem}ais`, `${softStem}ait`, `${stem}ions`, `${stem}iez`, `${softStem}aient`],
      futur: [`${infinitive}ai`, `${infinitive}as`, `${infinitive}a`, `${infinitive}ons`, `${infinitive}ez`, `${infinitive}ont`],
      conditionnel: [`${infinitive}ais`, `${infinitive}ais`, `${infinitive}ait`, `${infinitive}ions`, `${infinitive}iez`, `${infinitive}aient`],
      subjonctif: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${stem}ions`, `${stem}iez`, `${sgStem}ent`],
      participePasse: `${stem}é`,
      auxiliaire: 'avoir',
      imperatif: [`${sgStem}e`, `${softStem}ons`, `${stem}ez`],
    }
  }

  // envoyer → envoie (y→i); futur enverrai
  if (lower === 'envoyer') {
    const sgStem = `${stem.slice(0, -1)}i`
    return {
      present: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${softStem}ons`, `${stem}ez`, `${sgStem}ent`],
      imparfait: [`${softStem}ais`, `${softStem}ais`, `${softStem}ait`, `${stem}ions`, `${stem}iez`, `${softStem}aient`],
      futur: ['enverrai', 'enverras', 'enverra', 'enverrons', 'enverrez', 'enverront'],
      conditionnel: ['enverrais', 'enverrais', 'enverrait', 'enverrions', 'enverriez', 'enverraient'],
      subjonctif: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${stem}ions`, `${stem}iez`, `${sgStem}ent`],
      participePasse: `${stem}é`,
      auxiliaire: 'avoir',
      imperatif: [`${sgStem}e`, `${softStem}ons`, `${stem}ez`],
    }
  }

  if (isYer) {
    const sgStem = `${stem.slice(0, -1)}i`
    const fut = lower === 'envoyer' ? 'enverr' : lower === 'renvoyer' ? 'renverr' : `${sgStem}er`
    return {
      present: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${softStem}ons`, `${stem}ez`, `${sgStem}ent`],
      imparfait: [`${softStem}ais`, `${softStem}ais`, `${softStem}ait`, `${stem}ions`, `${stem}iez`, `${softStem}aient`],
      futur: [`${fut}ai`, `${fut}as`, `${fut}a`, `${fut}ons`, `${fut}ez`, `${fut}ont`],
      conditionnel: [`${fut}ais`, `${fut}ais`, `${fut}ait`, `${fut}ions`, `${fut}iez`, `${fut}aient`],
      subjonctif: [`${sgStem}e`, `${sgStem}es`, `${sgStem}e`, `${stem}ions`, `${stem}iez`, `${sgStem}ent`],
      participePasse: `${stem}é`,
      auxiliaire: 'avoir',
      imperatif: [`${sgStem}e`, `${softStem}ons`, `${stem}ez`],
    }
  }

  const { singular, plural } = erPresentVowel(infinitive)
  return {
    present: [`${stem}${singular}`, `${stem}${singular}s`, `${stem}${singular}`, `${softStem}ons`, `${stem}ez`, `${stem}${plural}`],
    imparfait: [`${softStem}ais`, `${softStem}ais`, `${softStem}ait`, `${stem}ions`, `${stem}iez`, `${softStem}aient`],
    futur: [`${infinitive}ai`, `${infinitive}as`, `${infinitive}a`, `${infinitive}ons`, `${infinitive}ez`, `${infinitive}ont`],
    conditionnel: [`${infinitive}ais`, `${infinitive}ais`, `${infinitive}ait`, `${infinitive}ions`, `${infinitive}iez`, `${infinitive}aient`],
    subjonctif: [`${stem}${singular}`, `${stem}${singular}s`, `${stem}${singular}`, `${stem}ions`, `${stem}iez`, `${stem}${plural}`],
    participePasse: `${stem}é`,
    auxiliaire: 'avoir',
    imperatif: [`${stem}${singular}`, `${softStem}ons`, `${stem}ez`],
  }
}

function regularIr(infinitive: string): IrregularBundle {
  const stem = infinitive.slice(0, -2)
  return {
    present: [`${stem}is`, `${stem}is`, `${stem}it`, `${stem}issons`, `${stem}issez`, `${stem}issent`],
    imparfait: [`${stem}issais`, `${stem}issais`, `${stem}issait`, `${stem}issions`, `${stem}issiez`, `${stem}issaient`],
    futur: [`${infinitive}ai`, `${infinitive}as`, `${infinitive}a`, `${infinitive}ons`, `${infinitive}ez`, `${infinitive}ont`],
    conditionnel: [`${infinitive}ais`, `${infinitive}ais`, `${infinitive}ait`, `${infinitive}ions`, `${infinitive}iez`, `${infinitive}aient`],
    subjonctif: [`${stem}isse`, `${stem}isses`, `${stem}isse`, `${stem}issions`, `${stem}issiez`, `${stem}issent`],
    participePasse: `${stem}i`,
    auxiliaire: 'avoir',
    imperatif: [`${stem}is`, `${stem}issons`, `${stem}issez`],
  }
}

function regularRe(infinitive: string): IrregularBundle {
  const stem = infinitive.slice(0, -2)
  return {
    present: [`${stem}s`, `${stem}s`, stem, `${stem}ons`, `${stem}ez`, `${stem}ent`],
    imparfait: [`${stem}ais`, `${stem}ais`, `${stem}ait`, `${stem}ions`, `${stem}iez`, `${stem}aient`],
    futur: [`${stem}rai`, `${stem}ras`, `${stem}ra`, `${stem}rons`, `${stem}rez`, `${stem}ront`],
    conditionnel: [`${stem}rais`, `${stem}rais`, `${stem}rait`, `${stem}rions`, `${stem}riez`, `${stem}raient`],
    subjonctif: [`${stem}e`, `${stem}es`, `${stem}e`, `${stem}ions`, `${stem}iez`, `${stem}ent`],
    participePasse: `${stem}u`,
    auxiliaire: 'avoir',
    imperatif: [`${stem}s`, `${stem}ons`, `${stem}ez`],
  }
}


/** Build a bundle from a model verb by swapping the start of every form (devenir from venir). */
function fromModel(model: IrregularBundle, from: string, to: string, overrides: Partial<IrregularBundle> = {}): IrregularBundle {
  const swap = (form: string) => (form.startsWith(from) ? to + form.slice(from.length) : form)
  return {
    present: model.present.map(swap),
    imparfait: model.imparfait.map(swap),
    futur: model.futur.map(swap),
    conditionnel: model.conditionnel.map(swap),
    subjonctif: model.subjonctif.map(swap),
    participePasse: swap(model.participePasse),
    auxiliaire: model.auxiliaire,
    imperatif: model.imperatif.map(swap),
    ...overrides,
  }
}

function sixFrom(stem: string, endings: string[]) {
  return endings.map((ending) => stem + ending)
}

/** conduire, produire, construire, traduire, réduire, détruire… */
function uireVerb(infinitive: string): IrregularBundle {
  const s = infinitive.slice(0, -2) // condui
  return {
    present: [`${s}s`, `${s}s`, `${s}t`, `${s}sons`, `${s}sez`, `${s}sent`],
    imparfait: sixFrom(`${s}s`, ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
    futur: sixFrom(`${s}r`, ['ai', 'as', 'a', 'ons', 'ez', 'ont']),
    conditionnel: sixFrom(`${s}r`, ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
    subjonctif: sixFrom(`${s}s`, ['e', 'es', 'e', 'ions', 'iez', 'ent']),
    participePasse: `${s}t`,
    auxiliaire: 'avoir',
    imperatif: [`${s}s`, `${s}sons`, `${s}sez`],
  }
}

/** joindre, atteindre, craindre, peindre, éteindre, plaindre… */
function indreVerb(infinitive: string): IrregularBundle {
  const base = infinitive.slice(0, -3) // join
  const gn = `${base.slice(0, -1)}gn` // joign
  return {
    present: [`${base}s`, `${base}s`, `${base}t`, `${gn}ons`, `${gn}ez`, `${gn}ent`],
    imparfait: sixFrom(gn, ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
    futur: sixFrom(`${base}dr`, ['ai', 'as', 'a', 'ons', 'ez', 'ont']),
    conditionnel: sixFrom(`${base}dr`, ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
    subjonctif: sixFrom(gn, ['e', 'es', 'e', 'ions', 'iez', 'ent']),
    participePasse: `${base}t`,
    auxiliaire: 'avoir',
    imperatif: [`${base}s`, `${gn}ons`, `${gn}ez`],
  }
}

/** Compact irregular verb: six present forms, then stems for imparfait / future / subjunctive. */
function irregular(present: string[], imp: string, fut: string, subj: [string, string], participePasse: string, imperatif?: string[]): IrregularBundle {
  return {
    present,
    imparfait: sixFrom(imp, ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
    futur: sixFrom(fut, ['ai', 'as', 'a', 'ons', 'ez', 'ont']),
    conditionnel: sixFrom(fut, ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
    subjonctif: [`${subj[0]}e`, `${subj[0]}es`, `${subj[0]}e`, `${subj[1]}ions`, `${subj[1]}iez`, `${subj[0]}ent`],
    participePasse,
    auxiliaire: 'avoir',
    imperatif: imperatif ?? [present[0], present[3], present[4]],
  }
}

const EXTRA_IRREGULAR: Record<string, () => IrregularBundle> = {
  croire: () => irregular(['crois', 'crois', 'croit', 'croyons', 'croyez', 'croient'], 'croy', 'croir', ['croi', 'croy'], 'cru'),
  suffire: () => irregular(['suffis', 'suffis', 'suffit', 'suffisons', 'suffisez', 'suffisent'], 'suffis', 'suffir', ['suffis', 'suffis'], 'suffi'),
  vivre: () => irregular(['vis', 'vis', 'vit', 'vivons', 'vivez', 'vivent'], 'viv', 'vivr', ['viv', 'viv'], 'vécu'),
  survivre: () => irregular(['survis', 'survis', 'survit', 'survivons', 'survivez', 'survivent'], 'surviv', 'survivr', ['surviv', 'surviv'], 'survécu'),
  plaire: () => irregular(['plais', 'plais', 'plaît', 'plaisons', 'plaisez', 'plaisent'], 'plais', 'plair', ['plais', 'plais'], 'plu'),
  taire: () => irregular(['tais', 'tais', 'tait', 'taisons', 'taisez', 'taisent'], 'tais', 'tair', ['tais', 'tais'], 'tu'),
  valoir: () => ({ ...irregular(['vaux', 'vaux', 'vaut', 'valons', 'valez', 'valent'], 'val', 'vaudr', ['vaill', 'val'], 'valu'), subjonctif: ['vaille', 'vailles', 'vaille', 'valions', 'valiez', 'vaillent'] }),
  paraître: () => irregular(['parais', 'parais', 'paraît', 'paraissons', 'paraissez', 'paraissent'], 'paraiss', 'paraîtr', ['paraiss', 'paraiss'], 'paru'),
  apparaître: () => ({ ...irregular(['apparais', 'apparais', 'apparaît', 'apparaissons', 'apparaissez', 'apparaissent'], 'apparaiss', 'apparaîtr', ['apparaiss', 'apparaiss'], 'apparu'), auxiliaire: 'être' }),
  disparaître: () => irregular(['disparais', 'disparais', 'disparaît', 'disparaissons', 'disparaissez', 'disparaissent'], 'disparaiss', 'disparaîtr', ['disparaiss', 'disparaiss'], 'disparu'),
  reconnaître: () => irregular(['reconnais', 'reconnais', 'reconnaît', 'reconnaissons', 'reconnaissez', 'reconnaissent'], 'reconnaiss', 'reconnaîtr', ['reconnaiss', 'reconnaiss'], 'reconnu'),
  convaincre: () => irregular(['convaincs', 'convaincs', 'convainc', 'convainquons', 'convainquez', 'convainquent'], 'convainqu', 'convaincr', ['convainqu', 'convainqu'], 'convaincu'),
  vaincre: () => irregular(['vaincs', 'vaincs', 'vainc', 'vainquons', 'vainquez', 'vainquent'], 'vainqu', 'vaincr', ['vainqu', 'vainqu'], 'vaincu'),
  résoudre: () => irregular(['résous', 'résous', 'résout', 'résolvons', 'résolvez', 'résolvent'], 'résolv', 'résoudr', ['résolv', 'résolv'], 'résolu'),
  battre: () => irregular(['bats', 'bats', 'bat', 'battons', 'battez', 'battent'], 'batt', 'battr', ['batt', 'batt'], 'battu'),
  débattre: () => irregular(['débats', 'débats', 'débat', 'débattons', 'débattez', 'débattent'], 'débatt', 'débattr', ['débatt', 'débatt'], 'débattu'),
  combattre: () => irregular(['combats', 'combats', 'combat', 'combattons', 'combattez', 'combattent'], 'combatt', 'combattr', ['combatt', 'combatt'], 'combattu'),
  conduire: () => irregular(['conduis', 'conduis', 'conduit', 'conduisons', 'conduisez', 'conduisent'], 'conduis', 'conduir', ['conduis', 'conduis'], 'conduit'),
  craindre: () => irregular(['crains', 'crains', 'craint', 'craignons', 'craignez', 'craignent'], 'craign', 'craindr', ['craign', 'craign'], 'craint'),
  cueillir: () => irregular(['cueille', 'cueilles', 'cueille', 'cueillons', 'cueillez', 'cueillent'], 'cueill', 'cueiller', ['cueill', 'cueill'], 'cueilli'),
  accueillir: () => irregular(['accueille', 'accueilles', 'accueille', 'accueillons', 'accueillez', 'accueillent'], 'accueill', 'accueiller', ['accueill', 'accueill'], 'accueilli'),
  fuir: () => irregular(['fuis', 'fuis', 'fuit', 'fuyons', 'fuyez', 'fuient'], 'fuy', 'fuir', ['fui', 'fuy'], 'fui'),
  acquérir: () => irregular(['acquiers', 'acquiers', 'acquiert', 'acquérons', 'acquérez', 'acquièrent'], 'acquér', 'acquerr', ['acquièr', 'acquér'], 'acquis'),
  conquérir: () => irregular(['conquiers', 'conquiers', 'conquiert', 'conquérons', 'conquérez', 'conquièrent'], 'conquér', 'conquerr', ['conquièr', 'conquér'], 'conquis'),
  asseoir: () => irregular(['assieds', 'assieds', 'assied', 'asseyons', 'asseyez', 'asseyent'], 'assey', 'assiér', ['assey', 'assey'], 'assis'),
  mouvoir: () => irregular(['meus', 'meus', 'meut', 'mouvons', 'mouvez', 'meuvent'], 'mouv', 'mouvr', ['meuv', 'mouv'], 'mû'),
  émouvoir: () => irregular(['émeus', 'émeus', 'émeut', 'émouvons', 'émouvez', 'émeuvent'], 'émouv', 'émouvr', ['émeuv', 'émouv'], 'ému'),
  peindre: () => irregular(['peins', 'peins', 'peint', 'peignons', 'peignez', 'peignent'], 'peign', 'peindr', ['peign', 'peign'], 'peint'),
  admettre: () => fromModel(IRREGULAR.mettre, 'm', 'adm'),
  soumettre: () => fromModel(IRREGULAR.mettre, 'm', 'soum'),
  transmettre: () => fromModel(IRREGULAR.mettre, 'm', 'transm'),
  compromettre: () => fromModel(IRREGULAR.mettre, 'm', 'comprom'),
  omettre: () => fromModel(IRREGULAR.mettre, 'm', 'om'),
  convenir: () => fromModel(IRREGULAR.venir, 'v', 'conv', { auxiliaire: 'avoir' }),
  intervenir: () => fromModel(IRREGULAR.venir, 'v', 'interv'),
  parvenir: () => fromModel(IRREGULAR.venir, 'v', 'parv'),
  souvenir: () => fromModel(IRREGULAR.venir, 'v', 'souv'),
  contenir: () => fromModel(IRREGULAR.venir, 'v', 'cont', { auxiliaire: 'avoir' }),
  relire: () => fromModel(IRREGULAR.lire, 'l', 'rel'),
  élire: () => fromModel(IRREGULAR.lire, 'l', 'él'),
  réélire: () => fromModel(IRREGULAR.lire, 'l', 'réél'),
  réécrire: () => fromModel(IRREGULAR['écrire'], 'é', 'réé'),
  prescrire: () => fromModel(IRREGULAR['écrire'], 'écr', 'prescr'),
  reprendre: () => fromModel(IRREGULAR.prendre, 'p', 'rep'),
  surprendre: () => fromModel(IRREGULAR.prendre, 'p', 'surp'),
  entreprendre: () => fromModel(IRREGULAR.prendre, 'p', 'entrep'),
  revoir: () => fromModel(IRREGULAR.voir, 'v', 'rev'),
  décevoir: () => irregular(['déçois', 'déçois', 'déçoit', 'décevons', 'décevez', 'déçoivent'], 'décev', 'décevr', ['déçoiv', 'décev'], 'déçu'),
  apercevoir: () => irregular(['aperçois', 'aperçois', 'aperçoit', 'apercevons', 'apercevez', 'aperçoivent'], 'apercev', 'apercevr', ['aperçoiv', 'apercev'], 'aperçu'),
  courir: () => ({
    present: ['cours', 'cours', 'court', 'courons', 'courez', 'courent'],
    imparfait: ['courais', 'courais', 'courait', 'courions', 'couriez', 'couraient'],
    futur: ['courrai', 'courras', 'courra', 'courrons', 'courrez', 'courront'],
    conditionnel: ['courrais', 'courrais', 'courrait', 'courrions', 'courriez', 'courraient'],
    subjonctif: ['coure', 'coures', 'coure', 'courions', 'couriez', 'courent'],
    participePasse: 'couru',
    auxiliaire: 'avoir',
    imperatif: ['cours', 'courons', 'courez'],
  }),
  devenir: () => fromModel(IRREGULAR.venir, 'v', 'dev'),
  prévenir: () => fromModel(IRREGULAR.venir, 'v', 'prév', { auxiliaire: 'avoir' }),
  tenir: () => fromModel(IRREGULAR.venir, 'v', 't', { auxiliaire: 'avoir' }),
  retenir: () => fromModel(IRREGULAR.venir, 'v', 'ret', { auxiliaire: 'avoir' }),
  obtenir: () => fromModel(IRREGULAR.venir, 'v', 'obt', { auxiliaire: 'avoir' }),
  maintenir: () => fromModel(IRREGULAR.venir, 'v', 'maint', { auxiliaire: 'avoir' }),
  soutenir: () => fromModel(IRREGULAR.venir, 'v', 'sout', { auxiliaire: 'avoir' }),
  promettre: () => fromModel(IRREGULAR.mettre, 'm', 'prom'),
  permettre: () => fromModel(IRREGULAR.mettre, 'm', 'perm'),
  remettre: () => fromModel(IRREGULAR.mettre, 'm', 'rem'),
  décrire: () => fromModel(IRREGULAR['écrire'], 'é', 'dé'),
  inscrire: () => fromModel(IRREGULAR['écrire'], 'écr', 'inscr'),
  offrir: () => fromModel(IRREGULAR.ouvrir, 'ouv', 'off'),
  souffrir: () => fromModel(IRREGULAR.ouvrir, 'ouv', 'souff'),
  découvrir: () => fromModel(IRREGULAR.ouvrir, 'ouv', 'découv'),
  couvrir: () => fromModel(IRREGULAR.ouvrir, 'ouv', 'couv'),
  prévoir: () => fromModel(IRREGULAR.voir, 'v', 'prév', {
    futur: sixFrom('prévoir', ['ai', 'as', 'a', 'ons', 'ez', 'ont']),
    conditionnel: sixFrom('prévoir', ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
  }),
  recevoir: () => ({
    present: ['reçois', 'reçois', 'reçoit', 'recevons', 'recevez', 'reçoivent'],
    imparfait: sixFrom('recev', ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
    futur: sixFrom('recevr', ['ai', 'as', 'a', 'ons', 'ez', 'ont']),
    conditionnel: sixFrom('recevr', ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
    subjonctif: ['reçoive', 'reçoives', 'reçoive', 'recevions', 'receviez', 'reçoivent'],
    participePasse: 'reçu',
    auxiliaire: 'avoir',
    imperatif: ['reçois', 'recevons', 'recevez'],
  }),
  mourir: () => ({
    present: ['meurs', 'meurs', 'meurt', 'mourons', 'mourez', 'meurent'],
    imparfait: sixFrom('mour', ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
    futur: sixFrom('mourr', ['ai', 'as', 'a', 'ons', 'ez', 'ont']),
    conditionnel: sixFrom('mourr', ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
    subjonctif: ['meure', 'meures', 'meure', 'mourions', 'mouriez', 'meurent'],
    participePasse: 'mort',
    auxiliaire: 'être',
    imperatif: ['meurs', 'mourons', 'mourez'],
  }),
  rire: () => ({
    present: ['ris', 'ris', 'rit', 'rions', 'riez', 'rient'],
    imparfait: ['riais', 'riais', 'riait', 'riions', 'riiez', 'riaient'],
    futur: sixFrom('rir', ['ai', 'as', 'a', 'ons', 'ez', 'ont']),
    conditionnel: sixFrom('rir', ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']),
    subjonctif: ['rie', 'ries', 'rie', 'riions', 'riiez', 'rient'],
    participePasse: 'ri',
    auxiliaire: 'avoir',
    imperatif: ['ris', 'rions', 'riez'],
  }),
  sourire: () => fromModel(EXTRA_IRREGULAR.rire(), 'r', 'sour'),
  falloir: () => ({
    present: ['—', '—', 'faut', '—', '—', '—'],
    imparfait: ['—', '—', 'fallait', '—', '—', '—'],
    futur: ['—', '—', 'faudra', '—', '—', '—'],
    conditionnel: ['—', '—', 'faudrait', '—', '—', '—'],
    subjonctif: ['—', '—', 'faille', '—', '—', '—'],
    participePasse: 'fallu',
    auxiliaire: 'avoir',
    imperatif: ['—', '—', '—'],
  }),
  pleuvoir: () => ({
    present: ['—', '—', 'pleut', '—', '—', '—'],
    imparfait: ['—', '—', 'pleuvait', '—', '—', '—'],
    futur: ['—', '—', 'pleuvra', '—', '—', '—'],
    conditionnel: ['—', '—', 'pleuvrait', '—', '—', '—'],
    subjonctif: ['—', '—', 'pleuve', '—', '—', '—'],
    participePasse: 'plu',
    auxiliaire: 'avoir',
    imperatif: ['—', '—', '—'],
  }),
}

function resolveBundle(infinitive: string): IrregularBundle | null {
  const key = infinitive.normalize('NFC').toLowerCase()
  if (IRREGULAR[key]) return IRREGULAR[key]
  if (EXTRA_IRREGULAR[key]) return EXTRA_IRREGULAR[key]()
  if (/uire$/.test(key)) return uireVerb(key)
  if (/[aeo]indre$/.test(key)) return indreVerb(key)
  if (key.endsWith('er') || key.endsWith('é')) return regularEr(key.endsWith('é') ? key.slice(0, -1) + 'er' : key)
  if (key.endsWith('ir')) return regularIr(key)
  if (key.endsWith('re')) return regularRe(key)
  return null
}

export function isConjugableVerb(word: VocabularyWord) {
  if (word.part_of_speech !== 'verb') return false
  const w = word.word.normalize('NFC').toLowerCase()
  if (IRREGULAR[w]) return true
  if (w.startsWith("s'") || w.startsWith('s’')) return true
  return /(?:er|ir|re)$/i.test(w)
}

function rowsForTense(vocabId: string, infinitive: string, tense: Tense, bundle: IrregularBundle): VerbConjugation[] {
  const auxPresent = bundle.auxiliaire === 'être' ? ETRE_PRESENT : AVOIR_PRESENT
  const auxImparfait = bundle.auxiliaire === 'être' ? ETRE_IMPARFAIT : AVOIR_IMPARFAIT
  const auxFutur = bundle.auxiliaire === 'être' ? ETRE_FUTUR : AVOIR_FUTUR
  const auxCond = bundle.auxiliaire === 'être' ? ETRE_COND : AVOIR_COND
  const slug = infinitive.replace(/[^a-zàâäéèêëïîôùûüç']/gi, '')

  const mapForms = (forms: string[], tenseName: Tense, startIndex: number) =>
    forms.map((form, index) => ({
      id: `gen-${slug}-${tenseName}-${index + 1}`,
      vocab_id: vocabId,
      tense: tenseName,
      pronoun: PRONOUNS[index],
      form,
      order_index: startIndex + index,
    }))

  const mapCompound = (auxForms: string[], tenseName: Tense, startIndex: number) =>
    withAux(auxForms, bundle.participePasse, bundle.auxiliaire).map((form, index) => ({
      id: `gen-${slug}-${tenseName}-${index + 1}`,
      vocab_id: vocabId,
      tense: tenseName,
      pronoun: PRONOUNS[index],
      form: index === 0 ? elideJeCompound(form) : form,
      order_index: startIndex + index,
    }))

  switch (tense) {
    case 'Présent':
      return mapForms(bundle.present, tense, 1)
    case 'Imparfait':
      return mapForms(bundle.imparfait, tense, 10)
    case 'Futur simple':
      return mapForms(bundle.futur, tense, 20)
    case 'Conditionnel présent':
      return mapForms(bundle.conditionnel, tense, 30)
    case 'Subjonctif présent':
      return mapForms(bundle.subjonctif, tense, 40)
    case 'Passé composé':
      return mapCompound(auxPresent, tense, 50)
    case 'Plus-que-parfait':
      return mapCompound(auxImparfait, tense, 60)
    case 'Futur antérieur':
      return mapCompound(auxFutur, tense, 70)
    case 'Conditionnel passé':
      return mapCompound(auxCond, tense, 80)
    case 'Impératif':
      return [
        { id: `gen-${slug}-imp-1`, vocab_id: vocabId, tense, pronoun: 'tu', form: bundle.imperatif[0], order_index: 90 },
        { id: `gen-${slug}-imp-2`, vocab_id: vocabId, tense, pronoun: 'nous', form: bundle.imperatif[1], order_index: 91 },
        { id: `gen-${slug}-imp-3`, vocab_id: vocabId, tense, pronoun: 'vous', form: bundle.imperatif[2], order_index: 92 },
      ]
    default:
      return []
  }
}

/** Verbs that take être in the passé composé (movement / change of state). */
const ETRE_VERBS = new Set([
  'aller', 'venir', 'revenir', 'devenir', 'arriver', 'partir', 'repartir', 'rester', 'entrer', 'rentrer',
  'sortir', 'tomber', 'naître', 'mourir', 'monter', 'descendre', 'retourner', 'passer', 'apparaître',
])

const REFLEXIVE = ['me', 'te', 'se', 'nous', 'vous', 'se']
const IMPERATIVE_PRONOUN = ['toi', 'nous', 'vous']

function startsWithVowelSound(form: string) {
  return /^[aeiouyàâäéèêëïîôùûüh]/i.test(form)
}

function withReflexive(pronoun: string, form: string) {
  if ((pronoun === 'me' || pronoun === 'te' || pronoun === 'se') && startsWithVowelSound(form)) return `${pronoun[0]}'${form}`
  return `${pronoun} ${form}`
}

/** lever → je lève, je lèverai (e becomes è when the next syllable is silent). */
function accentMuteE(bundle: IrregularBundle, infinitive: string): IrregularBundle {
  const match = infinitive.match(/^(.*)e([lmnprsv])er$/)
  if (!match || /(?:eler|eter)$/.test(infinitive) && ['appeler', 'jeter', 'rappeler', 'épeler'].includes(infinitive)) return bundle
  const stem = `${match[1]}e${match[2]}`
  const accented = `${match[1]}è${match[2]}`
  const fix = (form: string) => (form.startsWith(`${stem}e`) && !form.startsWith(`${stem}ez`) ? accented + form.slice(stem.length) : form)
  return {
    ...bundle,
    present: bundle.present.map(fix),
    futur: bundle.futur.map(fix),
    conditionnel: bundle.conditionnel.map(fix),
    subjonctif: bundle.subjonctif.map(fix),
    imperatif: bundle.imperatif.map(fix),
  }
}

/** préférer → je préfère, ils préfèrent (é becomes è when the ending is silent). Future keeps é. */
function accentClosedE(bundle: IrregularBundle, infinitive: string): IrregularBundle {
  const match = infinitive.match(/^(.*)é([^aeiouyéèêëàâîïôûü]+)er$/)
  if (!match) return bundle
  const stem = `${match[1]}é${match[2]}`
  const accented = `${match[1]}è${match[2]}`
  const silent = (form: string) => form.startsWith(stem) && /^(e|es|ent)$/.test(form.slice(stem.length))
  const fix = (form: string) => (silent(form) ? accented + form.slice(stem.length) : form)
  return { ...bundle, present: bundle.present.map(fix), subjonctif: bundle.subjonctif.map(fix), imperatif: bundle.imperatif.map(fix) }
}

/** Build full conjugation tables for a vocabulary verb (also se lever, s’habiller…). */
export function conjugateVerb(word: VocabularyWord): VerbConjugation[] {
  if (!isConjugableVerb(word)) return []
  const infinitive = word.word.normalize('NFC').toLowerCase().replace(/’/g, "'")
  const reflexive = infinitive.match(/^(?:se |s')(.+)$/)
  const base = reflexive ? reflexive[1] : infinitive
  let bundle = resolveBundle(base)
  if (!bundle) return []
  bundle = accentClosedE(accentMuteE(bundle, base), base)
  if (reflexive || ETRE_VERBS.has(base)) bundle = { ...bundle, auxiliaire: 'être' }
  const rows = TENSES.flatMap((tense) => rowsForTense(word.id, base, tense, bundle))
  if (!reflexive) return rows
  return rows.map((row) => {
    if (row.tense === 'Impératif') {
      const index = ['tu', 'nous', 'vous'].indexOf(row.pronoun)
      return { ...row, form: `${row.form}-${IMPERATIVE_PRONOUN[index]}` }
    }
    const index = PRONOUNS.indexOf(row.pronoun as (typeof PRONOUNS)[number])
    const form = row.form.replace(/^j'/, '')
    return { ...row, form: withReflexive(REFLEXIVE[index] ?? 'se', form) }
  })
}

export function conjugationsForWord(word: VocabularyWord, authored: VerbConjugation[] = []) {
  const generated = conjugateVerb(word)
  if (!generated.length) return authored.filter((item) => item.vocab_id === word.id)
  // Prefer generated full tables; authored present-only tables are superseded.
  return generated
}

export const CONJUGATION_TENSES = TENSES
