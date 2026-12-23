// Sources (WebSearch only; facts kept to what these results cover):
// https://elon.io/grammar/french/regional/numbers-belgian-swiss , https://www.encyclopedie-linguistique.fr/langues-regionales-et-francophonie/septante-nonante/ ,
//   https://numbersinfrench.com/numbers-in-swiss-french/ and https://numbersinfrench.com/huitante/
//   (septante and nonante in Belgium and Switzerland; huitante in part of French-speaking Switzerland, by canton)
// https://resterconnecte.com/communication-et-education/langues/comment-les-belges-disent-70-80-90 and
//   https://en.wikipedia.org/wiki/Belgicism_(French) (Belgians say septante, nonante, but quatre-vingts for 80)
// https://www.yapaslefeuaulac.ch/les-repas-a-la-bonne-heure/ , https://too-french.com/decouvrir-la-francophonie/francais-belgique-suisse-differences-connaitre/
//   and https://fr.wikipedia.org/wiki/Souper (déjeuner / dîner / souper = morning / noon / evening in Belgium and Switzerland)
// https://www.alliancefrancaise.ca/en/community/blog/your-summer-travel-guide-to-francophone-expressions/ (Québec: déjeuner, dîner, souper;
//   already used in m17-u3)
// https://en.wikipedia.org/wiki/Natel (natel = mobile phone in Switzerland) ; https://www.rtbf.be/mot-cle/gsm and
//   https://lepetitjournal.com/belgique/comprendre-serie-belgitude-episode-2-termes-officiels-connaitre (GSM = mobile phone in Belgium)
// https://vitrinelinguistique.oqlf.gouv.qc.ca/redirection/ficheuid/8361442 (OQLF: « fin de semaine ») and
//   https://vitrinelinguistique.oqlf.gouv.qc.ca/la-redaction-et-la-communication/redaction-administrative-et-commerciale/correspondance/courriel (OQLF: « courriel »)
// https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8393991/telephone-cellulaire (OQLF: « téléphone cellulaire », Québec usage)
// The Brussels client, the Lausanne partner team, Nathalie Dubois and Julien Rochat are invented for the story.
// Cast: docs/CAST.md (Lucas, Brazilian, IT in Lyon, leads Inès and Hugo; Chloé, Canadian from Montréal, 1st floor, tu;
//   Sophie, Alliance française). Calendar check: 5 February 2029 is a Monday; 20 February 2029 is a Tuesday.
// New cast facts: in February 2029 Lucas's company starts a project with a client in Brussels (project lead Nathalie Dubois, vous)
//   and a partner team in Lausanne (engineer Julien Rochat, vous); Lucas goes to Brussels on Tuesday 20 February.
//   The Alliance française holds a francophonie festival at the end of February (see unit 5).
import { ex, type UnitSpec } from '@/lib/units/kit'

const e = ex('m34u1')

