// Sources (WebSearch only; spoken-French discourse markers and their use as verbal tics):
// https://www.connexionfrance.com/magazine/verbal-tics-can-puzzle-learners-of-french/774542 (French verbal tics such as du coup, en fait, voilà can puzzle learners)
// https://www.slate.fr/societe/locution-du-coup-tic-langage-bequille-marqueur-societal-expression-langage-francais-generation-linguistique (« du coup » as a very common verbal tic)
// https://www.letemps.ch/societe/coup-javoue-tics-langage-tiquer (du coup, j’avoue: French verbal tics)
// https://www.connexionfrance.com/article/Mag/Language/Use-silence-instead-of-French-filler-words-like-du-coup-says-expert (advice: use a pause instead of filler words like du coup)
// https://www.rtbf.be/article/les-tics-de-langage-une-habitude-nefaste-pour-la-richesse-de-la-langue-les-specialistes-ne-sont-pas-de-cet-avis-11685905 (linguists on verbal tics)
// Module review items reuse the sourced content of Module 26 units 1–4. No other real-world facts.
// Cast: docs/CAST.md (Chloé loves strawberries, tu; Marco is Italian, from Milan, great cook, tu; Inès, tu; Sophie, teacher at the
// Alliance française, vous; Lucas arrived in Lyon in September 2026) and Module 26 units 1–4.
// Calendar check: 27 May 2028 is a Saturday, 30 May 2028 a Tuesday (class day).
import { ex, type UnitSpec } from '@/lib/units/kit'

const e = ex('m26u5')

