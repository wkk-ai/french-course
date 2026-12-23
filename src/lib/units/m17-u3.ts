// Sources:
// https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8368959/diner (Office québécois de la langue française: “dîner” = the midday meal in Québec)
// https://www.linguno.com/wordUsage/fra/dejeuner-diner-souper-meal-words-that-change-with-the-map and
//   https://www.alliancefrancaise.ca/en/community/blog/your-summer-travel-guide-to-francophone-expressions/
//   (Québec: déjeuner = breakfast, dîner = lunch, souper = evening meal; France: petit-déjeuner, déjeuner, dîner)
// https://vitrinelinguistique.oqlf.gouv.qc.ca/23637/banque-de-depannage-linguistique/le-vocabulaire/usages-au-quebec-et-en-francophonie/emploi-et-sens-de-magasiner-et-de-magasinage
//   (OQLF: use and meaning of “magasiner” = to go shopping)
// https://vitrinelinguistique.oqlf.gouv.qc.ca/redirection/ficheuid/8361442 (OQLF: “fin de semaine” = weekend)
// https://thecanadianencyclopedia.ca/en/article/depanneur and https://dchp.arts.ubc.ca/entries/depanneur (dépanneur = corner / convenience store in Québec)
// https://en.wikipedia.com/wiki/Quebec_French_lexicon and https://www.quebec-cite.com/fr/ville-quebec/expressions-quebecoises
//   (informal Québec words: char = car, blonde = girlfriend, chum = boyfriend / friend)
// https://Www.wikipedia.org/wiki/Quebec_French_syntax and
//   https://correspo.ccdmd.qc.ca/wp-content/uploads/2020/05/correspondance-dou-vient-le-tu-interrogatif-et-cest-tu-pertinent-de-lenseigner.pdf
//   (the informal yes/no question particle “-tu”: Tu veux-tu… ? C’est-tu… ?)
// https://montreal.ca/lieux/belvedere-kondiaronk and https://www.mtl.org/fr/quoi-faire/activites/parc-du-mont-royal (the lookout on Mount Royal, view over the city)
// Thomas’s partner Geneviève and their children Rosalie and Samuel are new cast facts (invented).
import { ex, type UnitSpec } from '@/lib/units/kit'

const e = ex('m17u3')