export const M34U1: UnitSpec = {
  id: '22222222-0000-0000-0000-000000003401',
  key: 'm34u1',
  homeTitle: 'Septante, nonante et dîner',
  homeFocus: 'Belgian, Swiss, Québec French; contrast: alors que, là où',
  title: 'Varieties of French: Belgium, Switzerland, Québec',
  goal: 'follow a work call in Belgian and Swiss French (septante, nonante, huitante, dîner at noon, GSM, natel), know the Québec words for meals, email and weekend, and compare usages with alors que, tandis que, là où, contrairement à and de même que.',
  words: [
    {
      group: 'Numbers, meals and phones across borders',
      items: [
        { fr: 'septante', en: 'seventy (Belgium, Switzerland; France: soixante-dix)', pos: 'number', example: ['Nous avons septante-deux utilisateurs.', 'We have seventy-two users.'] },
        { fr: 'huitante', en: 'eighty (part of French-speaking Switzerland; France and Belgium: quatre-vingts)', pos: 'number' },
        { fr: 'nonante', en: 'ninety (Belgium, Switzerland; France: quatre-vingt-dix)', pos: 'number', example: ['Le rapport fait nonante pages.', 'The report is ninety pages long.'] },
        { fr: 'souper', en: 'to have the evening meal (Belgium, Switzerland, Québec; France: dîner)', pos: 'verb', example: ['Le soir, on soupe vers sept heures.', 'In the evening, we have dinner around seven.'] },
        { fr: 'GSM', en: 'mobile phone (Belgium; France: un portable)', pos: 'noun', gender: 'masculine' },
        { fr: 'natel', en: 'mobile phone (Switzerland; France: un portable)', pos: 'noun', gender: 'masculine' },
        { fr: 'courriel', en: 'email (the Québec word, also official in France; everyday France: un mail)', pos: 'noun', gender: 'masculine' },
        { fr: 'fin de semaine', en: 'weekend (Québec; France: le week-end)', pos: 'phrase', gender: 'feminine' },
      ],
    },
    {
      group: 'Comparing usages',
      items: [
        { fr: 'alors que', en: 'whereas; while (contrast between two facts)', pos: 'conjunction', example: ['En Belgique, on dit septante, alors qu’en France on dit soixante-dix.', 'In Belgium people say septante, whereas in France they say soixante-dix.'] },
        { fr: 'tandis que', en: 'whereas; while (contrast, a little more written)', pos: 'conjunction' },
        { fr: 'contrairement à', en: 'unlike; contrary to (+ noun)', pos: 'phrase' },
        { fr: 'à la différence de', en: 'unlike; as opposed to (+ noun)', pos: 'phrase' },
        { fr: 'de même que', en: 'just as; in the same way as', pos: 'phrase' },
        { fr: 'là où', en: 'where (contrast: là où X dit…, Y dit… = where X says…, Y says…)', pos: 'phrase' },
        { fr: 'usage', en: 'usage; the way people really speak (l’usage)', pos: 'noun', gender: 'masculine' },
        { fr: 'belgicisme', en: 'a word or phrase typical of Belgian French', pos: 'noun', gender: 'masculine' },
        { fr: 'helvétisme', en: 'a word or phrase typical of Swiss French', pos: 'noun', gender: 'masculine' },
        { fr: 'québécisme', en: 'a word or phrase typical of Québec French', pos: 'noun', gender: 'masculine' },
      ],
    },
    {
      group: 'Also in the story',
      items: [
        { fr: 'février', en: 'February', pos: 'noun', gender: 'masculine' },
        { fr: 'animer', en: 'to lead; to run (a meeting)', pos: 'verb' },
        { fr: 'belge', en: 'Belgian', pos: 'adjective' },
        { fr: 'discussion', en: 'discussion', pos: 'noun', gender: 'feminine' },
        { fr: 'utilisateur', en: 'user', pos: 'noun', gender: 'masculine' },
        { fr: 'par contre', en: 'on the other hand; however', pos: 'phrase' },
        { fr: 'certains', en: 'some; certain (plural)', pos: 'determiner' },
        { fr: 'souci', en: 'problem; worry', pos: 'noun', gender: 'masculine' },
        { fr: 'simplement', en: 'simply; just', pos: 'adverb' },
        { fr: 'portable', en: 'mobile phone (France); laptop', pos: 'noun', gender: 'masculine' },
        { fr: 'plutôt', en: 'rather', pos: 'adverb' },
        { fr: 'exister', en: 'to exist', pos: 'verb' },
        { fr: 'dessiner', en: 'to draw', pos: 'verb' },
        { fr: 'détail', en: 'detail', pos: 'noun', gender: 'masculine' },
        { fr: 'c’est-à-dire', en: 'that is to say; I mean', pos: 'phrase' },
        { fr: 'merci d’avance', en: 'thanks in advance', pos: 'phrase' },
        { fr: 'visioconférence', en: 'video call; video conference', pos: 'noun', gender: 'feminine' },
        { fr: 'Bruxelles', en: 'Brussels', pos: 'noun' },
        { fr: 'Lausanne', en: 'Lausanne (a city in French-speaking Switzerland)', pos: 'noun' },
        { fr: 'partenaire', en: 'partner', pos: 'adjective' },
        { fr: 'Nathalie Dubois', en: 'Nathalie Dubois (project lead in Brussels, invented)', pos: 'phrase' },
        { fr: 'Nathalie', en: 'Nathalie (first name)', pos: 'noun' },
        { fr: 'Julien Rochat', en: 'Julien Rochat (engineer in Lausanne, invented)', pos: 'phrase' },
        { fr: 'Julien', en: 'Julien (first name)', pos: 'noun' },
        { fr: 'cheffe de projet', en: 'project lead (woman)', pos: 'phrase', gender: 'feminine' },
        { fr: 'phase de test', en: 'test phase', pos: 'phrase', gender: 'feminine' },
        { fr: 'septante-deux', en: 'seventy-two (Belgium, Switzerland)', pos: 'number' },
        { fr: 'soixante-douze', en: 'seventy-two', pos: 'number' },
        { fr: 'soixante-dix', en: 'seventy', pos: 'number' },
        { fr: 'quatre-vingt-dix', en: 'ninety', pos: 'number' },
        { fr: 'quatre-vingts', en: 'eighty', pos: 'number' },
        { fr: 'septante-huit', en: 'seventy-eight (Belgium, Switzerland)', pos: 'number' },
        { fr: 'soixante-dix-huit', en: 'seventy-eight', pos: 'number' },
        { fr: 'huitante-deux', en: 'eighty-two (part of Switzerland)', pos: 'number' },
        { fr: 'carnet', en: 'notebook', pos: 'noun', gender: 'masculine' },
        { fr: 'Suisse romande', en: 'French-speaking Switzerland', pos: 'phrase', gender: 'feminine' },
        { fr: 'canton', en: 'canton (a Swiss state)', pos: 'noun', gender: 'masculine' },
        { fr: 'plaisanter', en: 'to joke', pos: 'verb' },
        { fr: 'craindre', en: 'to fear', pos: 'verb' },
        { fr: 'midi et demi', en: 'half past twelve (noon)', pos: 'phrase' },
        { fr: 'perplexe', en: 'puzzled', pos: 'adjective' },
        { fr: 'palier', en: 'landing (of a staircase)', pos: 'noun', gender: 'masculine' },
        { fr: 'protester', en: 'to protest', pos: 'verb' },
        { fr: 'plutôt que', en: 'rather than', pos: 'phrase' },
        { fr: 'faute', en: 'mistake; error', pos: 'noun', gender: 'feminine' },
        { fr: 'colonne', en: 'column', pos: 'noun', gender: 'feminine' },
        { fr: 'tableau', en: 'table; chart', pos: 'noun', gender: 'masculine' },
        { fr: 'stand', en: 'stand; booth', pos: 'noun', gender: 'masculine' },
        { fr: 'fête de la francophonie', en: 'francophonie festival', pos: 'phrase', gender: 'feminine' },
        { fr: 'Alliance française', en: 'Alliance française (French language school)', pos: 'phrase', gender: 'feminine' },
        { fr: 'quarante-cinq', en: 'forty-five', pos: 'number' },
        { fr: 'semaine passée', en: 'last week (common in Belgium; France: la semaine dernière)', pos: 'phrase', gender: 'feminine' },
        { fr: 'entendu', en: 'understood; agreed (formal “OK”)', pos: 'interjection' },
      ],
    },
  ],
  chunks: [
    ['Chez nous, on dit…', 'Where I come from, we say…'],
    ['Pardon, vous pouvez répéter le chiffre ?', 'Sorry, can you repeat the number?'],
    ['Septante-deux, c’est bien soixante-douze ?', 'Seventy-two (septante-deux) is soixante-douze, right?'],
    ['On dîne ensemble à midi.', 'We’ll have lunch together at noon (Belgium, Switzerland, Québec).'],
    ['Appelez-moi sur mon GSM.', 'Call me on my mobile (Belgium).'],
    ['Ce n’est pas une faute, c’est un usage régional.', 'It’s not a mistake, it’s a regional usage.'],
    ['Ça veut dire quoi, exactement ?', 'What does it mean, exactly?'],
  ],
  sections: [
    {
      title: '70, 80, 90 on both sides of the border',
      lines: [
        'In France, 70, 80 and 90 are built on old counting by twenties: *soixante-dix* (60 + 10), *quatre-vingts* (4 × 20), *quatre-vingt-dix* (4 × 20 + 10).',
        'In **Belgium** and **Switzerland**, 70 and 90 are simple words: *septante* (70) and *nonante* (90). They work like *soixante* or *cinquante*: *septante et un* (71), *septante-deux* (72), *nonante-neuf* (99).',
        '80 is the tricky one. **Belgium** keeps *quatre-vingts*, like France. In **part of French-speaking Switzerland** (it depends on the canton) people say *huitante*: *huitante-deux* = 82.',
        'Practical rule: you don’t need to *say* septante, but you must *understand* it. If you are not sure, check: *Septante-deux, c’est bien soixante-douze ?*',
      ],
    },
    {
      title: 'Three meals, two systems',
      lines: [
        '**France**: *le petit-déjeuner* (morning) · *le déjeuner* (noon) · *le dîner* (evening).',
        '**Belgium, Switzerland, Québec**: *le déjeuner* (morning) · *le dîner* (noon) · *le souper* (evening). The verbs follow: *on déjeune* le matin, *on dîne* à midi, *on soupe* le soir.',
        'So *« On dîne ensemble à midi et demi »* in Brussels is a lunch invitation. In Lyon, *« Venez dîner samedi »* means an evening meal.',
        'When you are not sure, ask about the time, not the word: *C’est à quelle heure ?*',
      ],
    },
    {
      title: 'Contrast: alors que, tandis que, là où (+ a full sentence)',
      lines: [
        'You met *alors que* and *contrairement à* in Module 33 to compare two documents. Here they compare **two ways of speaking**, and you add a C1 favourite: *là où*.',
        '*alors que* and *tandis que* join **two facts that differ**. After them comes a full clause with a verb in the **indicative** (no subjunctive): *En Belgique, on dit nonante, **alors qu’**en France on dit quatre-vingt-dix.*',
        '*tandis que* means the same and sounds a little more written: *Les Lyonnais dînent le soir, **tandis que** les Bruxellois dînent à midi.*',
        'Put a comma before them when they contrast. Without contrast, both can also mean “while, at the same time” — the context tells you.',
        'Before **a noun**, use *contrairement à* or *à la différence de*: ***Contrairement à** la France, la Belgique dit septante.* · ***À la différence de** Julien, Nathalie dit quatre-vingts.* (*à + le* = *au*: *contrairement au Québec*.)',
        '***Là où*** + clause = “where (one says X), (another says Y)”, a very natural way to contrast usages: ***Là où** un Lyonnais dit soixante-dix, un Bruxellois dit septante.*',
        'For a **similarity**, use *de même que*: *Les Belges dînent à midi, **de même que** les Québécois.*',
      ],
    },
    {
      title: 'Everyday words that change',
      lines: [
        'Mobile phone: *un portable* (France) · *un GSM* (Belgium) · *un natel* (Switzerland) · *un cellulaire* (Québec).',
        'Email: *un mail* or *un e-mail* (everyday France) · *un courriel* (Québec, and the official French term).',
        'Weekend: *le week-end* (France) · *la fin de semaine* (Québec).',
        'A *belgicisme*, *helvétisme* or *québécisme* is **not a mistake**: it is the normal usage of millions of speakers. At C1 level, you recognise them and choose your own words according to the people in front of you.',
      ],
    },
  ],
  traps: [
    '*septante* is 70, not 17 (*dix-sept*); *nonante* is 90, not 19 (*dix-neuf*).',
    'Belgians say *quatre-vingts* for 80. *huitante* belongs to part of Switzerland only.',
    'An invitation *« à dîner »* in Brussels, Geneva or Montréal is at noon. Don’t arrive at 8 p.m.!',
    '*alors que* + indicative: *alors qu’en France on dit*, never *alors qu’en France on dise* (the subjunctive comes after *bien que*, not after *alors que*).',
    'Portuguese *enquanto* covers two ideas: time = *pendant que* (*pendant que je travaille*), contrast = *alors que / tandis que*. And *contrairement à* takes a noun: never *contrairement que*.',
  ],
  reading: [
    'Lundi 5 février 2029, neuf heures. Dans une petite salle du bureau, Lucas lance une visioconférence. Son entreprise commence un nouveau projet avec un client à Bruxelles et une équipe partenaire à Lausanne, en Suisse. Pour la première fois, Lucas va animer toute une réunion en français avec trois accents différents.',
    'Nathalie Dubois, la cheffe de projet belge, ouvre la discussion. Elle dit : « Bonjour à tous ! Pour la phase de test, nous avons septante-deux utilisateurs, et le rapport fait déjà nonante pages. »',
    'Lucas écrit vite dans son carnet : 62 ? 72 ? Il hésite, puis il demande : « Pardon, vous pouvez répéter le chiffre ? Septante-deux, c’est bien soixante-douze ? »',
    'Nathalie sourit et répond : « Exactement. En Belgique, on dit septante et nonante, alors qu’en France on dit soixante-dix et quatre-vingt-dix. Par contre, pour 80, nous disons quatre-vingts, comme vous. »',
    'Julien Rochat, l’ingénieur de Lausanne, ajoute : « Chez nous, en Suisse romande, on dit aussi septante et nonante. Et dans certains cantons, on dit même huitante. Moi, j’ai huitante-deux collègues sur ce projet… Non, je plaisante, nous sommes huit ! »',
    'Tout le monde rit, et la réunion continue. Contrairement à ce que Lucas craignait, il comprend presque tout. À la fin, Nathalie dit : « Venez à Bruxelles le mardi 20 février ! On travaille le matin, et on dîne ensemble à midi et demi. Si vous avez un souci, appelez-moi sur mon GSM. »',
    'Julien dit à son tour : « Et si un jour vous passez par Lausanne, je vous envoie mon numéro de natel. »',
    'Après la réunion, Lucas est perplexe. Il demande à Inès : « Dîner à midi et demi ? Je croyais que le dîner, c’était le soir ! »',
    'Inès rit et lui explique : « En France, oui. Mais en Belgique et en Suisse, le déjeuner, c’est le matin, le dîner, c’est à midi, et le souper, c’est le soir. Et un GSM ou un natel, c’est simplement un portable. »',
    'Le soir, sur le palier, Lucas raconte sa journée à Chloé. Elle dit : « Au Québec, c’est comme en Belgique pour les repas : on déjeune le matin, on dîne à midi et on soupe le soir. Tandis que vous, les Français, vous dînez à huit heures ! »',
    'Lucas proteste : « Je ne suis pas français, moi, je suis brésilien ! »',
    'Chloé continue : « Là où un Français écrit un mail, nous, on écrit un courriel, et on part en fin de semaine plutôt qu’en week-end. Ce ne sont pas des fautes. Ce sont des québécismes, de même qu’il existe des belgicismes et des helvétismes. »',
    'Avant de dormir, Lucas ouvre un nouveau carnet. Sur la première page, il dessine un tableau avec trois colonnes : France, Belgique et Suisse, Québec. Dans la première colonne, il écrit soixante-dix, dîner le soir, portable. Dans les autres, septante, dîner à midi, GSM ou natel. Il pense à la fête de la francophonie que Sophie prépare à l’Alliance française pour la fin du mois. Il a trouvé le titre de son stand : « Un français, plusieurs usages ».',
  ],
  dialogue: {
    title: 'Checking the details of the Brussels trip',
    setting: 'Lucas phones Nathalie Dubois, the Brussels project lead, a week before his visit. New work contact: vous.',
    lines: [
      ['Nathalie', 'Allô, Lucas ? C’est Nathalie, de Bruxelles. Vous avez reçu mon courriel ?', 'Hello, Lucas? It’s Nathalie, from Brussels. Did you get my email?'],
      ['Lucas', 'Oui, merci. Je voulais vérifier deux ou trois détails, si vous avez une minute.', 'Yes, thank you. I wanted to check two or three details, if you have a minute.'],
      ['Nathalie', 'Bien sûr, je vous écoute.', 'Of course, I’m listening.'],
      ['Lucas', 'Mon train arrive à onze heures quarante-cinq. C’est assez tôt pour la réunion ?', 'My train arrives at eleven forty-five. Is that early enough for the meeting?'],
      ['Nathalie', 'C’est parfait. On aura juste le temps d’aller dîner avant de commencer.', 'That’s perfect. We’ll just have time to go for lunch before we start.'],
      ['Lucas', 'Dîner à midi, donc. Je commence à comprendre !', '“Dîner” at noon, then. I’m starting to understand!'],
      ['Nathalie', 'Voilà. Et le soir, on soupe avec toute l’équipe, vers sept heures.', 'That’s it. And in the evening, we have dinner with the whole team, around seven.'],
      ['Lucas', 'Pardon, vous pouvez répéter le nombre d’utilisateurs pour le test ?', 'Sorry, could you repeat the number of users for the test?'],
      ['Nathalie', 'Septante-huit. Six de plus que la semaine passée.', 'Seventy-eight. Six more than last week.'],
      ['Lucas', 'Septante-huit, c’est-à-dire soixante-dix-huit en France. C’est noté.', '“Septante-huit”, that is, “soixante-dix-huit” in France. Noted.'],
      ['Nathalie', 'À la différence de Julien, vous ne dites pas encore huitante, j’espère ?', 'Unlike Julien, you don’t say “huitante” yet, I hope?'],
      ['Lucas', 'Pas encore ! Mais j’ai déjà un carnet pour les belgicismes.', 'Not yet! But I already have a notebook for Belgian expressions.'],
      ['Nathalie', 'Très bien. Si vous êtes perdu à la gare, appelez-moi sur mon GSM.', 'Very good. If you’re lost at the station, call me on my mobile.'],
      ['Lucas', 'Entendu. À mardi, alors, et merci d’avance pour le dîner !', 'Understood. See you Tuesday, then, and thanks in advance for lunch!'],
    ],
  },
  exercises: [
    e.match(
      [['septante', 'seventy'], ['nonante', 'ninety'], ['huitante', 'eighty (part of Switzerland)'], ['le GSM', 'mobile phone (Belgium)'], ['le courriel', 'email'], ['la fin de semaine', 'weekend (Québec)']],
      'Regional words: *septante* (70), *nonante* (90), *huitante* (80, part of Switzerland), *GSM* (Belgium), *courriel* and *fin de semaine* (Québec).',
    ),
    e.read('« Septante-deux, c’est bien soixante-douze ? » What does it mean?', 'Seventy-two (septante-deux) is soixante-douze, right?', ['Is seventy-two more than sixty-two?', 'Septante-deux is seventeen-two, isn’t it?'], '*septante* = 70, so *septante-deux* = 72 = *soixante-douze*. *c’est bien… ?* asks for confirmation.'),
    e.read('« On travaille le matin, et on dîne ensemble à midi et demi. » What does it mean (in Brussels)?', 'We work in the morning and have lunch together at half past twelve.', ['We work in the morning and have dinner together at half past eight.', 'We work until half past twelve and then have breakfast.'], 'In Belgium, *dîner* = to have lunch (the noon meal).'),
    e.read('« Contrairement à ce que Lucas craignait, il comprend presque tout. » What does it mean?', 'Unlike what he feared, he understands almost everything.', ['As he feared, he understands almost nothing.', 'Contrary to his manager, he understands everything.'], '*contrairement à ce que* = contrary to what; *craindre* = to fear.'),
    e.tf('In Belgium, 80 is « quatre-vingts », as in France.', true, 'Belgium says *septante* and *nonante*, but *quatre-vingts*. *huitante* is used in part of Switzerland.', 'grammar', 'grammar'),
    e.tf('« alors que » is followed by the subjunctive.', false, '*alors que* + indicative: *alors qu’en France on dit…* The subjunctive comes after *bien que*.', 'grammar', 'grammar'),
    e.mcq('A Belgian colleague says « nonante-cinq ». How much is it?', '95', ['19', '75'], '*nonante* = 90, so *nonante-cinq* = 95 (*quatre-vingt-quinze* in France).', 'numbers'),
    e.mcq('In Lausanne, a friend says « On dîne ensemble ? » at 11 a.m. She means…', 'lunch', ['breakfast', 'an evening meal'], 'Switzerland, Belgium, Québec: *déjeuner* (morning), *dîner* (noon), *souper* (evening).', 'meaning'),
    e.mcq('Choose the connector: « Les Lyonnais dînent le soir, ___ les Bruxellois dînent à midi. »', 'tandis que', ['contrairement à', 'pendant que'], 'Two full sentences in contrast: *tandis que* (or *alors que*). *contrairement à* needs a noun; *pendant que* is only about time.', 'grammar'),
    e.mcq('Choose the correct sentence.', 'Contrairement à la France, la Belgique dit septante.', ['Contrairement que la France, la Belgique dit septante.', 'Alors que la France, la Belgique dit septante.'], '*contrairement à* + noun. *alors que* needs a full clause with a verb.', 'grammar'),
    e.cloze('En Belgique, on dit nonante, ___ qu’en France on dit quatre-vingt-dix.', ['alors', 'tandis'], '*alors que* / *tandis que* + a full clause.', 'grammar'),
    e.cloze('___ la France, le Québec dit « courriel » dans la vie de tous les jours. (unlike)', ['Contrairement à', 'À la différence de', 'A la différence de'], '*contrairement à* / *à la différence de* + noun.', 'grammar'),
    e.cloze('Les Belges dînent à midi, de ___ que les Québécois.', ['même'], '*de même que* = just as (similarity).', 'grammar'),
    e.cloze('___ où un Lyonnais dit portable, un Bruxellois dit GSM.', ['Là', 'La'], '*là où* + clause contrasts two usages.', 'grammar'),
    e.cloze('Au Québec, le soir, nous ___ vers six heures. (souper, présent)', ['soupons'], '*souper* is a regular -er verb: *nous soupons*.', 'grammar'),
    e.conj('souper', 'Présent', 'on', ['on soupe', 'soupe'], 'Regular -er verb: *on soupe*.'),
    e.conj('dîner', 'Futur simple', 'nous', ['nous dînerons', 'dînerons'], 'Infinitive + future endings: *nous dînerons*.'),
    e.conj('craindre', 'Imparfait', 'il', ['il craignait', 'craignait'], '*craindre* → *nous craignons* → *il craignait*.'),
    e.reply('A Belgian client says on the phone: « Le budget est de septante-huit mille euros. » You are not sure.', 'You say:', 'Pardon, septante-huit, c’est bien soixante-dix-huit ?', ['Pardon, septante-huit, c’est bien dix-sept-huit ?', 'Pardon, tu peux répéter le chiffre ?'], 'Check the number politely, with *vous*-register (no *tu* with a client): *c’est bien… ?*'),
    e.reply('A Swiss colleague: « Je t’envoie mon numéro de natel. »', 'You answer:', 'Merci, je l’enregistre dans mon portable.', ['Merci, mais je n’ai pas de voiture.', 'Merci, je n’aime pas la télévision.'], '*un natel* = a mobile phone (Switzerland).'),
    e.register('You write to the Brussels client to accept the lunch on 20 February.', 'Madame, je vous remercie pour votre invitation et je serai ravi de dîner avec l’équipe le 20 février.', ['Salut Nathalie, ok pour le dej, à plus !', 'Je viens manger, c’est bon.'], 'A first written reply to a client: *Madame*, *je vous remercie*, *je serai ravi de…*'),
    e.order('En Belgique on dit septante alors qu’en France on dit soixante-dix', 'In Belgium they say septante whereas in France they say soixante-dix', 'Fact 1, then *alors que* + fact 2.'),
    e.order('À midi on dîne et le soir on soupe', 'At noon we have lunch and in the evening we have dinner', 'The Belgian, Swiss and Québec meal system.'),
    e.toFrench('Unlike France, Switzerland says nonante.', ['Contrairement à la France, la Suisse dit nonante', 'À la différence de la France, la Suisse dit nonante', 'Contrairement à la France, en Suisse on dit nonante', 'Contrairement à la France, en Suisse, on dit nonante', 'À la différence de la France, en Suisse on dit nonante', 'Contrairement à la France, les Suisses disent nonante'], '*contrairement à* / *à la différence de* + noun.'),
    e.toFrench('Call me on my mobile.', ['Appelez-moi sur mon portable', 'Appelle-moi sur mon portable', 'Appelez-moi sur mon GSM', 'Appelle-moi sur mon GSM', 'Appelez-moi sur mon natel', 'Appelle-moi sur mon natel', 'Appelez-moi sur mon cellulaire', 'Appelle-moi sur mon cellulaire'], '*appeler quelqu’un sur son portable* (*GSM*, *natel*, *cellulaire* in Belgium, Switzerland, Québec).'),
    e.toFrench('In Québec, people have lunch at noon, whereas in France they have dinner in the evening.', ['Au Québec, on dîne à midi, alors qu’en France on dîne le soir', 'Au Québec, on dîne à midi, tandis qu’en France on dîne le soir', 'Au Québec on dîne à midi alors qu’en France on dîne le soir', 'Au Québec on dîne à midi tandis qu’en France on dîne le soir', 'Au Québec, les gens dînent à midi, alors qu’en France ils dînent le soir', 'Au Québec, les gens dînent à midi, tandis qu’en France ils dînent le soir', 'Au Québec, on dîne à midi, alors qu’en France, on dîne le soir'], 'Same verb *dîner*, different time: that is the whole trap. *alors que / tandis que* + clause.'),
    e.toEnglish('Ce ne sont pas des fautes, ce sont des québécismes.', ['They are not mistakes, they are Québec expressions', 'These are not mistakes, they are Québec expressions', 'They aren’t mistakes, they’re Québec expressions', 'They are not mistakes, they are Quebecisms', 'These are not mistakes, they are Quebecisms', 'They are not mistakes, they are Québec words', 'These are not mistakes, they are Québec words'], '*une faute* = a mistake; *un québécisme* = a word or phrase typical of Québec French.'),
    e.mcq('Spiral (Module 31): “When you have received my email, call me.”', 'Quand vous aurez reçu mon courriel, appelez-moi.', ['Quand vous recevez mon courriel, vous m’appelez hier.', 'Quand vous avez reçu mon courriel demain, appelez-moi.'], 'Futur antérieur (*aurez reçu*) for the action finished before another future one.', 'spiral'),
    e.mcq('Spiral (Module 32): “As from 1 March, the test phase begins.”', 'À compter du 1er mars, la phase de test commence.', ['À compter le 1er mars, la phase de test commence.', 'Sous réserve du 1er mars, la phase de test commence.'], '*à compter de* (+ *le* = *du*) = as from; *sous réserve de* = subject to.', 'spiral'),
    e.spot('En Belgique on dit septante alors qu’en France on dise soixante-dix.', 'dise', '*alors que* + indicative: *on dit*.'),
    e.spot('Contrairement que la France, la Suisse dit nonante.', 'que', '*contrairement à* + noun: *Contrairement à la France*.'),
  ],
}
