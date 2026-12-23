// Sources (WebSearch only; each idiom checked against a dictionary of expressions or a language site):
// https://www.expressio.fr/expressions/poser-un-lapin and https://www.thelocal.fr/20190902/french-expression-of-the-day-poser-un-lapin (poser un lapin = not turn up to a date)
// https://www.expressio.fr/expressions/avoir-le-cafard and https://www.lawlessfrench.com/expressions/avoir-le-cafard/ (avoir le cafard = to feel down; cafard = cockroach)
// https://www.expressio.fr/expressions/couter-les-yeux-de-la-tete and https://univext.com/pt/resources/french/words/4256/custar-os-olhos-da-cara (Portuguese equivalent: custar os olhos da cara)
// https://univext.com/pt/resources/french/words/4247/dar-um-bolo and https://en.wiktionary.com/wiki/dar_o_bolo (Brazilian Portuguese dar um bolo / dar o bolo = to stand someone up)
// https://www.lawlessfrench.com/expressions/il-pleut-des-cordes/ and https://www.expressio.fr/expressions/tomber-des-cordes (il pleut des cordes = it is pouring)
// https://www.expressio.fr/expressions/avoir-du-pain-sur-la-planche (avoir du pain sur la planche = a lot of work ahead)
// https://www.lalanguefrancaise.com/dictionnaire/definition/la-tete-dans-le-guidon (avoir la tête dans le guidon = so absorbed in work you cannot step back)
// https://fr.vikidia.org/wiki/Tomber_dans_les_pommes (tomber dans les pommes = to faint)
// https://www.lawlessfrench.com/expressions/casser-les-pieds/ (casser les pieds = to annoy; informal)
// https://www.lawlessfrench.com/expressions/mettre-son-grain-de-sel/ (mettre son grain de sel = to give an unasked-for opinion)
// https://www.lawlessfrench.com/expressions/avoir-dautres-chats-a-fouetter/ (avoir d’autres chats à fouetter = to have more important things to do)
// https://www.lawlessfrench.com/expressions/ce-nest-pas-la-mer-a-boire/ (ce n’est pas la mer à boire = it is not that hard)
// https://www.lawlessfrench.com/expressions/revenons-a-nos-moutons/ (revenons à nos moutons = let’s get back to the subject)
// No other real-world facts (place Bellecour is a real square in Lyon, used only as a meeting point).
// Cast: docs/CAST.md (Marco: great cook, has a car, tu; Chloé: tu with everyone; Madame Bernard: loves flowers, vous both ways;
// Inès: colleague, tu; Hugo: intern then team member; Madame Durand: manager). Module 26 unit 1 (the late Garnier delivery, 12 May 2028).
// Calendar check: 13 May 2028 is a Saturday, 15 May 2028 a Monday.
import { ex, type UnitSpec } from '@/lib/units/kit'

const e = ex('m26u2')

