// Sources (WebSearch only; facts kept to what these results cover):
// https://tchadinfos.com/2026/03/18/le-francais-devient-la-4%e1%b5%89-langue-mondiale-avec-396-millions-de-locuteurs-selon-loif/ ,
//   https://www.diplomatie.gouv.fr/fr/presse-et-ressources/decouvrir-et-informer/actualites/journee-internationale-de-la-francophonie-2026-le-francais-devient-la-4eme-langue-la-plus-parlee-au ,
//   https://www.francophonie.org/sites/default/files/2026-04/Synthese_rapport_Langue_francaise_dans_le_monde_2026.pdf and
//   https://www.financialafrik.com/2026/03/18/lafrique-locomotive-de-la-langue-francaise-rapport-oif/
//   (OIF report 2026: about 396 million French speakers, 4th most spoken language in the world, Africa drives the growth)
// https://www.afrik.com/kinshasa-depasse-paris-et-devient-la-plus-grande-ville-francophone-du-monde and
//   https://www.presse-citron.net/paris-nest-plus-la-ville-la-plus-francophone-du-monde-qui-remplace/
//   (Kinshasa has overtaken Paris as the largest French-speaking city in the world)
// https://axl.cefan.ulaval.ca/afrique/cotiv.htm (French is the official language of Côte d'Ivoire)
// French official language of Senegal, Wolof a national language, « teranga » = hospitality (Wolof): sourced in m17-u4.
// https://annuaireci.com/blog/le-nouchi-largot-ivoirien-qui-fait-vibrer-la-cote-divoire-et-seduit-le-monde/ and
//   https://www.afrik.com/cote-d-ivoire-la-page-nouchi (le nouchi = Ivorian slang)
// https://www.letemps.ch/culture/langue-moliere-senjaille-afrique (« s'enjailler », French in Africa)
// https://lepetitjournal.com/dakar/comprendre-le-senegal/langage-les-tresors-du-sene-francais-155107 and
//   https://www.lalanguefrancaise.com/articles/20-mots-expressions-francais-africain (« essencerie » = petrol station, Senegal)
// https://www.malaymail.com/news/eat-drink/2022/03/29/in-the-maquis-eateries-of-abidjan-change-is-coming...-but-not-to-the-menu/2050205
//   (the « maquis », eateries of Abidjan)
// https://www.lalanguefrancaise.com/dictionnaire/definition/cadeauter and https://www.larousse.fr/dictionnaires/francais/cadeauta
//   (« cadeauter » = to give as a present; listed by Larousse)
// https://www.lasla.uliege.be/upload/docs/application/pdf/2022-05/72.pdf and
//   https://cambridge.org/core/journals/journal-of-modern-african-studies/article/french-lexicography-in-africa-a-threedimensional-project/94F716062E9C9D915F6E26C146303699
//   (the « Inventaire des particularités lexicales du français en Afrique noire », a dictionary project of African French words)
// Didier Kouassi and the joint data project are invented. Respect: African varieties are presented as French, like those of Belgium
//   or Québec; no country is ranked.
// Cast: docs/CAST.md and m17-u4 (Awa Sarr, engineer from Dakar, worked six months in Lucas's company in 2027, tu with the team;
//   Inès, Hugo, tu). Calendar check: 14 February 2029 is a Wednesday.
// New cast facts: in February 2029 Awa Sarr comes back to Lyon for three days for a joint data project, with her colleague
//   Didier Kouassi (Ivorian, grew up in Abidjan, studied in Dakar, speaks three languages). Didier gives Lucas a small notebook.
import { ex, type UnitSpec } from '@/lib/units/kit'

const e = ex('m34u3')