export const M26U5: UnitSpec = {
  id: '22222222-0000-0000-0000-000000002605',
  key: 'm26u5',
  homeTitle: 'Du coup, en fait, bref',
  homeFocus: 'Small words of fluent speech: du coup, en fait, genre, bref, quand même',
  title: 'Sounding fluent: du coup, en fait, genre, bref, quand même',
  goal: 'understand and use the small words that make spoken French sound natural, know which ones to avoid in an exam or a meeting, and review the whole module.',
  words: [
    {
      group: 'Small words of fluent speech',
      items: [
        { fr: 'du coup', en: 'so; as a result (spoken; easily overused)', pos: 'phrase', example: ['Il pleuvait, du coup on est restés à la maison.', 'It was raining, so we stayed at home.'] },
        { fr: 'en fait', en: 'actually; in fact (to correct or clarify)', pos: 'phrase', example: ['En fait, je viens de Milan.', 'Actually, I’m from Milan.'] },
        { fr: 'genre (filler)', en: 'like; about (very familiar: il était genre minuit = it was like midnight)', pos: 'phrase' },
        { fr: 'bref', en: 'anyway; in short (to sum up and finish a story)', pos: 'adverb' },
        { fr: 'quand même', en: 'still; all the same; really (to insist or show surprise)', pos: 'phrase', example: ['C’est quand même cher !', 'It’s pretty expensive, though!'] },
        { fr: 'tu vois', en: 'you see; you know (to check the other person follows)', pos: 'phrase' },
        { fr: 'ben', en: 'well… (familier, from bien: ben oui = well, yes)', pos: 'interjection' },
        { fr: 'voilà', en: 'there you go; that’s it (to conclude)', pos: 'interjection' },
        { fr: 'par conséquent', en: 'consequently; therefore (formal equivalent of du coup)', pos: 'phrase' },
      ],
    },
    {
      group: 'Talking about how we speak',
      items: [
        { fr: 'tic de langage', en: 'verbal tic; a word you repeat without noticing', pos: 'phrase', gender: 'masculine' },
        { fr: 'résumer', en: 'to sum up', pos: 'verb' },
        { fr: 'préciser', en: 'to clarify; to be more precise', pos: 'verb' },
        { fr: 'insister', en: 'to insist; to stress', pos: 'verb' },
        { fr: 'relier', en: 'to link; to connect', pos: 'verb' },
        { fr: 'éviter', en: 'to avoid', pos: 'verb' },
      ],
    },
    {
      group: 'Also in the story',
      items: [
        { fr: 'pique-niquer', en: 'to have a picnic', pos: 'verb' },
        { fr: 'pique-nique', en: 'picnic', pos: 'noun', gender: 'masculine' },
        { fr: 'herbe', en: 'grass', pos: 'noun', gender: 'feminine' },
        { fr: 'chips', en: 'crisps; potato chips', pos: 'noun', gender: 'feminine' },
        { fr: 'réécrire', en: 'to rewrite', pos: 'verb' },
        { fr: 'sérieuse', en: 'serious (feminine of sérieux)', pos: 'adjective' },
        { fr: 'conséquence', en: 'consequence; result', pos: 'noun', gender: 'feminine' },
        { fr: 'approximer', en: 'to approximate; to give a rough idea', pos: 'verb' },
        { fr: 'naturel', en: 'natural', pos: 'adjective' },
        { fr: 'hocher la tête', en: 'to nod', pos: 'phrase' },
        { fr: 'hoche la tête', en: 'nods (from hocher la tête)', pos: 'phrase' },
        { fr: 'verlan', en: 'back slang: the syllables of a word are reversed (from l’envers)', pos: 'noun', gender: 'masculine' },
      ],
    },
  ],
  chunks: [
    ['En fait, …', 'Actually, … (correcting or clarifying)'],
    ['…, du coup…', '…, so… (a consequence, in speech)'],
    ['Bref, …', 'Anyway, … / To cut a long story short, …'],
    ['C’est quand même cher !', 'It’s pretty expensive, though!'],
    ['Quand même !', 'Honestly! / Come on! (surprise, mild criticism)'],
    ['Tu vois ce que je veux dire ?', 'You see what I mean?'],
    ['Pardon, vous pouvez répéter plus lentement ?', 'Sorry, can you say that again more slowly?'],
  ],
  sections: [
    {
      title: 'What each small word does',
      lines: [
        '***En fait*** corrects or clarifies: *Je pensais qu’il était italien. En fait, il est suisse.* (Actually…)',
        '***Du coup*** gives a consequence, in speech: *J’ai raté le train, du coup je suis arrivé en retard.* (so)',
        '***Bref*** sums up and closes a story: *Bref, tout va bien.* (Anyway / In short)',
        '***Quand même*** insists or shows surprise: *C’est quand même cher !* (It’s pretty expensive, though!) · *Il pleuvait, mais on est sortis quand même.* (anyway)',
        '***Genre*** (very familiar) approximates or compares: *Il était genre minuit.* (like midnight) · ***Tu vois*** checks the listener follows · ***Voilà*** concludes · ***Ben*** opens an answer: *Ben oui !*',
      ],
    },
    {
      title: 'Why they matter, and why not too many',
      lines: [
        'They give you **time to think**, **link ideas** and **show your attitude**. A few of them make you sound natural.',
        'Too many become a ***tic de langage***: four *du coup* in one minute sounds nervous. **One or two per sentence at most.** A short pause is better than a filler.',
        'Register: *en fait*, *quand même*, *bref* are fine almost everywhere. *Du coup* is spoken French: in an exam or a formal email, write *donc*, *alors* or *par conséquent*. *Genre* and *ben* stay with friends.',
      ],
    },
    {
      title: 'Module 26 in one look',
      lines: [
        'Unit 1: three registers (*boulot → travail*; *on est à la bourre → nous accusons un léger retard*). Unit 2: idioms (*poser un lapin, avoir le cafard*).',
        'Unit 3: verlan (*ouf, relou, chelou*) — understand, don’t overuse. Unit 4: text ↔ email (*Tu peux… ? → Pourriez-vous… ?*).',
        'The rule behind all of them: **who is my interlocuteur, and where am I?** When in doubt, choose the registre courant.',
      ],
    },
  ],
  traps: [
    '*du coût* is a spelling mistake: *le coût* = the cost. The marker is ***du coup*** (same sound).',
    '*En fait* is not “in fact” in every sentence: it often means **actually** (a correction), like Portuguese *na verdade*.',
    '*quand même* is not “when even”: it means **still / all the same / really**.',
    'Do not put *genre* in an exam, a job interview or a meeting: it sounds very young and familiar.',
    '*Du coup* is fine in speech, but in a formal email write *par conséquent* or *donc*.',
  ],
  reading: [
    'Le samedi 27 mai 2028, il fait beau et chaud. Sur les quais du Rhône, Chloé, Lucas, Marco et Inès pique-niquent sur l’herbe. Chloé a apporté des fraises, Marco une tarte aux tomates, et Lucas… des chips. Marco dit : « Des chips ? Quand même, Lucas ! Tu vis en France depuis presque deux ans ! »',
    'Lucas rit et raconte sa semaine. Il dit : « Alors, en fait, mercredi, Hugo devait écrire à un client. Du coup, il m’a montré son mail, et genre, il avait écrit salut et à plus à monsieur Garnier ! Du coup, on l’a réécrit ensemble. Et du coup, le client était content. Bref, du coup, tout va bien. »',
    'Chloé lève la main, très sérieuse. Elle dit : « Attends, j’ai compté. Tu as dit du coup quatre fois en une minute ! » Tout le monde rit. Inès ajoute : « C’est vrai, c’est un tic de langage très courant. Moi aussi, je le dis tout le temps. » Lucas est surpris : « En fait, je l’ai appris au bureau, en vous écoutant ! »',
    'Marco explique comment il a appris ces petits mots. Il dit : « Au début, je ne comprenais rien. En fait, ces mots ne changent pas le sens de la phrase. Ils donnent du temps pour réfléchir, ils relient les idées et ils montrent ce qu’on pense. » Puis il donne des exemples avec les mains, comme un vrai professeur :\n- En fait, pour corriger ou préciser : en fait, je ne viens pas de Rome, je viens de Milan !\n- Du coup, pour dire la conséquence : il pleuvait, du coup on est restés à la maison.\n- Il était genre minuit : on approxime, c’est très familier.\n- Bref, pour résumer et finir une histoire.\n- Quand même, pour insister ou montrer sa surprise : c’est quand même cher !',
    'Inès donne un conseil : « Grâce à ces mots, ton français a l’air naturel. Mais un ou deux par phrase, pas plus. Et dans un mail ou une réunion importante, on les évite, surtout genre. » Lucas hoche la tête. Il pense à tout ce qu’il a appris en mai : les trois registres, les expressions, le verlan, les mails formels.',
    'À la fin du pique-nique, Chloé lui demande de résumer son mois en une phrase. Lucas réfléchit, sourit et dit : « Alors, en fait, c’était un mois chargé, mais j’ai appris plein de choses. Bref, je suis content quand même ! » Chloé applaudit : « Trois petits mots, et pas un seul du coup. Bravo ! »',
  ],
  dialogue: {
    title: 'Après l’oral',
    setting: 'Tuesday 30 May, after a short oral presentation in class. Lucas and his teacher Sophie: vous.',
    lines: [
      ['Sophie', 'Lucas, votre présentation était très claire. Bravo.', 'Lucas, your presentation was very clear. Well done.'],
      ['Lucas', 'Merci. Mais j’ai dit « du coup » trop souvent, non ?', 'Thank you. But I said “du coup” (so) too often, didn’t I?'],
      ['Sophie', 'Un peu, oui. Six fois en trois minutes, je crois.', 'A bit, yes. Six times in three minutes, I think.'],
      ['Lucas', 'En fait, je ne le remarque pas quand je parle.', 'Actually, I don’t notice it when I speak.'],
      ['Sophie', 'C’est normal. Mais à l’oral d’un examen, changez de mot : donc, alors, par conséquent.', 'That’s normal. But in an oral exam, change the word: donc, alors, par conséquent (so, then, consequently).'],
      ['Lucas', 'Pardon, vous pouvez répéter plus lentement ?', 'Sorry, can you repeat that more slowly?'],
      ['Sophie', 'Donc, alors, par conséquent. Le dernier est plus soutenu.', 'Donc, alors, par conséquent. The last one is more formal.'],
      ['Lucas', 'Et quand je dis « il était genre minuit » ?', 'And when I say “il était genre minuit” (it was, like, midnight)?'],
      ['Sophie', 'Ça, évitez-le à l’examen. C’est très familier.', 'That, avoid it in the exam. It’s very informal.'],
      ['Lucas', 'Et « quand même » ? C’est familier aussi ?', 'And “quand même” (still, anyway)? Is that informal too?'],
      ['Sophie', 'Non, « quand même » est courant. Vous pouvez l’utiliser presque partout.', 'No, “quand même” is standard. You can use it almost anywhere.'],
      ['Lucas', 'D’accord. Bref, j’ai encore du travail !', 'OK. Anyway, I still have work to do!'],
      ['Sophie', 'Oui, mais vous avez fait d’énormes progrès ce mois-ci.', 'Yes, but you’ve made huge progress this month.'],
      ['Lucas', 'C’est gentil. Bonne soirée, et à jeudi !', 'That’s kind. Have a good evening, and see you Thursday!'],
    ],
  },
  exercises: [
    e.match(
      [['du coup', 'so; as a result'], ['en fait', 'actually'], ['bref', 'anyway; in short'], ['quand même', 'still; all the same'], ['tu vois', 'you see'], ['par conséquent', 'consequently']],
      'The small words of fluent speech.',
    ),
    e.read('« Tu as dit du coup quatre fois en une minute ! » What does it mean?', 'You said “du coup” four times in one minute!', ['You hit four times in one minute!', 'You said “du coup” once every four minutes!'], '*du coup* here is the word itself; *en une minute* = in one minute.'),
    e.read('« En fait, je l’ai appris au bureau, en vous écoutant ! » What does it mean?', 'Actually, I learnt it at the office, by listening to you!', ['In fact, I taught it at the office while you listened!', 'Actually, I will learn it at the office, listening to you!'], '*en fait* = actually; *en écoutant* = by listening (gérondif).'),
    e.read('« Bref, je suis content quand même ! » What does it mean?', 'Anyway, I’m happy all the same!', ['Briefly, I’m happy when it’s the same!', 'Anyway, I’m never happy!'], '*bref* = anyway; *quand même* = all the same.'),
    e.tf('« Genre » is a good word to use in a job interview.', false, '*genre* as a filler is very familiar: keep it for friends.', 'register', 'grammar'),
    e.tf('« En fait » can introduce a correction.', true, '*Je pensais qu’il était italien. En fait, il est suisse.*', 'meaning', 'grammar'),
    e.mcq('Il pleuvait, ___ on est restés à la maison. (a consequence, in speech)', 'du coup', ['en fait', 'quand même'], '*du coup* = so, as a result.', 'meaning'),
    e.mcq('You want to sum up and finish a long story. You say…', 'Bref, tout va bien.', ['En fait, tout va bien.', 'Genre, tout va bien.'], '*bref* closes a story: anyway, in short.', 'meaning'),
    e.mcq('In a DELF-style oral exam, the best word for a consequence is…', 'par conséquent', ['du coup', 'genre'], '*par conséquent* (formal) or *donc*. *du coup* is spoken, *genre* very familiar.', 'register'),
    e.cloze('Je pensais qu’il était italien, mais en ___, il est suisse.', ['fait'], '*en fait* = actually (correction).', 'meaning'),
    e.cloze('___, pour résumer : tout s’est bien passé.', ['Bref', 'bref'], '*Bref* = anyway, in short.', 'meaning'),
    e.cloze('Il pleuvait, mais on est sortis ___ même.', ['quand'], '*quand même* = anyway, all the same.', 'meaning'),
    e.cloze('J’ai raté le train, du ___ je suis arrivé en retard.', ['coup'], '*du coup* (not *coût*, the cost).', 'meaning'),
    e.conj('résumer', 'Présent', 'je', ['je résume', 'résume', 'je resume'], 'Regular -er verb: *je résume*.'),
    e.conj('éviter', 'Impératif', 'vous', ['évitez', 'evitez'], '*Évitez genre à l’examen !*'),
    e.reply('A friend: « Tu viens ce soir ? Il pleut des cordes ! » You are tired but you want to come.', 'You answer:', 'Je suis fatigué, mais je viens quand même !', ['Je suis fatigué, mais je viens quand.', 'Je suis fatigué, du coup je viens quand même pas.'], '*quand même* = all the same, anyway.'),
    e.reply('Your teacher speaks too fast for you.', 'You say:', 'Pardon, vous pouvez répéter plus lentement ?', ['Pardon, tu peux répéter, genre, plus lentement ?', 'Bref, je n’ai pas compris.'], 'Repair phrase with *vous* for your teacher.'),
    e.register('In a formal email, you explain a consequence.', 'Le serveur était en panne ; par conséquent, la livraison est repoussée.', ['Le serveur était en panne, du coup, genre, la livraison est repoussée.', 'Le serveur était en panne, bref, tkt.'], 'Formal writing: *par conséquent*. No *du coup*, *genre* or abbreviations.'),
    e.order('C’est quand même un peu cher', 'It’s a bit expensive though', '*quand même* goes after the verb.'),
    e.order('En fait je viens de Milan', 'Actually I come from Milan', '*En fait* opens the sentence.'),
    e.toFrench('Actually, I’m from Milan.', ['En fait, je viens de Milan', 'En fait je viens de Milan', 'En fait, je suis de Milan', 'En fait je suis de Milan', 'En fait, je suis milanais', 'En fait, je suis milanaise'], '*En fait* = actually.'),
    e.toFrench('It was raining, so we stayed at home. (spoken, with on)', ['Il pleuvait, du coup on est restés à la maison', 'Il pleuvait, du coup on est resté à la maison', 'Il pleuvait, du coup on est restés chez nous', 'Il pleuvait, du coup on est resté chez nous', 'Il pleuvait, donc on est restés à la maison', 'Il pleuvait, donc on est resté à la maison', 'Il pleuvait, alors on est restés à la maison', 'Il pleuvait, alors on est resté à la maison', 'Il pleuvait du coup on est restés à la maison', 'Il pleuvait du coup on est resté à la maison'], 'Imperfect for the background, passé composé for the event; *du coup* = so.'),
    e.toFrench('Anyway, it was a great evening.', ['Bref, c’était une super soirée', "Bref, c'était une super soirée", 'Bref, c’était une très bonne soirée', "Bref, c'était une très bonne soirée", 'Bref, c’était une soirée géniale', "Bref, c'était une soirée géniale", 'Bref, c’était une excellente soirée', "Bref, c'était une excellente soirée", 'Bref, c’était une belle soirée', "Bref, c'était une belle soirée", 'Bref, c’était une soirée super', "Bref, c'était une soirée super"], '*Bref* = anyway, to close the story.'),
    e.toEnglish('C’est quand même cher !', ['It’s pretty expensive, though', "It's pretty expensive, though", 'It’s still expensive', "It's still expensive", 'It is still expensive', 'It’s really expensive', "It's really expensive", 'It’s quite expensive, though', "It's quite expensive, though", 'It’s expensive all the same', "It's expensive all the same", 'It’s expensive, though', "It's expensive, though", 'That’s pretty expensive', "That's pretty expensive", 'That’s still expensive', "That's still expensive"], '*quand même* insists: pretty / really / though.'),
    e.mcq('Spiral (Module 21): “The server was down; consequently, the delivery is postponed.” Which linker fits a formal report?', 'par conséquent', ['parce que', 'grâce à'], 'Consequence: *par conséquent*. *parce que* = cause; *grâce à* = thanks to (positive cause).', 'spiral'),
    e.mcq('Spiral (Module 19): “I don’t think it’s true.”', 'Je ne pense pas que ce soit vrai.', ['Je ne pense pas que c’est vrai.', 'Je ne pense pas que ce sera vrai.'], '*Je ne pense pas que* + subjunctive (*soit*).', 'spiral'),
    e.mcq('Module review (units 1 and 4): You email a client about a delay. Which sentence fits?', 'Nous vous prions de nous excuser pour ce retard.', ['Dsl, on est à la bourre !', 'Bref, du coup, on a du retard.'], 'Client email: registre soutenu, no abbreviation, no filler.', 'review'),
    e.mcq('Module review (units 2 and 3): « Il m’a posé un lapin, il est trop relou ! » means…', 'He stood me up, he’s so annoying!', ['He gave me a rabbit, it’s too heavy!', 'He asked me a question, he’s very weird!'], '*poser un lapin* = to stand someone up; *relou* = verlan of *lourd*; *trop* = very (familiar).', 'review'),
    e.spot('Il pleuvait, du coût on est restés à la maison.', 'coût', '*du coup* (consequence), not *coût* (cost).', 'meaning'),
    e.spot('Je ne pense pas que c’est vrai, en fait.', 'c’est', '*Je ne pense pas que* + subjunctive: *que ce **soit** vrai*.'),
  ],
}
