// Sources (WebSearch only; facts kept to what these results cover):
// https://www.herodote.net/29_janvier_1635-evenement-16350129.php and
//   https://www.europe1.fr/emissions/Aujourd-hui-dans-l-Histoire/29-janvier-1635-la-fondation-de-lacademie-francaise-est-confirmee-par-lettre-patente-672514
//   (the Académie française was founded in 1635)
// https://en.wikipedia.org/wiki/Acad%C3%A9mie_Fran%C3%A7aise , https://www.academie-francaise.fr/sites/academie-francaise.fr/files/statuts_af_0.pdf and
//   https://time.com/archive/6652802/france-three-immortals (forty members, called « les immortels »)
// https://www.dictionnaire-academie.fr/9e_edition and https://www.elysee.fr/emmanuel-macron/2024/11/14/deplacement-a-lacademie-francaise
//   (the 9th edition of the Académie's dictionary, completed and presented in November 2024)
// https://www.academie-francaise.fr/actualites/la-feminisation-des-noms-de-metiers-et-de-fonctions ,
//   https://www.dictionnaire-academie.fr/annexes/feminisation.html , https://weforum.org/agenda/2019/03/france-says-oui-to-feminine-job-titles and
//   https://www.ouest-france.fr/societe/famille/feminisme/procureure-autrice-l-academie-francaise-dit-oui-la-feminisation-des-noms-de-metiers-6241256
//   (in 2019 the Académie française accepted the feminisation of job titles: procureure, autrice…)
// https://axl.cefan.ulaval.ca/europe/belgiquefrn_decret93.htm (French Community of Belgium: 1993 decree on feminine job titles)
// https://vitrinelinguistique.oqlf.gouv.qc.ca/sujets-dinteret/feminisation-et-redaction-epicene (OQLF guidance on feminisation in Québec)
// https://www.culture.gouv.fr/Thematiques/langue-francaise-et-langues-de-france/Agir-pour-les-langues/Moderniser-et-enrichir-la-langue-francaise/feminiser-la-langue-francaise
//   (French ministry of Culture: feminising job titles)
// https://www.lalibre.be/culture/livres-bd/l-entree-du-brol-au-petit-robert-51b8952ce4b0de6db9b06893 and https://focusonbelgium.be/en/lifestyle/tidy-your-brol
//   (Belgian « brol » = mess, entered Le Petit Robert)
// https://www.connexionfrance.com/magazine/la-go-brouteur-do-you-know-these-french-words-in-petit-robert-2023/167221 and https://seneplus.com/node/179614
//   (Ivorian « go » entered Le Petit Robert 2023)
// Balance: the unit presents both the older masculine forms and the feminine forms as existing usages; no side is taken.
// The residents' association and its president are invented.
// Cast: docs/CAST.md (Inès, colleague, tu; Hugo « développeur confirmé » since 1 January 2029 (Module 32 unit 2); Madame Durand,
//   vous; CEO Madame Hélène Fabre (Module 29 unit 2); Sophie and classmates Yuki, Omar, Greta; Madame Bernard, retired maths teacher
//   (35 years), four grandchildren, loves flowers, vous). Nathalie Dubois: unit 1. Calendar check: 6 February 2029 is a Tuesday (class day).
// New cast facts: Lucas's title on the company website is « responsable d’équipe »; Madame Bernard writes to the (invented)
//   residents' association about flowers on the balconies of the rue Mercière.
import { ex, type UnitSpec } from '@/lib/units/kit'

const e = ex('m34u2')