export const M26U2: UnitSpec = {
  id: '22222222-0000-0000-0000-000000002602',
  key: 'm26u2',
  homeTitle: 'Il m’a posé un lapin',
  homeFocus: 'Common idioms: literal picture vs real meaning (poser un lapin, avoir le cafard)',
  title: 'Common idioms: what they say and what they mean',
  goal: 'understand and use a dozen everyday French idioms, know their literal picture and their real meaning, and know which ones to keep out of a work email.',
  words: [
    {
      group: 'Talking about idioms',
      items: [
        { fr: 'expression', en: 'expression; idiom (une expression idiomatique)', pos: 'noun', gender: 'feminine' },
        { fr: 'au sens propre', en: 'literally; in the literal sense', pos: 'phrase' },
        { fr: 'au sens figuré', en: 'figuratively; in the figurative sense', pos: 'phrase' },
      ],
    },
    {
      group: 'Idioms (real meaning · literal picture)',
      items: [
        { fr: 'poser un lapin', en: 'to stand someone up (lit. to put down a rabbit) — poser un lapin à quelqu’un', pos: 'phrase', example: ['Il m’a posé un lapin.', 'He stood me up.'] },
        { fr: 'avoir le cafard', en: 'to feel down; to have the blues (lit. to have the cockroach)', pos: 'phrase', example: ['Ce soir, j’ai le cafard.', 'I’m feeling down tonight.'] },
        { fr: 'coûter les yeux de la tête', en: 'to cost an arm and a leg (lit. to cost the eyes of the head)', pos: 'phrase' },
        { fr: 'il pleut des cordes', en: 'it’s pouring; it’s raining cats and dogs (lit. it’s raining ropes)', pos: 'phrase' },
        { fr: 'avoir du pain sur la planche', en: 'to have a lot of work ahead (lit. to have bread on the board)', pos: 'phrase' },
        { fr: 'avoir la tête dans le guidon', en: 'to be so busy you can’t step back (lit. to have your head in the handlebars)', pos: 'phrase' },
        { fr: 'tomber dans les pommes', en: 'to faint (lit. to fall into the apples)', pos: 'phrase' },
        { fr: 'casser les pieds', en: 'to annoy; to get on someone’s nerves (lit. to break someone’s feet) — familier', pos: 'phrase' },
        { fr: 'mettre son grain de sel', en: 'to butt in with your opinion (lit. to put in your grain of salt)', pos: 'phrase' },
        { fr: 'avoir d’autres chats à fouetter', en: 'to have more important things to do; bigger fish to fry (lit. other cats to whip)', pos: 'phrase' },
        { fr: 'ce n’est pas la mer à boire', en: 'it’s not that hard (lit. it’s not the sea to drink)', pos: 'phrase' },
        { fr: 'revenons à nos moutons', en: 'let’s get back to the point (lit. let’s come back to our sheep)', pos: 'phrase' },
      ],
    },
    {
      group: 'Also in the story',
      items: [
        { fr: 'un lapin', en: 'a rabbit (poser un lapin = to stand someone up)', pos: 'phrase', gender: 'masculine' },
        { fr: 'le cafard', en: 'the cockroach; the blues (avoir le cafard = to feel down)', pos: 'phrase', gender: 'masculine' },
        { fr: 'pain sur la planche', en: 'bread on the board (avoir du pain sur la planche = to have a lot of work ahead)', pos: 'phrase' },
        { fr: 'tête dans le guidon', en: 'head in the handlebars (avoir la tête dans le guidon = too busy to step back)', pos: 'phrase' },
        { fr: 'yeux de la tête', en: 'eyes of the head (coûter les yeux de la tête = to cost a fortune)', pos: 'phrase' },
        { fr: 'dans les pommes', en: 'into the apples (tomber dans les pommes = to faint)', pos: 'phrase' },
        { fr: 'la mer à boire', en: 'the sea to drink (ce n’est pas la mer à boire = it’s not that hard)', pos: 'phrase' },
        { fr: 'grain de sel', en: 'grain of salt (mettre son grain de sel = to butt in with your opinion)', pos: 'phrase' },
        { fr: 'casse les pieds', en: 'annoys (from casser les pieds, familier)', pos: 'phrase' },
        { fr: 'casses les pieds', en: 'annoy (from casser les pieds, familier)', pos: 'phrase' },
        { fr: 'son grain de sel', en: 'his / her two cents (mettre son grain de sel = to butt in)', pos: 'phrase' },
        { fr: 'd’autres chats à fouetter', en: 'more important things to do (lit. other cats to whip)', pos: 'phrase' },
        { fr: 'custar os', en: '(Portuguese) to cost the… (custar os olhos da cara = coûter les yeux de la tête)', pos: 'phrase' },
        { fr: 'olhos da cara', en: '(Portuguese) eyes of the face (custar os olhos da cara = to cost a fortune)', pos: 'phrase' },
        { fr: 'dar um bolo', en: '(Brazilian Portuguese) to give a cake = to stand someone up (poser un lapin)', pos: 'phrase' },
        { fr: 'bouquet', en: 'bunch (of flowers); bouquet', pos: 'noun', gender: 'masculine' },
        { fr: 'morille', en: 'morel (a wild spring mushroom)', pos: 'noun', gender: 'feminine' },
        { fr: 'triste', en: 'sad', pos: 'adjective' },
        { fr: 'garçon', en: 'boy; young man', pos: 'noun', gender: 'masculine' },
        { fr: 'animal', en: 'animal', pos: 'noun', gender: 'masculine' },
        { fr: 'soupirer', en: 'to sigh', pos: 'verb' },
        { fr: 'insecte', en: 'insect', pos: 'noun', gender: 'masculine' },
        { fr: 'discrètement', en: 'discreetly; quietly', pos: 'adverb' },
        { fr: 'mériter', en: 'to deserve', pos: 'verb' },
        { fr: 'tristesse', en: 'sadness', pos: 'noun', gender: 'feminine' },
        { fr: 'tant pis', en: 'too bad; never mind (tant pis pour lui = too bad for him)', pos: 'phrase' },
        { fr: 'perdre connaissance', en: 'to lose consciousness; to pass out', pos: 'phrase' },
        { fr: 's’évanouir', en: 'to faint', pos: 'verb' },
        { fr: 'bof', en: 'meh; so-so (shrug word)', pos: 'interjection' },
        { fr: 'livraison', en: 'delivery', pos: 'noun', gender: 'feminine' },
      ],
    },
  ],
  chunks: [
    ['Il m’a posé un lapin.', 'He stood me up.'],
    ['J’ai un peu le cafard.', 'I’m feeling a bit down.'],
    ['Ça m’a coûté les yeux de la tête.', 'It cost me an arm and a leg.'],
    ['J’ai du pain sur la planche.', 'I’ve got a lot on my plate.'],
    ['Ce n’est pas la mer à boire.', 'It’s not that hard.'],
    ['Pardon, ça veut dire quoi, cette expression ?', 'Sorry, what does that expression mean?'],
    ['C’est une expression, il ne faut pas la prendre au sens propre.', 'It’s an idiom, you mustn’t take it literally.'],
  ],
  sections: [
    {
      title: 'Literal picture, real meaning',
      lines: [
        'An idiom (*une expression*) means more than its words. **Never translate it word by word**: *Il m’a posé un lapin* is not about a rabbit (*un lapin*); it means **he stood me up**.',
        'Learn each idiom as a **block**, with its picture and its meaning: *avoir le cafard* = to have the cockroach → to feel down. The picture helps you remember.',
        'Sometimes Portuguese has the **same picture**: *coûter les yeux de la tête* = *custar os olhos da cara*. Sometimes a **different one**: *poser un lapin* = *dar um bolo* (a cake, not a rabbit!).',
      ],
    },
    {
      title: 'Idioms are normal verbs: conjugate them',
      lines: [
        'The verb changes; the rest stays fixed: *J’**ai** le cafard.* · *Elle **avait** le cafard.* · *Ça **coûte** les yeux de la tête.*',
        'Add the person with a pronoun before the verb: *Il **m’**a posé un lapin.* (to me) · *Tu **me** casses les pieds.* (you annoy me) · *Ne **lui** pose pas de lapin !*',
        'Past tense: *poser* takes *avoir* (*il a posé un lapin*); *tomber* takes *être* (*elle **est tombée** dans les pommes*).',
        'Possessives follow the person: *je mets **mon** grain de sel · il met **son** grain de sel · nous revenons à **nos** moutons*.',
      ],
    },
    {
      title: 'Where can you use them?',
      lines: [
        '**At work, in speech**: *avoir du pain sur la planche*, *avoir la tête dans le guidon*, *ce n’est pas la mer à boire*, *revenons à nos moutons* are fine in a meeting.',
        '**With friends only** (familier): *casser les pieds*, *poser un lapin*. Never in an email to a client or a manager.',
        '**In a formal letter**: no idioms. Say it plainly: *Nous avons beaucoup de travail.*',
      ],
    },
  ],
  traps: [
    '*Il m’a posé une lapin* is wrong: *un lapin* is masculine, and the idiom is fixed.',
    '*Elle a tombé dans les pommes* is wrong: *tomber* uses *être* → *elle est tombée*.',
    'Do not translate English idioms into French word by word: “it costs an arm and a leg” is *ça coûte les yeux de la tête* (or *un bras*), and “raining cats and dogs” is *il pleut des cordes*.',
    'Brazilians: *dar um bolo* does not become *donner un gâteau*; say *poser un lapin*.',
    'Too many idioms in one sentence sound forced. One idiom at the right moment sounds natural.',
  ],
  reading: [
    'Le samedi 13 mai 2028, Marco invite ses voisins à dîner. Dehors, il pleut des cordes. Madame Bernard arrive la première, avec un parapluie et un bouquet de fleurs. Lucas arrive ensuite, fatigué : depuis le retard du projet Garnier, il travaille tous les soirs.',
    'Marco dit : « Il pleut des cordes, mais ce soir, on oublie tout. J’ai acheté des morilles au marché. Elles m’ont coûté les yeux de la tête ! » Lucas rit : « En portugais, on dit presque la même chose : custar os olhos da cara. » Madame Bernard est surprise : « Les mêmes yeux, la même tête ? Comme quoi, nos langues se ressemblent. »',
    'Chloé arrive la dernière, avec quarante minutes de retard. Elle a l’air triste. Elle dit : « Désolée. J’avais rendez-vous avec un garçon à dix-neuf heures, place Bellecour. J’ai attendu une heure sous la pluie. Il m’a posé un lapin ! » Lucas ne comprend pas. Il demande : « Un lapin ? Il t’a donné un animal ? » Tout le monde rit. Marco explique : « Non ! Poser un lapin, c’est ne pas venir à un rendez-vous, sans prévenir. » Lucas répond : « Ah ! Au Brésil, on dit dar um bolo. On donne un gâteau, pas un lapin ! »',
    'Chloé s’assoit et soupire : « Ce soir, j’ai le cafard. » Lucas pense à un insecte, mais cette fois, il ne dit rien. Il cherche discrètement dans son téléphone : avoir le cafard, c’est être triste, sans énergie. Madame Bernard prend la main de Chloé. Elle dit : « Un homme qui pose un lapin ne mérite pas votre tristesse. Tant pis pour lui ! »',
    'Pendant le dîner, Marco demande des nouvelles du travail. Lucas soupire : « J’ai du pain sur la planche. Avec ce retard, j’ai la tête dans le guidon. » Madame Bernard sourit : « Vous parlez déjà comme un Français ! Mais attention, si vous travaillez trop, vous allez tomber dans les pommes. » Lucas ne voit pas le rapport avec les fruits. Il demande : « Pardon, ça veut dire quoi, tomber dans les pommes ? » Marco répond : « Ça veut dire perdre connaissance, s’évanouir. »',
    'À la fin du repas, Chloé va mieux. Elle dit : « Merci. Avec vous, le cafard est parti. » Marco se lève avec un grand plat : « Bon, revenons à nos moutons : qui veut du dessert ? »',
  ],
  dialogue: {
    title: 'Le lundi au bureau',
    setting: 'Monday 15 May, Lucas tells Inès about the dinner. Colleagues and friends: tu.',
    lines: [
      ['Inès', 'Alors, ce dîner chez Marco ?', 'So, how was dinner at Marco’s?'],
      ['Lucas', 'Super, mais j’ai appris plein d’expressions bizarres. Chloé avait le cafard.', 'Great, but I learned loads of weird expressions. Chloé was feeling down (lit. “had the cockroach”).'],
      ['Inès', 'Pourquoi ? Quelqu’un lui a posé un lapin ?', 'Why? Did someone stand her up (lit. “put a rabbit on her”)?'],
      ['Lucas', 'Exactement ! Comment tu as deviné ?', 'Exactly! How did you guess?'],
      ['Inès', 'C’est l’expression classique. Et toi, ça va, avec le projet ?', 'It’s the classic expression. And you, how’s it going with the project?'],
      ['Lucas', 'Bof. J’ai du pain sur la planche, et Hugo me casse les pieds avec ses questions.', 'Meh. I’ve got a lot on my plate (lit. “bread on the board”), and Hugo is getting on my nerves (lit. “breaking my feet”) with his questions.'],
      ['Inès', 'Attention, « casser les pieds », c’est familier. Ne le dis pas devant Madame Durand !', 'Careful, “casser les pieds” is informal. Don’t say it in front of Madame Durand!'],
      ['Lucas', 'Promis. Au fait, ça veut dire quoi, « mettre son grain de sel » ? Hugo l’a dit ce matin.', 'Promise. By the way, what does “mettre son grain de sel” mean? Hugo said it this morning.'],
      ['Inès', 'Donner son avis quand personne ne le demande. Au sens propre, ajouter un grain de sel.', 'To give your opinion when nobody asks for it (to put your two cents in). Literally, to add a grain of salt.'],
      ['Lucas', 'Ah, Hugo fait ça dans toutes les réunions !', 'Ah, Hugo does that in every meeting!'],
      ['Inès', 'Allez, ne t’inquiète pas : la livraison, ce n’est pas la mer à boire.', 'Come on, don’t worry: the delivery isn’t that hard (lit. “not the sea to drink”).'],
      ['Lucas', 'Pas la mer à boire… ça veut dire que ce n’est pas si difficile ?', 'Not the sea to drink… that means it’s not so difficult?'],
      ['Inès', 'Voilà. Et maintenant, au travail : j’ai d’autres chats à fouetter !', 'That’s it. And now, back to work: I’ve got other things to do (lit. “other cats to whip”)!'],
      ['Lucas', 'Moi aussi. Mais ce soir, je note tout dans mon cahier.', 'Me too. But tonight, I’m writing it all down in my notebook.'],
    ],
  },
  exercises: [
    e.match(
      [['poser un lapin', 'to stand someone up'], ['avoir le cafard', 'to feel down'], ['tomber dans les pommes', 'to faint'], ['casser les pieds', 'to annoy'], ['avoir du pain sur la planche', 'to have a lot of work ahead'], ['ce n’est pas la mer à boire', 'it’s not that hard']],
      'Learn each idiom as a block, with its real meaning.',
    ),
    e.read('« Il m’a posé un lapin ! » What does it mean?', 'He stood me up!', ['He gave me a rabbit!', 'He put me in a difficult position!'], '*poser un lapin à quelqu’un* = not to turn up, without warning.'),
    e.read('« Elles m’ont coûté les yeux de la tête ! » What does it mean?', 'They cost me an arm and a leg!', ['They hurt my eyes!', 'They were cheap!'], '*coûter les yeux de la tête* = to be very expensive (Portuguese: *custar os olhos da cara*).'),
    e.read('« Avec ce retard, j’ai la tête dans le guidon. » What does it mean?', 'With this delay, I’m so busy I can’t step back.', ['With this delay, I go to work by bike.', 'With this delay, I have a headache.'], '*avoir la tête dans le guidon* = so absorbed in work you cannot see the bigger picture.'),
    e.tf('« Avoir le cafard » means you have an insect problem at home.', false, 'Literally *un cafard* is a cockroach, but the idiom means **to feel down**.', 'meaning', 'grammar'),
    e.tf('« Tomber dans les pommes » means to faint.', true, '*tomber dans les pommes* = *s’évanouir*, *perdre connaissance*.', 'meaning', 'grammar'),
    e.mcq('What is the literal picture of « il pleut des cordes »?', 'It is raining ropes.', ['It is raining cats.', 'It is raining strings of a guitar.'], '*une corde* = a rope. The real meaning: it’s pouring.', 'meaning'),
    e.mcq('Which idiom means “it’s not that hard”?', 'Ce n’est pas la mer à boire.', ['C’est la mer à boire.', 'Il pleut des cordes.'], '*Ce n’est pas la mer à boire* = it’s not an impossible task. The idiom is used in the negative.', 'meaning'),
    e.mcq('Which idiom should you keep out of an email to your manager?', 'Ce client me casse les pieds.', ['Nous avons du pain sur la planche.', 'Revenons à nos moutons.'], '*casser les pieds* is familier. The other two are fine in a work conversation.', 'register'),
    e.mcq('“Let’s get back to the point.” (in a meeting)', 'Revenons à nos moutons.', ['Revenons à nos lapins.', 'Retournons à nos moutons.'], 'Fixed idiom: *revenons à nos moutons* (sheep).', 'meaning'),
    e.cloze('Elle ne pouvait pas venir, mais elle n’a pas prévenu : elle m’a posé un ___.', ['lapin'], '*poser un lapin* = to stand someone up.', 'meaning'),
    e.cloze('Ce sac coûte les yeux de la ___ !', ['tête', 'tete'], '*coûter les yeux de la tête* = to cost an arm and a leg.', 'meaning'),
    e.cloze('Je travaille trop, j’ai la tête dans le ___.', ['guidon'], '*avoir la tête dans le guidon* (cycling picture: head down on the handlebars).', 'meaning'),
    e.cloze('Bon, revenons à nos ___ : le budget.', ['moutons'], '*revenons à nos moutons* = let’s get back to the point.', 'meaning'),
    e.conj('poser', 'Passé composé', 'il', ['il a posé', 'a posé'], '*poser* takes *avoir*: *il a posé un lapin*.'),
    e.conj('tomber', 'Passé composé', 'elle', ['elle est tombée', 'est tombée', 'elle est tombee'], '*tomber* takes *être*, and the participle agrees: *elle est tombée*.'),
    e.conj('casser', 'Présent', 'tu', ['tu casses', 'casses'], '*Tu me casses les pieds !* (familier)'),
    e.reply('A friend (tu) asks: « Ça va ? Tu as l’air triste. »', 'You answer:', 'Bof, j’ai un peu le cafard ce soir.', ['Bof, j’ai un peu de cafard dans ma cuisine ce soir.', 'Bof, je suis un peu cafard ce soir.'], '*avoir le cafard* (fixed: *avoir* + *le*).'),
    e.reply('A colleague says: « Allez, ce n’est pas la mer à boire ! » You don’t know the idiom.', 'You ask:', 'Pardon, ça veut dire quoi, cette expression ?', ['Pardon, ça dit quoi, cette expression ?', 'Pardon, je ne bois pas la mer.'], 'Repair phrase: *ça veut dire quoi ?*'),
    e.register('In a meeting, you tell your manager (vous) that the team is very busy this week.', 'Nous avons du pain sur la planche cette semaine.', ['Les clients nous cassent les pieds cette semaine.', 'Salut ! On est à la bourre, tu vois.'], '*avoir du pain sur la planche* is fine at work; *casser les pieds* and *tu* are too familiar.'),
    e.order('Il m’a posé un lapin hier soir', 'He stood me up last night', 'Pronoun *m’* before the helper verb *a*.'),
    e.order('Ce n’est pas la mer à boire', 'It’s not that hard', 'Fixed idiom, always in the negative.'),
    e.toFrench('It costs an arm and a leg.', ['Ça coûte les yeux de la tête', 'Cela coûte les yeux de la tête', 'Ça coûte un bras', 'Cela coûte un bras', 'Ça coute les yeux de la tête'], 'French picture: the eyes of the head (or *un bras*).'),
    e.toFrench('She stood me up.', ['Elle m’a posé un lapin', "Elle m'a posé un lapin"], '*poser un lapin à quelqu’un* → *elle m’a posé un lapin*.'),
    e.toFrench('I’m feeling down tonight.', ['J’ai le cafard ce soir', "J'ai le cafard ce soir", 'Ce soir, j’ai le cafard', "Ce soir, j'ai le cafard", 'Ce soir j’ai le cafard', "Ce soir j'ai le cafard", 'J’ai un peu le cafard ce soir', "J'ai un peu le cafard ce soir"], '*avoir le cafard* = to feel down.'),
    e.toEnglish('Il pleut des cordes.', ['It’s pouring', "It's pouring", 'It is pouring', 'It’s raining cats and dogs', "It's raining cats and dogs", 'It is raining cats and dogs', 'It’s pouring with rain', "It's pouring with rain", 'It’s pouring down', "It's pouring down", 'It’s raining heavily', "It's raining heavily", 'It is raining heavily', 'It’s bucketing down', "It's bucketing down"], 'Real meaning, not “ropes”.'),
    e.mcq('Spiral (unit 1): Which version is in the registre soutenu?', 'Je vous prie de bien vouloir m’en excuser.', ['Désolé, j’ai trop de boulot !', 'Excuse-moi, je peux pas.'], 'Soutenu: *Je vous prie de bien vouloir…*', 'spiral'),
    e.mcq('Spiral (Module 23): “You should rest.” (advice)', 'Il faudrait que tu te reposes.', ['Il faudrait que tu te reposeras.', 'Il faudrait de te reposer.'], '*il faudrait que* + subjunctive.', 'spiral'),
    e.spot('Hier soir, il m’a posé une lapin devant le cinéma.', 'une', '*un lapin* (masculine), fixed idiom.'),
    e.spot('Pendant la réunion, Chloé a tombé dans les pommes.', 'a', '*tomber* takes *être*: *Chloé **est** tombée*.'),
  ],
}