export const M34U3: UnitSpec = {
  id: '22222222-0000-0000-0000-000000003403',
  key: 'm34u3',
  homeTitle: 'Le français en Afrique',
  homeFocus: 'West and Central Africa; new words with -erie, -er, -ment, -age',
  title: 'Africa lens: French in West and Central Africa',
  goal: 'talk respectfully about French in West and Central Africa (official language, many languages side by side, Kinshasa, Abidjan, Dakar), understand words like essencerie, maquis, cadeauter and s’enjailler, and see how French builds new words with suffixes.',
  words: [
    {
      group: 'French in Africa',
      items: [
        { fr: 'langue officielle', en: 'official language (school, administration, law)', pos: 'phrase', gender: 'feminine' },
        { fr: 'langue nationale', en: 'national language (e.g. Wolof in Senegal)', pos: 'phrase', gender: 'feminine' },
        { fr: 'locuteur', en: 'speaker (of a language) (feminine: locutrice)', pos: 'noun', gender: 'masculine' },
        { fr: 'plurilingue', en: 'multilingual', pos: 'adjective', example: ['À Abidjan, beaucoup de gens sont plurilingues.', 'In Abidjan, many people are multilingual.'] },
        { fr: 'emprunter', en: 'to borrow (a word, money) — not “to lend” (prêter)', pos: 'verb' },
        { fr: 'emprunt', en: 'borrowing; loanword (un mot emprunté à…)', pos: 'noun', gender: 'masculine' },
        { fr: 'néologisme', en: 'new word; neologism', pos: 'noun', gender: 'masculine' },
        { fr: 'suffixe', en: 'suffix (an ending added to a word: -erie, -ment)', pos: 'noun', gender: 'masculine' },
      ],
    },
    {
      group: 'Words from the continent',
      items: [
        { fr: 'essencerie', en: 'petrol station; gas station (Senegal)', pos: 'noun', gender: 'feminine', example: ['Je passe à l’essencerie avant de partir.', 'I’ll stop at the petrol station before leaving.'] },
        { fr: 'maquis', en: 'small, popular open-air restaurant (Côte d’Ivoire)', pos: 'noun', gender: 'masculine' },
        { fr: 'cadeauter', en: 'to give (something) as a present', pos: 'verb', example: ['Je te cadeaute ce carnet.', 'I’m giving you this notebook as a present.'] },
        { fr: 'enjailler', en: 's’enjailler = to have fun, to have a great time (Côte d’Ivoire)', pos: 'verb' },
        { fr: 'enjaillement', en: 'fun; good time; party mood (Côte d’Ivoire)', pos: 'noun', gender: 'masculine' },
        { fr: 'nouchi', en: 'nouchi: Ivorian slang (Abidjan)', pos: 'noun', gender: 'masculine' },
        { fr: 'teranga', en: 'hospitality (Wolof word, Senegal)', pos: 'noun', gender: 'feminine' },
      ],
    },
    {
      group: 'Also in the story',
      items: [
        { fr: 'février', en: 'February', pos: 'noun', gender: 'masculine' },
        { fr: 'Awa', en: 'Awa (first name)', pos: 'noun' },
        { fr: 'Sarr', en: 'Sarr (surname)', pos: 'noun' },
        { fr: 'Dakar', en: 'Dakar (capital of Senegal)', pos: 'noun' },
        { fr: 'Abidjan', en: 'Abidjan (largest city of Côte d’Ivoire)', pos: 'noun' },
        { fr: 'Didier Kouassi', en: 'Didier Kouassi (Awa’s colleague, invented)', pos: 'phrase' },
        { fr: 'Didier', en: 'Didier (first name)', pos: 'noun' },
        { fr: 'Kinshasa', en: 'Kinshasa (capital of the Democratic Republic of the Congo)', pos: 'noun' },
        { fr: 'République démocratique du Congo', en: 'Democratic Republic of the Congo (DRC)', pos: 'phrase', gender: 'feminine' },
        { fr: 'Afrique de l’Ouest', en: 'West Africa', pos: 'phrase', gender: 'feminine' },
        { fr: 'Afrique', en: 'Africa', pos: 'noun', gender: 'feminine' },
        { fr: 'Sénégal', en: 'Senegal', pos: 'noun', gender: 'masculine' },
        { fr: 'Côte d’Ivoire', en: 'Côte d’Ivoire; Ivory Coast', pos: 'phrase', gender: 'feminine' },
        { fr: 'Paris', en: 'Paris', pos: 'noun' },
        { fr: 'de retour', en: 'back (être de retour = to be back)', pos: 'phrase' },
        { fr: 'données', en: 'data', pos: 'noun', gender: 'feminine' },
        { fr: 'Guillotière', en: 'the Guillotière (district of Lyon)', pos: 'noun', gender: 'feminine' },
        { fr: 'argot', en: 'slang', pos: 'noun', gender: 'masculine' },
        { fr: 'ivoirien', en: 'Ivorian', pos: 'adjective' },
        { fr: 'essence', en: 'petrol; gasoline', pos: 'noun', gender: 'feminine' },
        { fr: 'boulangerie', en: 'bakery', pos: 'noun', gender: 'feminine' },
        { fr: 'logique', en: 'logical', pos: 'adjective' },
        { fr: 'en plein air', en: 'in the open air; outdoors', pos: 'phrase' },
        { fr: 'pas cher', en: 'cheap; inexpensive', pos: 'phrase' },
        { fr: 'francophone', en: 'French-speaking', pos: 'adjective' },
        { fr: 'monde', en: 'world', pos: 'noun', gender: 'masculine' },
        { fr: 'rapport', en: 'report', pos: 'noun', gender: 'masculine' },
        { fr: 'OIF', en: 'OIF: Organisation internationale de la Francophonie', pos: 'noun', gender: 'feminine' },
        { fr: 'près de', en: 'nearly; close to', pos: 'phrase' },
        { fr: 'million', en: 'million', pos: 'noun', gender: 'masculine' },
        { fr: 'surtout', en: 'above all; mainly', pos: 'adverb' },
        { fr: 'grandir', en: 'to grow up', pos: 'verb' },
        { fr: 'wolof', en: 'Wolof (language of Senegal)', pos: 'noun', gender: 'masculine' },
        { fr: 'mauvais', en: 'bad', pos: 'adjective' },
        { fr: 'Québec', en: 'Québec', pos: 'noun' },
        { fr: 'Belgique', en: 'Belgium', pos: 'noun', gender: 'feminine' },
        { fr: 'Larousse', en: 'Larousse (French dictionary)', pos: 'noun' },
        { fr: 'dessert', en: 'dessert', pos: 'noun', gender: 'masculine' },
        { fr: 'tableau', en: 'table; chart', pos: 'noun', gender: 'masculine' },
        { fr: 'colonne', en: 'column', pos: 'noun', gender: 'feminine' },
        { fr: 'carnet', en: 'notebook', pos: 'noun', gender: 'masculine' },
        { fr: 'stand', en: 'stand; booth', pos: 'noun', gender: 'masculine' },
        { fr: 'tutoyer', en: 'to say tu to someone', pos: 'verb' },
        { fr: 'tout à l’heure', en: 'earlier; a moment ago (also: in a moment)', pos: 'phrase' },
        { fr: 's’amuser', en: 'to have fun', pos: 'phrase' },
        { fr: 'passer un bon moment', en: 'to have a good time', pos: 'phrase' },
        { fr: 'plutôt', en: 'rather; more', pos: 'adverb' },
        { fr: 'courant', en: 'everyday; standard (le français courant)', pos: 'adjective' },
        { fr: 'verlan', en: 'verlan (French slang that reverses syllables)', pos: 'noun', gender: 'masculine' },
        { fr: 'registre', en: 'register (formal, everyday, familiar)', pos: 'noun', gender: 'masculine' },
        { fr: 'combien de', en: 'how many; how much', pos: 'phrase' },
        { fr: 'grand-mère', en: 'grandmother', pos: 'noun', gender: 'feminine' },
        { fr: 'faire la fête', en: 'to party', pos: 'phrase' },
        { fr: 'faire ses études', en: 'to study (at university)', pos: 'phrase' },
        { fr: 'beaucoup de', en: 'a lot of; many', pos: 'phrase' },
        { fr: 'ensemble', en: 'together', pos: 'adverb' },
        { fr: 'certains', en: 'some (people, words)', pos: 'determiner' },
        { fr: 'dictionnaire', en: 'dictionary', pos: 'noun', gender: 'masculine' },
        { fr: 'ingénieure', en: 'engineer (woman)', pos: 'noun', gender: 'feminine' },
        { fr: 'emmener', en: 'to take (someone somewhere)', pos: 'verb' },
        { fr: 'informaticien', en: 'IT specialist', pos: 'noun', gender: 'masculine' },
        { fr: 'populaire', en: 'popular; working-class, for everyone', pos: 'adjective' },
        { fr: 'évidemment', en: 'obviously; of course', pos: 'adverb' },
        { fr: 'publier', en: 'to publish', pos: 'verb' },
        { fr: 'doucement', en: 'gently; softly', pos: 'adverb' },
        { fr: 'dessiner', en: 'to draw', pos: 'verb' },
        { fr: 'préciser', en: 'to specify; to make clear', pos: 'verb' },
      ],
    },
  ],
  chunks: [
    ['Ça veut dire quoi, exactement ?', 'What does it mean, exactly?'],
    ['C’est un mot de quel pays ?', 'Which country is this word from?'],
    ['Comment on dit ça chez vous ?', 'How do you say that where you’re from?'],
    ['Au Sénégal / en Côte d’Ivoire, on dit…', 'In Senegal / in Côte d’Ivoire, people say…'],
    ['C’est un usage ivoirien, pas une faute.', 'It’s an Ivorian usage, not a mistake.'],
    ['un mot emprunté au wolof', 'a word borrowed from Wolof'],
    ['On va s’enjailler !', 'We’re going to have a great time! (Côte d’Ivoire)'],
  ],
  sections: [
    {
      title: 'French in Africa: a few sourced facts',
      lines: [
        'According to the OIF report published in 2026, French has nearly **400 million speakers** (396 million) and is the **4th most spoken language** in the world; **Africa** drives its growth.',
        '**Kinshasa**, capital of the Democratic Republic of the Congo, has overtaken Paris as the **largest French-speaking city** in the world.',
        'French is the **official language** (*langue officielle*) of Senegal and of Côte d’Ivoire: school, administration, many offices. Next to it live other languages: in Senegal, **Wolof** is a **national language** (*langue nationale*). Most speakers are **plurilingues**.',
        'So French in Africa is **French**, with its own words and accents, exactly like French in Belgium or Québec. Linguists even collect these words in dictionary projects, such as the *Inventaire des particularités lexicales du français en Afrique noire*.',
      ],
    },
    {
      title: 'How French makes new words: suffixes',
      lines: [
        '**noun + -erie → a shop or a place**: *boulanger → boulangerie* (bakery), *épice → épicerie* (grocery), *essence → **essencerie*** (petrol station, Senegal).',
        '**noun + -er → a verb** (regular, like *parler*): *téléphone → téléphoner*, *programme → programmer*, *cadeau → **cadeauter*** (to give as a present).',
        '**verb → noun with -ment** (often an action or a state): *lancer → lancement*, *changer → changement*, *enjailler → **enjaillement***.',
        '**verb → noun with -age** (often a process): *nettoyer → nettoyage*, *partager → partage*, *sauvegarder → sauvegarde*… careful, not every verb takes the same suffix: learn the noun with the verb.',
        'Why it matters at C1: when you meet a new word, cut it into **root + suffix** and you can often guess it. *Une essencerie?* essence + -erie = a place for petrol.',
      ],
    },
    {
      title: 'Borrowing: words from other languages',
      lines: [
        'A language also **borrows** (*emprunte*) words: *la teranga* (hospitality) is **borrowed from Wolof**: *un mot emprunté au wolof*.',
        '*Le nouchi* is the Ivorian slang. One of its famous verbs, *s’enjailler* (to have a great time), is now known far beyond Abidjan.',
        'Dictionaries follow: *Le Petit Robert* took in the Ivorian *go* (a girl, a girlfriend) in 2023, and Larousse lists *cadeauter*.',
      ],
    },
    {
      title: 'Asking about a word, with respect',
      lines: [
        'Ask about the **meaning** and the **place**, never about “good” or “bad” French: *Ça veut dire quoi, exactement ?* · *C’est un mot de quel pays ?* · *Comment on dit ça chez vous ?*',
        'Name the country with the right preposition: **au** + masculine (*au Sénégal, au Cameroun*), **en** + feminine (*en Côte d’Ivoire, en République démocratique du Congo*), **à** + city (*à Abidjan, à Kinshasa*).',
        'Avoid *C’est du mauvais français ?* Say instead: *C’est un usage sénégalais ?* — it is both more polite and more accurate.',
      ],
    },
  ],
  traps: [
    '*emprunter* = to borrow. Portuguese *emprestar* (to lend) is *prêter*: *Tu peux me prêter ton stylo ?*',
    '*l’essencerie* is the station; *l’essence* is the fuel. Same logic as *la boulangerie* (shop) and *le boulanger* (person).',
    '*cadeauter* is a regular -er verb: *je cadeaute, j’ai cadeauté*. *s’enjailler* is reflexive: *on s’enjaille, je me suis enjaillé*.',
    '“Africa” is not one country: say *au Sénégal*, *en Côte d’Ivoire*, *en RDC*, not *en Afrique* when you mean one place.',
    '*un maquis* in Abidjan is a popular open-air restaurant: don’t translate it word for word.',
  ],
  reading: [
    'Mercredi 14 février 2029. Awa Sarr, l’ingénieure de Dakar qui avait travaillé six mois dans l’entreprise de Lucas en 2027, est de retour à Lyon pour trois jours. Cette fois, elle vient avec un collègue d’Abidjan, Didier Kouassi. Ils présentent ensemble un projet de données pour plusieurs pays d’Afrique de l’Ouest.',
    'Le soir, Lucas, Inès et Hugo les emmènent dîner dans un petit restaurant de la Guillotière. Didier lève son verre et dit : « Ce soir, on va s’enjailler ! »',
    'Hugo demande : « Pardon, ça veut dire quoi, exactement ? »',
    'Didier rit et répond : « S’enjailler, c’est s’amuser, passer un bon moment. C’est du nouchi, l’argot ivoirien. Chez nous, on parle aussi de l’enjaillement d’une fête. »',
    'Awa ajoute : « Et au Sénégal, quand ta voiture n’a plus d’essence, tu vas à l’essencerie. C’est le mot essence avec la même fin que boulangerie. »',
    'Lucas, l’informaticien, adore ce genre de logique : « C’est parfait ! On prend un mot et on lui ajoute une fin. Comme un programme ! »',
    'Didier continue : « À Abidjan, quand on veut manger pas cher en plein air, on va au maquis. Le maquis, c’est le petit restaurant populaire. »',
    'Inès pose une question : « Et vous parlez français tout le temps ? »',
    'Awa explique : « Au Sénégal, le français est la langue officielle : l’école, l’administration, le bureau. Mais à la maison et dans la rue, beaucoup de gens parlent aussi wolof, qui est une langue nationale. La teranga, par exemple, c’est un mot emprunté au wolof. »',
    'Didier ajoute : « En Côte d’Ivoire aussi, le français est la langue officielle, et beaucoup de gens sont plurilingues. Moi, je parle trois langues, comme Lucas. »',
    'Puis Awa regarde Lucas et demande : « À ton avis, quelle est la plus grande ville francophone du monde ? »',
    'Lucas répond sans hésiter : « Paris, évidemment. »',
    'Awa sourit : « Non ! C’est Kinshasa, en République démocratique du Congo. Et selon le rapport de l’OIF publié en 2026, le français compte près de 400 millions de locuteurs. C’est surtout l’Afrique qui porte la langue. »',
    'Hugo hésite, puis il demande doucement : « Et les mots comme essencerie, c’est du mauvais français ? »',
    'Awa répond calmement : « Non, Hugo. C’est du français d’Afrique, comme il y a du français du Québec ou de Belgique. Les mots changent selon les pays, mais c’est la même langue. Certains entrent même dans les dictionnaires : cadeauter est dans le Larousse. »',
    'À la fin du dessert, Didier sort un petit carnet de son sac et le donne à Lucas : « Tiens, je te cadeaute ce carnet pour ton stand de la francophonie. » Le soir même, Lucas y dessine un nouveau tableau avec deux colonnes : le mot de base et le mot nouveau. Essence, essencerie. Cadeau, cadeauter. Enjailler, enjaillement.',
  ],
  dialogue: {
    title: 'Can I say tu?',
    setting: 'At the restaurant, Didier and Lucas talk while the others order. They have just met: Didier proposes tu.',
    lines: [
      ['Didier', 'Lucas, je peux te tutoyer ? Entre collègues, chez nous, on se tutoie vite.', 'Lucas, can I say “tu” to you? Between colleagues, back home, we switch to “tu” quickly.'],
      ['Lucas', 'Avec plaisir ! Alors, dis-moi : tu as grandi à Abidjan ?', 'With pleasure! So tell me: did you grow up in Abidjan?'],
      ['Didier', 'Oui, j’ai grandi à Abidjan, et j’ai fait mes études à Dakar. C’est là que j’ai rencontré Awa.', 'Yes, I grew up in Abidjan, and I studied in Dakar. That’s where I met Awa.'],
      ['Lucas', 'Pardon, je n’ai pas tout compris tout à l’heure. « On va s’enjailler », ça veut dire quoi, exactement ?', 'Sorry, I didn’t understand everything earlier. “On va s’enjailler”, what does that mean, exactly?'],
      ['Didier', 'Ça veut dire s’amuser, passer un bon moment. C’est un mot du nouchi.', 'It means to have fun, to have a good time. It’s a Nouchi word.'],
      ['Lucas', 'Et le nouchi, c’est une langue ?', 'And Nouchi, is it a language?'],
      ['Didier', 'C’est plutôt un argot : l’argot ivoirien. On l’entend surtout à Abidjan.', 'It’s more of a slang: Ivorian slang. You mostly hear it in Abidjan.'],
      ['Lucas', 'Et tu l’utilises au bureau ?', 'And do you use it at the office?'],
      ['Didier', 'Au bureau, je parle plutôt un français courant. Le nouchi, c’est pour les amis.', 'At the office, I mostly speak everyday French. Nouchi is for friends.'],
      ['Lucas', 'Comme le verlan en France, alors ?', 'Like verlan in France, then?'],
      ['Didier', 'Exactement. Chaque langue a ses registres.', 'Exactly. Every language has its registers.'],
      ['Lucas', 'Et le mot « maquis », je peux l’utiliser en France ?', 'And the word “maquis”, can I use it in France?'],
      ['Didier', 'Tu peux, mais précise que c’est un mot d’Abidjan. Sinon, on ne va pas te comprendre !', 'You can, but make it clear it’s a word from Abidjan. Otherwise, people won’t understand you!'],
      ['Lucas', 'Noté. Alors ce soir, c’est moi qui cadeaute les desserts !', 'Noted. So tonight, the desserts are on me!'],
    ],
  },
  exercises: [
    e.match(
      [['une essencerie', 'a petrol station (Senegal)'], ['un maquis', 'a popular open-air restaurant (Côte d’Ivoire)'], ['cadeauter', 'to give as a present'], ['s’enjailler', 'to have a great time'], ['une langue officielle', 'an official language'], ['un emprunt', 'a loanword']],
      'Words from Senegal and Côte d’Ivoire, and two words to talk about languages.',
    ),
    e.read('« C’est le mot essence avec la même fin que boulangerie. » What does it mean?', 'It’s the word essence with the same ending as boulangerie.', ['Petrol is as expensive as bread.', 'The petrol station is at the end of the street, near the bakery.'], '*la fin* here = the ending of a word: the suffix *-erie*.'),
    e.read('« La teranga, par exemple, c’est un mot emprunté au wolof. » What does it mean?', 'Teranga, for example, is a word borrowed from Wolof.', ['Teranga, for example, is a word lent to Wolof.', 'Teranga, for example, is a Wolof word that nobody uses.'], '*emprunter* = to borrow; *emprunté au wolof* = borrowed from Wolof.'),
    e.read('« C’est surtout l’Afrique qui porte la langue. » What does it mean?', 'It is mainly Africa that carries the language forward.', ['Africa only carries the language at school.', 'Above all, Africa wears the language.'], '*surtout* = mainly; *porter* here = to carry, to drive (the growth).'),
    e.tf('« emprunter » means “to lend”.', false, '*emprunter* = to borrow; to lend = *prêter*.', 'meaning', 'grammar'),
    e.tf('« essencerie » is built like « boulangerie »: noun + -erie = a shop or place.', true, '*essence + -erie*, like *épice + -erie = épicerie*.', 'grammar', 'grammar'),
    e.mcq('“in Senegal”', 'au Sénégal', ['en Sénégal', 'à Sénégal'], 'Masculine country: *au*.', 'grammar'),
    e.mcq('“in Côte d’Ivoire”', 'en Côte d’Ivoire', ['au Côte d’Ivoire', 'à la Côte d’Ivoire'], 'Feminine country: *en*.', 'grammar'),
    e.mcq('A colleague says « essencerie ». The most respectful follow-up is…', 'C’est un mot de quel pays ?', ['C’est du mauvais français ?', 'Ça n’existe pas en français.'], 'Ask about the place and the meaning, not about “good” or “bad” French.', 'register'),
    e.mcq('Which noun comes from « lancer » (to launch)?', 'le lancement', ['la lancerie', 'le lançage'], '*verb → -ment*: *lancer → lancement*.', 'grammar'),
    e.cloze('Le boulanger travaille dans une boulang___.', ['erie'], 'noun + *-erie* = the shop.', 'grammar'),
    e.cloze('Au Sénégal, on prend de l’essence à l’___.', ['essencerie'], '*essence + -erie*.', 'meaning'),
    e.cloze('Je change de travail : c’est un grand ___ dans ma vie. (changer → noun)', ['changement'], '*changer → changement*.', 'grammar'),
    e.cloze('Le français est la langue ___ de la Côte d’Ivoire.', ['officielle'], '*la langue officielle* (feminine).', 'meaning'),
    e.conj('cadeauter', 'Passé composé', 'je', ['j’ai cadeauté', "j'ai cadeauté", 'ai cadeauté'], 'Regular -er verb with *avoir*: *j’ai cadeauté*.'),
    e.conj('emprunter', 'Présent', 'nous', ['nous empruntons', 'empruntons'], 'Regular -er verb: *nous empruntons*.'),
    e.conj('s’enjailler', 'Présent', 'on', ['on s’enjaille', "on s'enjaille", 's’enjaille', "s'enjaille"], 'Reflexive -er verb: *on s’enjaille*.'),
    e.reply('A new colleague from Abidjan says: « Ce soir, on va s’enjailler ! » You don’t know the word.', 'You say:', 'Pardon, ça veut dire quoi, exactement ?', ['Ce n’est pas du vrai français.', 'Pardon, vous êtes en retard.'], 'A repair phrase: ask for the meaning, with curiosity.'),
    e.reply('Didier asks: « Je peux te tutoyer ? »', 'You answer:', 'Avec plaisir, on se tutoie !', ['Non merci, je ne mange pas.', 'Avec plaisir, vous pouvez me vouvoyer.'], 'Accept *tu* warmly: *Avec plaisir !*'),
    e.register('At a formal conference you introduce a talk on French in Africa.', 'Mesdames et Messieurs, je voudrais vous présenter quelques mots du français d’Afrique de l’Ouest.', ['Salut tout le monde, on va s’enjailler avec des mots africains !', 'Bon, les mots africains, c’est rigolo, regardez.'], 'Formal opening: *Mesdames et Messieurs, je voudrais vous présenter…*; nouchi stays for friends.'),
    e.order('La teranga est un mot emprunté au wolof', 'Teranga is a word borrowed from Wolof', '*emprunté à* + language (*au wolof*).'),
    e.order('Au Sénégal le français est la langue officielle', 'In Senegal French is the official language', '*au* + masculine country.'),
    e.toFrench('Kinshasa is the largest French-speaking city in the world.', ['Kinshasa est la plus grande ville francophone du monde', 'Kinshasa est la ville francophone la plus grande du monde', 'Kinshasa est la plus grande ville francophone au monde'], 'Superlative: *la plus grande ville* + *du monde*.'),
    e.toFrench('I’m giving you this notebook as a present.', ['Je te cadeaute ce carnet', 'Je vous cadeaute ce carnet', 'Je t’offre ce carnet', 'Je vous offre ce carnet', 'Je te donne ce carnet en cadeau', 'Je vous donne ce carnet en cadeau'], '*cadeauter* (Africa) or *offrir* (everywhere).'),
    e.toFrench('Many people are multilingual.', ['Beaucoup de gens sont plurilingues', 'Beaucoup de personnes sont plurilingues', 'Beaucoup de gens sont multilingues', 'Beaucoup de personnes sont multilingues', 'De nombreuses personnes sont plurilingues'], '*beaucoup de* + plural; *plurilingue* agrees: *plurilingues*.'),
    e.toEnglish('Les mots changent selon les pays, mais c’est la même langue.', ['Words change from country to country, but it is the same language', 'Words change depending on the country, but it is the same language', 'The words change according to the country, but it is the same language', 'Words change from one country to another, but it is the same language', 'Words change depending on the country, but it’s the same language', 'Words change from country to country, but it’s the same language'], '*selon* = depending on; *la même langue* = the same language.'),
    e.mcq('Spiral (Module 26): « le verlan » is…', 'a slang that reverses syllables (louche → chelou)', ['a dialect of Québec', 'the formal register'], 'Module 26: *verlan* reverses syllables. Nouchi plays a similar social role in Abidjan.', 'spiral'),
    e.mcq('Spiral (Module 34): “She is an engineer in Dakar.”', 'Elle est ingénieure à Dakar.', ['Elle est une ingénieuse à Dakar.', 'Elle est ingénieure en Dakar.'], 'Unit 2: *ingénieure*, no article after *être*; *à* + city.', 'spiral'),
    e.spot('Mon collègue habite en Sénégal depuis dix ans.', 'en', 'Masculine country: *au Sénégal*.'),
    e.spot('Tu peux m’emprunter ton stylo, s’il te plaît ?', 'm’emprunter', 'To lend = *prêter*: *Tu peux me prêter ton stylo ?*'),
  ],
}