export const M34U2: UnitSpec = {
  id: '22222222-0000-0000-0000-000000003402',
  key: 'm34u2',
  homeTitle: 'Autrice, ingénieure, cheffe',
  homeFocus: 'Feminine job titles; the Académie française, dictionaries and usage',
  title: 'Norm and usage: the Académie française and feminine job titles',
  goal: 'form the feminine of job titles (-euse, -trice, -eure, -ière, -ienne, same word with -e), address a woman by her title (Madame la Présidente), and explain neutrally who sets the norm and who describes usage.',
  words: [
    {
      group: 'Norm and usage',
      items: [
        { fr: 'norme', en: 'norm; standard (la norme = the official “correct” form)', pos: 'noun', gender: 'feminine' },
        { fr: 'Académie française', en: 'the Académie française (institution founded in 1635 that sets rules for French)', pos: 'phrase', gender: 'feminine' },
        { fr: 'immortel', en: 'immortal (les immortels = the members of the Académie française)', pos: 'noun', gender: 'masculine' },
        { fr: 'prescrire', en: 'to prescribe; to lay down (a rule)', pos: 'verb', example: ['L’Académie prescrit, les dictionnaires décrivent.', 'The Académie lays down rules, dictionaries describe.'] },
        { fr: 'décrire', en: 'to describe', pos: 'verb' },
        { fr: 'évoluer', en: 'to evolve; to change over time', pos: 'verb', example: ['La langue évolue avec les gens.', 'Language changes with people.'] },
        { fr: 'féminisation', en: 'feminisation (giving a job title a feminine form)', pos: 'noun', gender: 'feminine' },
        { fr: 'épicène', en: 'epicene: the same form for women and men (un / une ministre)', pos: 'adjective' },
      ],
    },
    {
      group: 'Job titles in the feminine',
      items: [
        { fr: 'autrice', en: 'author (woman); also: auteure', pos: 'noun', gender: 'feminine' },
        { fr: 'ingénieure', en: 'engineer (woman)', pos: 'noun', gender: 'feminine' },
        { fr: 'professeure', en: 'teacher; professor (woman)', pos: 'noun', gender: 'feminine' },
        { fr: 'cheffe', en: 'boss; head; chef (woman); also: la chef', pos: 'noun', gender: 'feminine' },
        { fr: 'directrice', en: 'director; manager; head (woman)', pos: 'noun', gender: 'feminine' },
        { fr: 'informaticienne', en: 'IT specialist (woman)', pos: 'noun', gender: 'feminine' },
        { fr: 'présidente', en: 'president; chair (woman)', pos: 'noun', gender: 'feminine' },
        { fr: 'développeuse', en: 'developer (woman)', pos: 'noun', gender: 'feminine' },
        { fr: 'responsable', en: 'manager; person in charge (same form: le / la responsable)', pos: 'noun' },
      ],
    },
    {
      group: 'Also in the story',
      items: [
        { fr: 'mardi 6 février', en: 'Tuesday 6 February', pos: 'phrase' },
        { fr: 'mettre à jour', en: 'to update', pos: 'phrase' },
        { fr: 'Notre équipe', en: 'Our team (page title)', pos: 'phrase' },
        { fr: 'brouillon', en: 'draft', pos: 'noun', gender: 'masculine' },
        { fr: 'ingénieur', en: 'engineer', pos: 'noun', gender: 'masculine' },
        { fr: 'développement', en: 'development', pos: 'noun', gender: 'masculine' },
        { fr: 'développeur confirmé', en: 'experienced developer (job title)', pos: 'phrase', gender: 'masculine' },
        { fr: 'responsable d’équipe', en: 'team leader', pos: 'phrase' },
        { fr: 'par-dessus', en: 'over (the top of)', pos: 'preposition' },
        { fr: 'épaule', en: 'shoulder', pos: 'noun', gender: 'feminine' },
        { fr: 'rougir', en: 'to blush', pos: 'verb' },
        { fr: 'engenheira', en: 'engenheira (Portuguese: woman engineer)', pos: 'noun' },
        { fr: 'cheffe de projet', en: 'project lead (woman)', pos: 'phrase', gender: 'feminine' },
        { fr: 'chef de projet', en: 'project lead', pos: 'phrase', gender: 'masculine' },
        { fr: 'signer', en: 'to sign', pos: 'verb' },
        { fr: 'décret', en: 'decree', pos: 'noun', gender: 'masculine' },
        { fr: 'service informatique', en: 'IT department', pos: 'phrase', gender: 'masculine' },
        { fr: 'pareil', en: 'the same', pos: 'adjective' },
        { fr: 'directrice générale', en: 'CEO; managing director (woman)', pos: 'phrase', gender: 'feminine' },
        { fr: 'Fabre', en: 'Fabre (surname)', pos: 'noun' },
        { fr: 'sujet', en: 'subject; topic', pos: 'noun', gender: 'masculine' },
        { fr: 'fonder', en: 'to found; to set up', pos: 'verb' },
        { fr: 'compter', en: 'to count; to have (members)', pos: 'verb' },
        { fr: 'membre', en: 'member', pos: 'noun', gender: 'masculine' },
        { fr: 'rédiger', en: 'to write; to draw up', pos: 'verb' },
        { fr: 'neuvième', en: 'ninth', pos: 'number' },
        { fr: 'édition', en: 'edition', pos: 'noun', gender: 'feminine' },
        { fr: 'achever', en: 'to complete; to finish', pos: 'verb' },
        { fr: 'Le Robert', en: 'Le Robert (French dictionary)', pos: 'phrase' },
        { fr: 'Larousse', en: 'Larousse (French dictionary)', pos: 'noun' },
        { fr: 'Le Petit Robert', en: 'Le Petit Robert (French dictionary)', pos: 'phrase' },
        { fr: 'longtemps', en: 'a long time', pos: 'adverb' },
        { fr: 'ancien', en: 'old; former (une forme ancienne = an older form)', pos: 'adjective' },
        { fr: 'connaître', en: 'to know', pos: 'verb' },
        { fr: 'accueillir', en: 'to welcome; to take in', pos: 'verb' },
        { fr: 'brol', en: 'mess; clutter (Belgium)', pos: 'noun', gender: 'masculine' },
        { fr: 'désordre', en: 'mess; disorder', pos: 'noun', gender: 'masculine' },
        { fr: 'ivoirien', en: 'Ivorian (from Côte d’Ivoire)', pos: 'adjective' },
        { fr: 'go', en: 'girl; girlfriend (Côte d’Ivoire, informal)', pos: 'noun', gender: 'feminine' },
        { fr: 'petite amie', en: 'girlfriend', pos: 'phrase', gender: 'feminine' },
        { fr: 'croiser', en: 'to run into (someone)', pos: 'verb' },
        { fr: 'escalier', en: 'stairs; staircase', pos: 'noun', gender: 'masculine' },
        { fr: 'mathématiques', en: 'mathematics', pos: 'noun', gender: 'feminine' },
        { fr: 'petite-fille', en: 'granddaughter', pos: 'noun', gender: 'feminine' },
        { fr: 'bouger', en: 'to move', pos: 'verb' },
        { fr: 'corriger', en: 'to correct', pos: 'verb' },
        { fr: 'façon', en: 'way; manner', pos: 'noun', gender: 'feminine' },
        { fr: 'association des habitants', en: 'residents’ association', pos: 'phrase', gender: 'feminine' },
        { fr: 'balcon', en: 'balcony', pos: 'noun', gender: 'masculine' },
        { fr: 'formule de politesse', en: 'polite formula (in a letter)', pos: 'phrase', gender: 'feminine' },
        { fr: 'actif', en: 'active', pos: 'adjective' },
        { fr: 'autrefois', en: 'in the past; formerly', pos: 'adverb' },
        { fr: 'président', en: 'president; chair', pos: 'noun', gender: 'masculine' },
        { fr: 'courant', en: 'common; usual', pos: 'adjective' },
        { fr: 'va pour', en: 'OK, let’s go with…', pos: 'phrase' },
        { fr: 'propre', en: 'own (ma propre langue = my own language)', pos: 'adjective' },
        { fr: 'âge', en: 'age', pos: 'noun', gender: 'masculine' },
        { fr: 'n’est-ce pas', en: 'isn’t it?; right?', pos: 'phrase' },
        { fr: 'trente-cinq', en: 'thirty-five', pos: 'number' },
        { fr: 'professeur', en: 'teacher; professor', pos: 'noun', gender: 'masculine' },
        { fr: 'site', en: 'website; site', pos: 'noun', gender: 'masculine' },
        { fr: 'plutôt', en: 'rather; instead', pos: 'adverb' },
        { fr: 'Nathalie', en: 'Nathalie (first name)', pos: 'noun' },
        { fr: 'Bruxelles', en: 'Brussels', pos: 'noun' },
        { fr: 'courriel', en: 'email', pos: 'noun', gender: 'masculine' },
        { fr: 'Communauté française', en: 'French Community (of Belgium)', pos: 'phrase', gender: 'feminine' },
        { fr: 'adopter', en: 'to adopt; to pass (a text)', pos: 'verb' },
        { fr: 'Académie', en: 'the Académie (française)', pos: 'noun', gender: 'feminine' },
        { fr: 'usage', en: 'usage; the way people really speak', pos: 'noun', gender: 'masculine' },
        { fr: 'exister', en: 'to exist', pos: 'verb' },
        { fr: 'belge', en: 'Belgian', pos: 'adjective' },
        { fr: 'africain', en: 'African', pos: 'adjective' },
        { fr: 'active', en: 'active (feminine of actif)', pos: 'adjective' },
        { fr: 'faute', en: 'mistake; error', pos: 'noun', gender: 'feminine' },
      ],
    },
  ],
  chunks: [
    ['Elle est ingénieure.', 'She is an engineer (no article after être).'],
    ['Madame la Présidente', 'Madam President; Madam Chair (in a letter or speech)'],
    ['Les deux formes existent.', 'Both forms exist.'],
    ['C’est un usage plus ancien.', 'It’s an older usage.'],
    ['La langue évolue.', 'Language changes over time.'],
    ['On dit « autrice » ou « auteure » ?', 'Do you say autrice or auteure?'],
    ['Pardon, vous pouvez épeler ?', 'Sorry, can you spell it?'],
  ],
  sections: [
    {
      title: 'Who decides? Norm and usage',
      lines: [
        '**L’Académie française** was founded in **1635**. It has **forty members**, nicknamed *les immortels*, and writes its own dictionary; the **ninth edition** was completed in **2024**. The Académie **prescribes**: it says what it considers correct (*la norme*).',
        'Dictionaries such as **Le Robert** and **Larousse** mostly **describe**: they add the words people really use (*l’usage*), from France and from the whole francophonie. *Le Petit Robert* has taken in the Belgian *brol* (mess) and, in 2023, the Ivorian *go* (a girl, a girlfriend).',
        'So French has two forces: *la norme* (the rule) and *l’usage* (what speakers do). They often meet, sometimes late. At C1, you know both and choose according to the situation.',
      ],
    },
    {
      title: 'Feminine job titles: six patterns',
      lines: [
        '**-eur → -euse** when the job comes from a verb: *vendre → vendeur → vendeuse*, *développer → développeur → **développeuse***, *chercher → chercheur → chercheuse*.',
        '**-teur → -trice**: *directeur → **directrice***, *acteur → actrice*, *auteur → **autrice*** (you will also read *auteure*).',
        '**-eur → -eure** when there is no such verb: *professeur → **professeure***, *ingénieur → **ingénieure***, *docteur → docteure*, *procureur → procureure*.',
        '**-ier / -er → -ière / -ère**: *policier → policière*, *pompier → pompière*, *conseiller → conseillère*.',
        '**-ien → -ienne**: *informaticien → **informaticienne***, *technicien → technicienne*, *pharmacien → pharmacienne*.',
        '**Already ends in -e** (*épicène*): change only the article: *un / une **responsable***, *ministre*, *juge*, *architecte*, *médecin* also stays the same (*une médecin*). And *chef → **cheffe*** (also *la chef*); *président → **présidente***.',
      ],
    },
    {
      title: 'Using titles in real life',
      lines: [
        'After *être*, no article: *Elle est ingénieure.* · *Il est développeur confirmé.* With an adjective, the article comes back: *C’est une excellente directrice.*',
        'In a letter or a speech, address a woman as ***Madame la*** + title: *Madame la Présidente*, *Madame la Directrice*. You will still meet the older *Madame le Président*: it is **not a mistake**, it is an older usage that some people prefer.',
        'Everything agrees with the person: *La nouvelle directrice est arrivée.* · *Notre cheffe de projet est très active.*',
      ],
    },
    {
      title: 'A short, neutral history',
      lines: [
        'The French-speaking world did not move at the same speed. In **Belgium**, the French Community adopted a **decree on feminine job titles in 1993**. In **Québec**, the Office québécois de la langue française publishes guidance on feminisation.',
        'In France, the Académie hesitated for a long time; in **2019** it **accepted the feminisation of job titles** (*procureure, autrice…*).',
        'Today both forms are heard. This course teaches the feminine forms found in current dictionaries, and shows you the older ones so you can understand everyone.',
      ],
    },
  ],
  traps: [
    '*une médecin* (a woman doctor) — never *une médecine*: *la médecine* is the field (medicine).',
    'No *professeuse* or *auteuse*: *professeur* and *auteur* have no verb behind them, so *professeure*, *autrice* / *auteure*.',
    'No article after *être*: *Elle est cheffe de projet*, not *Elle est une cheffe de projet* (English and Portuguese “she is an engineer / ela é uma engenheira” push you to add one).',
    'Portuguese *presidenta* → French *présidente* (+ e), not *présidenta*.',
    '*prescrire* has two everyday uses: a doctor *prescrit* a medicine; the Académie *prescrit* a rule (= says what is correct). Its opposite here is *décrire* (to describe).',
  ],
  reading: [
    'Mardi 6 février, au bureau. Madame Durand demande à Lucas de mettre à jour la page « Notre équipe » du site de l’entreprise. Lucas prépare un premier brouillon : « Inès, ingénieur développement. Hugo, développeur confirmé. Lucas Silva, responsable d’équipe. »',
    'Inès lit le brouillon par-dessus son épaule et dit : « Ingénieur ? Je suis une femme, Lucas. Écris plutôt ingénieure, avec un e. »',
    'Lucas rougit et répond : « Pardon ! Pourtant, en portugais, je dirais engenheira. Pourquoi est-ce que je n’y ai pas pensé ? »',
    'Hugo demande : « Et Nathalie, à Bruxelles, elle est chef de projet ou cheffe de projet ? »',
    'Inès répond : « Elle signe ses courriels cheffe de projet. En Belgique, la Communauté française a adopté un décret sur la féminisation des noms de métiers dès 1993. »',
    'Madame Durand passe à ce moment-là. Elle dit : « Pour moi, mettez responsable du service informatique. Responsable, c’est pareil au masculin et au féminin. Et pour Madame Fabre, écrivez directrice générale. »',
    'Le soir, au cours de l’Alliance française, Lucas raconte son erreur. Sophie en fait le sujet de la soirée. Elle explique : « L’Académie française a été fondée en 1635. Elle compte quarante membres, qu’on appelle les immortels, et elle rédige un dictionnaire. La neuvième édition a été achevée en 2024. L’Académie dit ce qui est correct : elle prescrit. Les dictionnaires comme Le Robert ou le Larousse, eux, décrivent surtout l’usage. »',
    'Greta demande : « Et l’Académie accepte les féminins ? »',
    'Sophie répond : « Pendant longtemps, elle a hésité. En 2019, elle a accepté la féminisation des noms de métiers. Aujourd’hui, on lit souvent autrice, professeure ou cheffe. D’autres personnes préfèrent encore les formes anciennes. Les deux usages existent : à vous de choisir, en connaissant les deux. »',
    'Yuki lève la main : « Et les mots belges ou africains, ils entrent aussi dans les dictionnaires ? »',
    'Sophie sourit : « Oui, les dictionnaires suivent l’usage. Le Petit Robert a accueilli le mot belge brol, qui veut dire désordre, et en 2023 le mot ivoirien go, une fille ou une petite amie. »',
    'En rentrant, Lucas croise Madame Bernard dans l’escalier. Il lui raconte la soirée. Elle sourit et dit : « Moi, pendant trente-cinq ans, j’ai dit : je suis professeur de mathématiques. C’était l’usage de mon époque. Ma petite-fille, elle, dira professeure. La langue bouge, Lucas, comme les gens. »',
    'Avant de dormir, Lucas corrige son brouillon : « Inès, ingénieure développement. Hugo, développeur confirmé. Lucas Silva, responsable d’équipe. » Puis il ajoute une ligne dans son carnet de stand : la norme et l’usage, deux façons de regarder la même langue.',
  ],
  dialogue: {
    title: 'Madame la Présidente',
    setting: 'Saturday morning, Madame Bernard asks Lucas for help with a letter. Neighbours of different generations: vous both ways.',
    lines: [
      ['Madame Bernard', 'Lucas, vous avez une minute ? J’écris une lettre à l’association des habitants du quartier.', 'Lucas, do you have a minute? I’m writing a letter to the neighbourhood residents’ association.'],
      ['Lucas', 'Bien sûr, Madame Bernard. C’est à quel sujet ?', 'Of course, Madame Bernard. What is it about?'],
      ['Madame Bernard', 'Je voudrais proposer des fleurs sur les balcons de la rue. Mais j’hésite pour la formule de politesse.', 'I’d like to suggest flowers on the balconies of the street. But I’m unsure about the closing formula.'],
      ['Lucas', 'Vous écrivez à qui, exactement ?', 'Who are you writing to, exactly?'],
      ['Madame Bernard', 'À la présidente, une jeune femme très active. Autrefois, j’aurais écrit « Madame le Président ».', 'To the president, a very active young woman. In the past, I would have written “Madame le Président”.'],
      ['Lucas', 'Aujourd’hui, on écrit plutôt « Madame la Présidente ». Sophie nous l’a expliqué mardi.', 'Nowadays, people tend to write “Madame la Présidente”. Sophie explained it to us on Tuesday.'],
      ['Madame Bernard', 'Et « Madame le Président », c’est une faute, maintenant ?', 'And “Madame le Président”, is that a mistake now?'],
      ['Lucas', 'Non, ce n’est pas une faute, c’est un usage plus ancien. Mais « la Présidente » est plus courant.', 'No, it’s not a mistake, it’s an older usage. But “la Présidente” is more common.'],
      ['Madame Bernard', 'Va pour « Madame la Présidente ». Et pour signer ? « Ancien professeur » ou « ancienne professeure » ?', '“Madame la Présidente” it is, then. And to sign? “Ancien professeur” or “ancienne professeure” (former teacher)?'],
      ['Lucas', 'C’est vous qui choisissez. Les deux formes existent.', 'It’s up to you. Both forms exist.'],
      ['Madame Bernard', 'Alors j’écris « ancienne professeure ». Ma petite-fille sera contente !', 'Then I’ll write “ancienne professeure”. My granddaughter will be pleased!'],
      ['Lucas', 'Et l’Académie accepte ces féminins depuis 2019, n’est-ce pas ?', 'And the Académie has accepted these feminine forms since 2019, hasn’t it?'],
      ['Madame Bernard', 'Exactement. Vous voyez, Lucas : à mon âge, j’apprends encore ma propre langue !', 'Exactly. You see, Lucas: at my age, I’m still learning my own language!'],
    ],
  },
  exercises: [
    e.match(
      [['directeur', 'directrice'], ['ingénieur', 'ingénieure'], ['développeur', 'développeuse'], ['informaticien', 'informaticienne'], ['policier', 'policière'], ['responsable', 'responsable (same word)']],
      'Six patterns: *-trice*, *-eure*, *-euse*, *-ienne*, *-ière*, and the same word when it already ends in *-e*.',
      'grammar',
    ),
    e.read('« L’Académie dit ce qui est correct : elle prescrit. » What does it mean?', 'The Académie says what is correct: it lays down rules.', ['The Académie says what is correct: it prescribes medicine.', 'The Académie writes what people say: it describes.'], '*prescrire* here = to lay down a rule (*la norme*). Describing usage is what dictionaries mostly do.'),
    e.read('« Les dictionnaires comme Le Robert ou le Larousse, eux, décrivent surtout l’usage. » What does it mean?', 'Dictionaries like Le Robert or Larousse mainly describe how people really speak.', ['Dictionaries like Le Robert or Larousse decide what is forbidden.', 'Only Le Robert and Larousse are used in schools.'], '*décrire l’usage* = to describe usage; *eux* stresses the contrast with the Académie.'),
    e.read('« C’était l’usage de mon époque. » What does it mean?', 'That was the usage of my time.', ['That was a mistake in my time.', 'That was the rule of my school.'], '*l’usage* = how people spoke; *mon époque* = my time, my generation.'),
    e.tf('« une médecin » is a correct way to say “a woman doctor”.', true, '*médecin* stays the same: *une médecin*. *La médecine* is the field.', 'grammar', 'grammar'),
    e.tf('After « Elle est », you add « une » before a job title: « Elle est une ingénieure ».', false, 'No article after *être* with a bare job title: *Elle est ingénieure.*', 'grammar', 'grammar'),
    e.mcq('Feminine of « auteur »', 'autrice', ['auteuse', 'autresse'], '*auteur* → *autrice* (also *auteure*). No *auteuse*.', 'grammar'),
    e.mcq('Feminine of « professeur »', 'professeure', ['professeuse', 'professrice'], '*-eur* without a verb behind it → *-eure*.', 'grammar'),
    e.mcq('Feminine of « chef »', 'cheffe', ['chefesse', 'chève'], '*chef → cheffe* (also *la chef*).', 'grammar'),
    e.mcq('You open a letter to the woman who chairs an association.', 'Madame la Présidente,', ['Madame la Présidenta,', 'Chère Présidente madame,'], '*Madame la* + title. (*Madame le Président* is an older usage you may still read.)', 'register'),
    e.cloze('Inès est ___ dans une entreprise d’informatique. (ingénieur, feminine)', ['ingénieure'], '*ingénieur → ingénieure*.', 'grammar'),
    e.cloze('Madame Fabre est la ___ générale de l’entreprise. (directeur, feminine)', ['directrice'], '*-teur → -trice*.', 'grammar'),
    e.cloze('Ma sœur est ___ : elle écrit du code pour une banque. (développeur, feminine)', ['développeuse'], '*développer → développeur → développeuse*.', 'grammar'),
    e.cloze('La nouvelle ___ du service est très active. (responsable)', ['responsable'], 'Epicene: *le / la responsable*; only the article and the adjective change.', 'grammar'),
    e.conj('prescrire', 'Présent', 'elle', ['elle prescrit', 'prescrit'], 'Like *écrire*: *elle prescrit*.'),
    e.conj('décrire', 'Présent', 'ils', ['ils décrivent', 'décrivent'], 'Like *écrire*: *ils décrivent*.'),
    e.conj('évoluer', 'Passé composé', 'la langue', ['la langue a évolué', 'a évolué', 'elle a évolué'], '*évoluer* takes *avoir*: *la langue a évolué*.'),
    e.reply('A colleague asks: « On écrit autrice ou auteure ? »', 'You answer:', 'Les deux formes existent, mais autrice est très courant aujourd’hui.', ['Il faut écrire auteuse.', 'Les deux sont des fautes.'], 'Both feminine forms exist; *autrice* is very common now.'),
    e.reply('Madame Bernard says: « Moi, j’ai toujours dit : je suis professeur. »', 'You answer politely:', 'Ce n’est pas une faute, c’est un usage plus ancien.', ['C’est faux, vous devez dire professeuse.', 'Tu as tort, Madame Bernard.'], 'Neutral and polite (*vous*): the older form is an older usage, not a mistake.'),
    e.register('You write to the (woman) director of a school to ask for a meeting.', 'Madame la Directrice, je me permets de vous écrire afin de solliciter un rendez-vous.', ['Salut la directrice, on peut se voir ?', 'Madame le directrice, je veux un rendez-vous.'], 'Formal letter: *Madame la Directrice* + *je me permets de…* (Module 14). *Madame le directrice* mixes masculine and feminine.'),
    e.order('Elle est cheffe de projet à Bruxelles', 'She is a project lead in Brussels', 'No article after *être* with a bare job title.'),
    e.order('Les deux formes existent mais l’usage évolue', 'Both forms exist but usage is changing', '*l’usage évolue* = usage is changing.'),
    e.toFrench('She is an engineer.', ['Elle est ingénieure', 'C’est une ingénieure', 'Elle est ingénieur'], 'No article after *elle est*: *Elle est ingénieure* (the older *ingénieur* is still heard).'),
    e.toFrench('The Académie française was founded in 1635.', ['L’Académie française a été fondée en 1635', 'L’Académie française fut fondée en 1635', 'L’Académie française est née en 1635', 'L’Académie française a été créée en 1635'], 'Passive with *être* + past participle agreeing with *Académie* (feminine): *fondée*.'),
    e.toFrench('Language changes, like people.', ['La langue évolue, comme les gens', 'La langue change, comme les gens', 'La langue bouge, comme les gens', 'Les langues évoluent, comme les gens'], '*évoluer* = to change over time.'),
    e.toEnglish('Dictionaries follow usage.', ['Dictionaries follow usage', 'The dictionaries follow usage', 'Dictionaries follow how people speak', 'Dictionaries follow use'], '*suivre l’usage* = to follow usage.'),
    e.mcq('Spiral (Module 32): the feminine of « le bailleur » (the landlord) is…', 'la bailleresse', ['la bailleuse', 'la bailleure'], 'Contract word from Module 32: *le bailleur → la bailleresse*.', 'spiral'),
    e.mcq('Spiral (Module 34): “In Belgium people say septante, whereas in France they say soixante-dix.”', 'En Belgique, on dit septante, alors qu’en France on dit soixante-dix.', ['En Belgique, on dit septante, contrairement qu’en France on dit soixante-dix.', 'En Belgique, on dit septante, pendant qu’en France on dise soixante-dix.'], 'Unit 1: *alors que* + indicative clause.', 'spiral'),
    e.spot('Ma voisine est une professeure de maths à la retraite.', 'une', 'No article after *être* with a bare job title: *Ma voisine est professeure de maths…*'),
    e.spot('Madame le directrice va signer le contrat demain.', 'le', 'Agreement with the person: *Madame la directrice*.'),
  ],
}