export const M17U3: UnitSpec = {
  id: '22222222-0000-0000-0000-000000001703',
  key: 'm17u3',
  homeTitle: 'Le français du Québec',
  homeFocus: 'Québec words: déjeuner, dîner, souper, char, magasiner; Tu veux-tu… ?',
  title: 'Québec French: meals, cars and the little “-tu”',
  goal: 'understand everyday Québec French: the meals (déjeuner, dîner, souper), common words (char, blonde, magasiner, fin de semaine, dépanneur), the question word -tu (Tu veux-tu un café ?), and ask politely when a word is new to you.',
  words: [
    {
      group: 'Meals in Québec',
      items: [
        { fr: 'déjeuner', en: 'lunch (France); breakfast (Québec) — also the verb: to have that meal', pos: 'noun', gender: 'masculine', example: ['Au Québec, on prend le déjeuner le matin.', 'In Québec, you have breakfast (le déjeuner) in the morning.'] },
        { fr: 'dîner', en: 'dinner (France); lunch, the midday meal (Québec) — also the verb: to have that meal', pos: 'noun', gender: 'masculine', example: ['Au Québec, on dîne à midi.', 'In Québec, people have lunch (dîner) at noon.'] },
        { fr: 'souper', en: 'to have the evening meal (Québec); le souper = the evening meal', pos: 'verb', example: ['Tu viens souper chez nous ?', 'Are you coming over for dinner?'] },
        { fr: 'repas', en: 'meal', pos: 'noun', gender: 'masculine' },
      ],
    },
    {
      group: 'Québec words',
      items: [
        { fr: 'char', en: 'car (Québec, informal; in France: une voiture). In France, un char = a tank or a parade float', pos: 'noun', gender: 'masculine' },
        { fr: 'blonde', en: 'blond (feminine); in Québec, informal: girlfriend, partner (ma blonde = my girlfriend)', pos: 'noun', gender: 'feminine' },
        { fr: 'chum', en: 'boyfriend; partner; also a friend (Québec, informal)', pos: 'noun', gender: 'masculine' },
        { fr: 'magasiner', en: 'to go shopping (Québec; in France: faire les magasins, faire du shopping)', pos: 'verb' },
        { fr: 'fin de semaine', en: 'weekend (Québec; in France: le week-end)', pos: 'phrase', gender: 'feminine' },
        { fr: 'dépanneur', en: 'corner shop; convenience store (Québec)', pos: 'noun', gender: 'masculine' },
        { fr: 'courriel', en: 'email (the usual word in Québec; in France: un mail, un e-mail)', pos: 'noun', gender: 'masculine' },
        { fr: 'québécois', en: 'from Québec; Quebecer (feminine: québécoise)', pos: 'adjective' },
      ],
    },
    {
      group: 'When a word is new',
      items: [
        { fr: 'mot', en: 'word', pos: 'noun', gender: 'masculine' },
        { fr: 'expliquer', en: 'to explain', pos: 'verb' },
        { fr: 'mélanger', en: 'to mix up; to mix', pos: 'verb', note: 'nous mélangeons' },
      ],
    },
    {
      group: 'Also in the story',
      items: [
        { fr: 'enfin', en: 'at last; finally', pos: 'adverb' },
        { fr: 'texto', en: 'text message', pos: 'noun', gender: 'masculine' },
        { fr: 'Thomas', en: 'Thomas (Madame Bernard’s son, lives in Montréal)', pos: 'noun' },
        { fr: 'Geneviève', en: 'Geneviève (Thomas’s partner)', pos: 'noun' },
        { fr: 'Rosalie', en: 'Rosalie (Thomas’s daughter, 10)', pos: 'noun' },
        { fr: 'Samuel', en: 'Samuel (Thomas’s son, 7)', pos: 'noun' },
        { fr: 'Montréal', en: 'Montreal (city in Quebec, Canada)', pos: 'noun' },
        { fr: 'Québec', en: 'Quebec (the province) or Québec City (la ville de Québec)', pos: 'noun' },
        { fr: 'Vieux-Québec', en: 'Old Québec (the historic centre of Québec City)', pos: 'noun', gender: 'masculine' },
        { fr: 'bienvenue', en: 'welcome', pos: 'interjection' },
        { fr: 'passer chercher', en: 'to pick (someone) up', pos: 'phrase' },
        { fr: 'relire', en: 'to read again', pos: 'verb' },
        { fr: 'ça veut dire quoi', en: 'what does that mean', pos: 'phrase' },
        { fr: 'rire', en: 'to laugh (past: ri)', pos: 'verb' },
        { fr: 'langue familière', en: 'informal language', pos: 'phrase', gender: 'feminine' },
        { fr: 'noter', en: 'to write down; to note', pos: 'verb' },
        { fr: 'carnet', en: 'notebook', pos: 'noun', gender: 'masculine' },
        { fr: 'monter', en: 'to go up; to climb', pos: 'verb' },
        { fr: 'belvédère', en: 'lookout; viewpoint', pos: 'noun', gender: 'masculine' },
        { fr: 'mont Royal', en: 'Mount Royal (the hill in the middle of Montréal)', pos: 'phrase', gender: 'masculine' },
        { fr: 'là-haut', en: 'up there', pos: 'adverb' },
        { fr: 'toute la ville', en: 'the whole city', pos: 'phrase' },
        { fr: 'montrer', en: 'to show', pos: 'verb' },
        { fr: 'centre-ville', en: 'city centre; downtown', pos: 'noun', gender: 'masculine' },
        { fr: 'faire les magasins', en: 'to go shopping (France)', pos: 'phrase' },
        { fr: 'présenter', en: 'to introduce (a person); to present', pos: 'verb' },
        { fr: 'cheveux bruns', en: 'brown hair', pos: 'phrase', gender: 'masculine' },
        { fr: 'cheveux', en: 'hair', pos: 'noun', gender: 'masculine' },
        { fr: 'petite amie', en: 'girlfriend', pos: 'phrase', gender: 'feminine' },
        { fr: 'petit ami', en: 'boyfriend', pos: 'phrase', gender: 'masculine' },
        { fr: 'pendant le repas', en: 'during the meal', pos: 'phrase' },
        { fr: 'dix ans', en: 'ten years old', pos: 'phrase' },
        { fr: 'avec plaisir', en: 'with pleasure; gladly', pos: 'phrase' },
        { fr: 'dessert', en: 'dessert', pos: 'noun', gender: 'masculine' },
        { fr: 'au coin de la rue', en: 'on the corner of the street', pos: 'phrase' },
        { fr: 'bravo', en: 'well done', pos: 'interjection' },
        { fr: 'réserver', en: 'to book; to reserve', pos: 'verb' },
        { fr: 'billet', en: 'ticket (train, plane, concert)', pos: 'noun', gender: 'masculine' },
        { fr: 'hôtel', en: 'hotel', pos: 'noun', gender: 'masculine' },
        { fr: 'pas grave', en: 'no big deal; never mind', pos: 'phrase' },
        { fr: 'se comprendre', en: 'to understand each other', pos: 'verb' },
        { fr: 'gâteau', en: 'cake', pos: 'noun', gender: 'masculine' },
        { fr: 'cuisiner', en: 'to cook', pos: 'verb' },
        { fr: 'sirop d’érable', en: 'maple syrup', pos: 'phrase', gender: 'masculine' },
        { fr: 'peut-être', en: 'maybe; perhaps', pos: 'adverb' },
        { fr: 'billet de retour', en: 'return ticket (for the way back)', pos: 'phrase', gender: 'masculine' },
      ],
    },
  ],
  chunks: [
    ['Tu viens souper chez nous ?', 'Are you coming over for dinner? (Québec)'],
    ['On dîne à midi.', 'We have lunch at noon. (Québec)'],
    ['Qu’est-ce que tu fais en fin de semaine ?', 'What are you doing at the weekend? (Québec)'],
    ['Ça veut dire quoi, « char » ?', 'What does “char” mean?'],
    ['Comment on dit ça en France ?', 'How do you say that in France?'],
    ['Je vais tout mélanger !', 'I’m going to mix everything up!'],
    ['Pas grave, on se comprend.', 'No problem, we understand each other.'],
  ],
  sections: [
    {
      title: 'Three meals, two maps',
      lines: [
        'Same words, **different times of day**. In Québec, the meals have older names that France changed long ago:',
        '**Québec**: le matin *le **déjeuner***, à midi *le **dîner***, le soir *le **souper***.',
        '**France**: le matin *le **petit-déjeuner***, à midi *le **déjeuner***, le soir *le **dîner***.',
        'So *Viens dîner chez nous !* means “come for lunch” in Montréal, but “come for dinner” in Lyon. If you are not sure, ask: *C’est à quelle heure ?*',
      ],
    },
    {
      title: 'Same French, some different words',
      lines: [
        'Québec French has the same grammar as the French of France. Some everyday words are different, and they are **normal and correct** in Québec:',
        '*la fin de semaine* (France: *le week-end*) · *magasiner* (France: *faire les magasins*) · *un courriel* (France: *un mail*) · *un dépanneur* (a corner shop).',
        'Some are **informal** (with friends, not in a meeting): *un char* (a car), *ma blonde* (my girlfriend), *mon chum* (my boyfriend, or a friend).',
        'You do not need to speak like a Quebecer. Understand these words, and speak your own French: everybody will understand you.',
      ],
    },
    {
      title: 'The little -tu in questions (to understand)',
      lines: [
        'In informal Québec speech, people often add **-tu** after the verb to make a yes / no question. It does **not** mean “you” here; it is just a question mark you can hear.',
        '*Tu veux-tu un café ?* = *Tu veux un café ?* (Do you want a coffee?) · *C’est-tu loin ?* = *C’est loin ?* (Is it far?) · *Tu restes-tu pour le souper ?* = Are you staying for dinner?',
        'For now, just **recognise** it. In your own French, a question with your voice going up is perfect: *Tu restes pour le souper ?*',
      ],
    },
  ],
  traps: [
    'In Montréal, *On dîne à midi* is right: *le dîner* is lunch there. Don’t arrive at 8 p.m.!',
    '*ma blonde* in Québec is “my girlfriend”, whatever her hair colour. *Elle est blonde* still means she has blond hair.',
    '*-tu* in *Tu veux-tu… ?* is not a second “you”. Do not translate it twice.',
    '*char*, *blonde* and *chum* are informal: in a work email, write *voiture*, *conjointe*, *ami*.',
    'Portuguese speakers: *magasiner* is not “to store”: it means to go shopping.',
  ],
  reading: [
    'Le dimanche 4 juillet, la valise de Lucas est enfin arrivée à son hôtel. Le même jour, il a reçu un texto de Thomas, le fils de madame Bernard : « Salut Lucas ! Bienvenue à Montréal ! Je passe te chercher demain matin avec mon char. Tu veux-tu venir dîner chez nous après ? »',
    'Lucas a lu le message deux fois. Un char ? Dîner après le matin ? Il a répondu : « Merci beaucoup ! Mais pardon, ça veut dire quoi, char ? »',
    'Thomas l’a appelé tout de suite. Il a ri et il a expliqué : « Ici, au Québec, un char, c’est une voiture, en langue familière. Et le dîner, c’est le repas de midi. Le matin, on prend le déjeuner, à midi, le dîner, et le soir, le souper. » Lucas a noté les trois mots dans son carnet.',
    'Lundi matin, Thomas est arrivé avec sa voiture… son char ! Ils sont montés au belvédère du mont Royal. De là-haut, on voit toute la ville. Thomas a montré le centre-ville à Lucas : « Si tu veux magasiner, c’est là. Magasiner, c’est faire les magasins, comme on dit en France. »',
    'À midi, ils ont pris le dîner chez Thomas. Thomas a dit : « Lucas, je te présente Geneviève, ma blonde, et nos enfants, Rosalie et Samuel. » Lucas a regardé Geneviève : elle a les cheveux bruns ! Geneviève a ri : « Au Québec, ma blonde, ça veut dire ma petite amie. Et pour un homme, on dit mon chum. »',
    'Pendant le repas, Rosalie, qui a dix ans, a demandé : « Tu restes-tu pour le souper aussi ? » Lucas a compris : avec ce petit mot à la fin, c’est une question. Il a répondu : « Avec plaisir ! Mais avant, je dois passer au dépanneur, au coin de la rue, pour acheter un dessert. »',
    'Thomas a souri : « Bravo, tu parles déjà québécois ! Et en août, quand je viendrai à Lyon, comme chaque été, c’est toi qui m’expliqueras les mots de France. »',
  ],
  dialogue: {
    title: 'Plans for the weekend',
    setting: 'At dinner (le souper) at Thomas’s home. Geneviève and Lucas: tu.',
    lines: [
      ['Geneviève', 'Alors, Lucas, qu’est-ce que tu fais en fin de semaine ?', 'So, Lucas, what are you doing this weekend?'],
      ['Lucas', 'Vendredi, je prends le train pour Québec. J’ai réservé un hôtel dans le Vieux-Québec.', 'On Friday, I’m taking the train to Québec City. I’ve booked a hotel in Old Québec.'],
      ['Geneviève', 'Super ! Tu as-tu ton billet de retour ?', 'Great! Do you have your return ticket?'],
      ['Lucas', 'Pas encore. Je vais le réserver ce soir.', 'Not yet. I’m going to book it tonight.'],
      ['Geneviève', 'Et samedi, tu vas-tu magasiner dans le Vieux-Québec ?', 'And on Saturday, are you going shopping in Old Québec?'],
      ['Lucas', 'Magasiner ? Ah oui, faire les magasins ! Peut-être un peu.', '“Magasiner”? Oh yes, go shopping! Maybe a little.'],
      ['Geneviève', 'Achète du sirop d’érable pour ta sœur. Elle va adorer.', 'Buy some maple syrup for your sister. She’ll love it.'],
      ['Lucas', 'Bonne idée ! Et le repas du soir, ici, c’est le souper, c’est ça ?', 'Good idea! And the evening meal here is “le souper”, right?'],
      ['Geneviève', 'Oui. Le déjeuner le matin, le dîner à midi, le souper le soir.', 'Yes. Breakfast (“déjeuner”) in the morning, lunch (“dîner”) at noon, dinner (“souper”) in the evening.'],
      ['Lucas', 'Et en France, le déjeuner, c’est à midi ! Je vais tout mélanger.', 'And in France, “le déjeuner” is at noon! I’m going to mix everything up.'],
      ['Geneviève', 'Pas grave, on se comprend toujours. Tu veux-tu du dessert ?', 'No problem, we always understand each other. Do you want some dessert?'],
      ['Lucas', 'Oui, avec plaisir ! C’est-tu toi qui as fait le gâteau ?', 'Yes, I’d love some! Did you make the cake?'],
      ['Geneviève', 'Non, c’est Thomas. Il cuisine mieux que moi !', 'No, Thomas did. He cooks better than me!'],
    ],
  },
  exercises: [
    e.match(
      [['le char', 'the car (Québec, informal)'], ['magasiner', 'to go shopping'], ['la fin de semaine', 'the weekend'], ['le dépanneur', 'the corner shop'], ['le courriel', 'the email']],
      'Québec words.',
    ),
    e.read('« Je passe te chercher demain matin avec mon char. » What does it mean?', 'I’ll pick you up tomorrow morning in my car.', ['I’ll look for you tomorrow morning with my dog.', 'Come and find me tomorrow morning at the station.'], '*passer chercher* = to pick up; *un char* = a car (Québec, informal).'),
    e.read('« Tu restes-tu pour le souper aussi ? » What does it mean?', 'Are you staying for dinner too?', ['You are staying, you, for dinner too.', 'Are you staying for lunch too?'], '*-tu* marks a yes / no question; *le souper* = the evening meal.'),
    e.read('« Le matin, on prend le déjeuner, à midi, le dîner, et le soir, le souper. » What does it mean? (Québec)', 'In the morning we have breakfast, at noon lunch, and in the evening dinner.', ['In the morning we have lunch, at noon dinner, and in the evening soup.', 'We have breakfast at noon and dinner in the morning.'], 'Québec: *déjeuner* (morning), *dîner* (noon), *souper* (evening).'),
    e.tf('In Québec, « le dîner » is the midday meal.', true, 'In France it is the evening meal.', 'vocabulary', 'grammar'),
    e.tf('In « Tu veux-tu un café ? », the second « tu » means “you” again.', false, 'It only marks a yes / no question (informal Québec).', 'grammar', 'grammar'),
    e.mcq('In Lyon, a friend says « Viens dîner samedi ! ». When do you go?', 'in the evening', ['at noon', 'in the morning'], 'In France, *le dîner* is the evening meal.', 'meals'),
    e.mcq('In Montréal, Thomas says « Viens dîner samedi ! ». When do you go?', 'at noon', ['in the evening', 'in the morning'], 'In Québec, *le dîner* is the midday meal.', 'meals'),
    e.mcq('« C’est-tu loin ? » means…', 'Is it far?', ['Is it you who is far?', 'You are far.'], '*-tu* = question marker.', 'questions'),
    e.mcq('Which word is informal (not for a work email)?', 'un char', ['une voiture', 'un courriel'], '*char*, *blonde*, *chum* = informal Québec.', 'register'),
    e.cloze('Au Québec, le repas du soir, c’est le ___.', ['souper'], 'Québec: *le souper*.', 'meals'),
    e.cloze('En France, le repas du matin, c’est le ___.', ['petit-déjeuner', 'petit déjeuner', 'petit-dejeuner', 'petit dejeuner'], 'France: *le petit-déjeuner*.', 'meals'),
    e.cloze('Samedi, je vais ___ au centre-ville. (to go shopping, Québec word)', ['magasiner'], '*magasiner* = to go shopping.', 'vocabulary'),
    e.cloze('Pardon, ça veut ___ quoi, « char » ?', ['dire'], '*Ça veut dire quoi ?* = What does it mean?', 'repair'),
    e.conj('mélanger', 'Présent', 'nous', ['nous mélangeons', 'mélangeons', 'nous melangeons', 'melangeons'], 'Keep the e before -ons: *nous mélangeons* (like *manger*).'),
    e.conj('souper', 'Présent', 'on', ['on soupe', 'soupe'], 'Regular -er verb: *on soupe*.'),
    e.conj('rire', 'Passé composé', 'il', ['il a ri', 'a ri'], '*rire → ri*.'),
    e.reply('Rosalie asks: « Tu veux-tu du gâteau ? »', 'You answer:', 'Oui, avec plaisir !', ['Non, je ne suis pas tu.', 'Oui, tu veux.'], 'It is just “Do you want some cake?”.'),
    e.reply('Thomas says « Je passe te chercher avec mon char. » You don’t know the word.', 'You say:', 'Pardon, ça veut dire quoi, « char » ?', ['Oui, c’est compris, merci.', 'Pardon, tu es un char ?'], 'A repair phrase: *Ça veut dire quoi ?*'),
    e.register('You write a work email to a client in Montréal about Saturday.', 'Bonjour, je serai disponible samedi. Bonne fin de semaine !', ['Salut ! Tu veux-tu venir avec ton char ?', 'Hé, ma blonde et moi, on arrive !'], 'Work: no informal words; *fin de semaine* is fine in Québec.'),
    e.order('Qu’est-ce que tu fais en fin de semaine', 'What are you doing at the weekend', '*en fin de semaine* = at the weekend (Québec).'),
    e.order('Au Québec on dîne à midi', 'In Quebec we have lunch at noon', 'Québec: *dîner* = lunch.'),
    e.toFrench('What does it mean?', ['Ça veut dire quoi', 'Qu’est-ce que ça veut dire', "Qu'est-ce que ça veut dire", 'Ça veut dire quoi ?', 'Qu’est-ce que ça veut dire ?'], 'A repair phrase.'),
    e.toFrench('How do you say that in France?', ['Comment on dit ça en France', 'Comment dit-on ça en France', 'Comment est-ce qu’on dit ça en France', "Comment est-ce qu'on dit ça en France"], '*Comment on dit… ?*'),
    e.toFrench('We have lunch at noon. (in Québec)', ['On dîne à midi', 'Nous dînons à midi', 'On dine à midi', 'Nous dinons à midi'], 'Québec: *dîner* = to have lunch.'),
    e.toEnglish('Tu viens souper chez nous ?', ['Are you coming to dinner at our place', 'Are you coming for dinner at our place', 'Are you coming over for dinner', 'Do you want to come for dinner at our place', 'Are you coming to our place for dinner', 'Are you coming to dinner at our house', 'Are you coming for dinner at our house', 'Are you coming over for supper', 'Are you coming for supper at our place', 'Are you coming to our house for dinner'], '*souper* = to have the evening meal (Québec).'),
    e.mcq('Spiral (unit 2): An officer asks: « Combien de temps resterez-vous ? » You answer:', 'Deux semaines.', ['Depuis hier.', 'Par le vol de Paris.'], '*Combien de temps* = how long.', 'spiral'),
    e.mcq('Spiral (Module 12): “Thomas cooks better than me.”', 'Thomas cuisine mieux que moi.', ['Thomas cuisine meilleur que moi.', 'Thomas cuisine plus bien que moi.'], '*bien → mieux* (adverb); *meilleur* goes with nouns.', 'spiral'),
    e.spot('Au Québec, le souper est le repas de midi pour tout le monde.', 'souper', 'At noon it is *le dîner*; *le souper* is the evening meal.'),
    e.spot('Thomas passe me chercher avec sa char demain matin.', 'sa', '*char* is masculine: *son char*.'),
  ],
}
