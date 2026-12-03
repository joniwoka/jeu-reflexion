/* v1.50.12 : theme Francais (CM1 - CM2) : 100 questions sur la grammaire, la conjugaison, l'orthographe, le vocabulaire et la lecture, d'apres les programmes de l'ecole elementaire. Charge a la demande par la tuile « Francais » du menu (comme civic.js). Format d'une ligne : question|bonne reponse|mauvaise 1|mauvaise 2|mauvaise 3|explication. */
(function(){
if(typeof QB==='undefined'||(QB.fr&&QB.fr.length))return;
QB.fr=[];
QLOAD('fr',`
# Grammaire
Quelle est la nature du mot « rapidement » dans « Il court rapidement » ?|Un adverbe|Un adjectif|Un nom|Un verbe|Rapidement ne change jamais de forme et précise le verbe courir : c'est un adverbe.
Quelle est la nature du mot « petite » dans « une petite maison » ?|Un adjectif qualificatif|Un nom|Un déterminant|Un adverbe|Petite donne une précision sur le nom maison.
Quelle est la nature du mot « les » dans « les enfants jouent » ?|Un déterminant (article défini)|Un pronom personnel|Un adjectif|Un adverbe|Le mot les se place devant le nom enfants : c'est un article défini.
Dans « Léa mange une pomme », quel est le sujet du verbe ?|Léa|Une pomme|Mange|Il n'y a pas de sujet|On trouve le sujet avec « Qui est-ce qui mange ? » : c'est Léa.
Dans « Léa mange une pomme », quelle est la fonction de « une pomme » ?|Complément d'objet direct (COD)|Sujet|Attribut du sujet|Complément circonstanciel|Une pomme répond à la question « mange quoi ? », sans préposition.
Dans « Paul parle à son frère », quelle est la fonction de « à son frère » ?|Complément d'objet indirect (COI)|Complément d'objet direct|Sujet|Complément circonstanciel de lieu|Le complément est introduit par la préposition à et répond à « parle à qui ? ».
Dans « Le chat est noir », quelle est la fonction de « noir » ?|Attribut du sujet|Complément d'objet direct|Complément du nom|Complément circonstanciel|Le verbe être relie le sujet chat à son attribut noir.
Dans « Nous partons demain matin », « demain matin » est un complément circonstanciel de quoi ?|De temps|De lieu|De manière|De cause|Il répond à la question « quand ? ».
Dans « Elle habite à Lyon », « à Lyon » est un complément circonstanciel de quoi ?|De lieu|De temps|De manière|De but|Il répond à la question « où ? ».
Qu'est-ce qu'un verbe à l'infinitif ?|Un verbe non conjugué, comme chanter|Un verbe au passé|Un verbe à la troisième personne|Un verbe au futur|L'infinitif est la forme du verbe que l'on trouve dans le dictionnaire.
Combien de groupes de verbes distingue-t-on en conjugaison ?|Trois|Deux|Quatre|Cinq|Le 1er groupe (verbes en -er), le 2e groupe (comme finir) et le 3e groupe (les autres).
À quel groupe appartient le verbe « finir » ?|Au 2e groupe|Au 1er groupe|Au 3e groupe|À aucun groupe|Finir se termine par -ir et fait « nous finissons » : c'est un verbe du 2e groupe.
À quel groupe appartient le verbe « aller » ?|Au 3e groupe|Au 1er groupe|Au 2e groupe|À aucun groupe|Aller est irrégulier : il appartient au 3e groupe malgré sa terminaison en -er.
Quelle phrase est une phrase interrogative ?|Où vas-tu ?|Va à l'école.|Quel beau temps !|Il va à l'école.|Une phrase interrogative pose une question et se termine par un point d'interrogation.
Quelle phrase est à la forme négative ?|Je ne mange pas de viande.|Je mange de la viande.|Mange de la viande !|Quelle bonne viande !|La négation encadre le verbe avec ne ... pas.
Dans « Les élèves lisent », quel est le groupe sujet ?|Les élèves|Lisent|Les|Élèves lisent|Qui est-ce qui lit ? Les élèves.
Que remplace le pronom « elle » dans « Marie arrive, elle sourit » ?|Le nom Marie|Le verbe arriver|Un adjectif|Un adverbe|Un pronom remplace un nom pour éviter les répétitions.
Quel est le féminin de « un acteur » ?|Une actrice|Une acteuse|Une acteure|Une actrise|Beaucoup de noms en -teur font -trice au féminin.
Quel est le pluriel de « un journal » ?|Des journaux|Des journals|Des journales|Des journal|Les noms en -al font leur pluriel en -aux.
Quel est le pluriel de « un chou » ?|Des choux|Des chous|Des chouxs|Des choues|Chou fait partie des sept noms en -ou qui prennent un x au pluriel : bijou, caillou, chou, genou, hibou, joujou, pou.
Quel est le pluriel de « un bateau » ?|Des bateaux|Des bateaus|Des bateau|Des bateauxs|Les noms en -eau prennent un x au pluriel.
À quoi sert un complément du nom ?|À préciser un nom|À remplacer un verbe|À indiquer le temps|À relier deux phrases|Dans « la porte du garage », du garage complète le nom porte.
Quelle ponctuation termine une phrase exclamative ?|Un point d'exclamation|Un point d'interrogation|Une virgule|Des guillemets|Par exemple : « Quel beau cadeau ! ».
Qu'est-ce qu'un mot invariable ?|Un mot qui ne change jamais de forme|Un mot qui prend un s au pluriel|Un verbe conjugué|Un nom féminin|Mais, donc, avec ou toujours s'écrivent toujours de la même façon.
# Conjugaison
Comment conjugue-t-on « chanter » au présent avec « nous » ?|Nous chantons|Nous chantez|Nous chantent|Nous chantions|La terminaison est -ons avec nous.
Comment conjugue-t-on « faire » au présent avec « vous » ?|Vous faites|Vous faisez|Vous fait|Vous faisent|Faire est irrégulier : vous faites.
Comment conjugue-t-on « aller » au présent avec « ils » ?|Ils vont|Ils allent|Ils vons|Ils alles|Le verbe aller est irrégulier : ils vont.
Comment dit-on « manger » au passé composé avec « je » ?|J'ai mangé|Je mangeais|Je mangerai|Je mange|Le passé composé se forme avec l'auxiliaire avoir ou être et le participe passé.
Quel auxiliaire utilise-t-on pour « aller » au passé composé ?|L'auxiliaire être|L'auxiliaire avoir|Aucun auxiliaire|Le verbe faire|On dit « je suis allé » ou « je suis allée ».
Comment écrit-on « Elles sont arriv... » ?|Elles sont arrivées|Elles sont arrivés|Elles sont arrivé|Elles sont arrivée|Avec l'auxiliaire être, le participe passé s'accorde avec le sujet : féminin pluriel.
Comment écrit-on « Les pommes que j'ai mang... » ?|Les pommes que j'ai mangées|Les pommes que j'ai mangé|Les pommes que j'ai mangés|Les pommes que j'ai mangée|Avec avoir, le participe s'accorde avec le COD placé avant le verbe : les pommes, féminin pluriel.
Comment conjugue-t-on « chanter » à l'imparfait avec « je » ?|Je chantais|Je chantai|Je chanterai|Je chante|Les terminaisons de l'imparfait sont -ais, -ais, -ait, -ions, -iez, -aient.
Comment conjugue-t-on « finir » à l'imparfait avec « nous » ?|Nous finissions|Nous finissons|Nous finirons|Nous finîmes|À l'imparfait, finir devient finiss- : nous finissions.
Comment conjugue-t-on « parler » au futur avec « tu » ?|Tu parleras|Tu parlera|Tu parlerais|Tu parlas|Au futur, les terminaisons sont -rai, -ras, -ra, -rons, -rez, -ront.
Comment conjugue-t-on « avoir » au futur avec « il » ?|Il aura|Il avra|Il aurait|Il avait|Le verbe avoir change de radical au futur : j'aurai, tu auras, il aura.
Comment conjugue-t-on « être » au futur avec « je » ?|Je serai|Je suis|Je serais|Je sera|Le futur du verbe être se forme sur le radical ser- : je serai.
Comment écrit-on l'impératif présent de « manger » à la 2e personne du singulier ?|Mange !|Manges !|Mangez !|Manger !|Pour les verbes en -er, on ne met pas de s à la 2e personne du singulier de l'impératif.
Comment écrit-on l'impératif présent de « avoir » à la 2e personne du singulier ?|Aie|Ai|As|Aies|On écrit « Aie du courage ! ».
À quel temps est le verbe dans « Il mangea » ?|Au passé simple|À l'imparfait|Au passé composé|Au futur|La terminaison -a à la 3e personne du singulier est celle du passé simple des verbes en -er.
Comment conjugue-t-on « chanter » au passé simple avec « ils » ?|Ils chantèrent|Ils chantaient|Ils chanteront|Ils chantent|Au passé simple, les verbes en -er font -èrent à la 3e personne du pluriel.
Comment conjugue-t-on « aimer » au conditionnel présent avec « je » ?|J'aimerais|J'aimais|J'aimerai|J'aime|Le conditionnel présent se forme avec le radical du futur et les terminaisons de l'imparfait.
Quelle différence y a-t-il entre « je mangerai » et « je mangerais » ?|Le premier est au futur et le second au conditionnel|Le premier est à l'imparfait et le second au futur|Le premier est au passé et le second au présent|Il n'y en a aucune|La terminaison -rai marque le futur, la terminaison -rais marque le conditionnel.
Quel est le participe passé du verbe « prendre » ?|Pris|Prendu|Prenu|Prit|On dit : j'ai pris un livre.
Quel est le participe passé du verbe « voir » ?|Vu|Voyu|Voué|Vois|On dit : j'ai vu un film.
Comment conjugue-t-on « être » au présent avec « nous » ?|Nous sommes|Nous êtes|Nous sont|Nous étions|Nous sommes est la forme du présent avec nous.
Comment conjugue-t-on « dire » au présent avec « vous » ?|Vous dites|Vous disez|Vous disent|Vous dits|Dire est irrégulier : vous dites.
Quel est l'infinitif du verbe dans « il peut » ?|Pouvoir|Pouvoire|Puvoir|Peuter|Je peux, tu peux, il peut : l'infinitif est pouvoir.
À quel temps est « j'avais mangé » ?|Au plus-que-parfait|Au passé composé|À l'imparfait|Au futur antérieur|Le plus-que-parfait se forme avec l'auxiliaire à l'imparfait et le participe passé.
Quel temps utilise-t-on pour parler d'une habitude passée, comme « Chaque été, nous allions à la mer » ?|L'imparfait|Le futur|L'impératif|Le présent|L'imparfait décrit une habitude ou une action qui dure dans le passé.
# Orthographe
Quelle phrase est bien écrite (a ou à) ?|Elle a un vélo et elle va à l'école.|Elle à un vélo et elle va a l'école.|Elle a un vélo et elle va a l'école.|Elle à un vélo et elle va à l'école.|A sans accent est le verbe avoir (on peut dire avait) ; à avec accent est une préposition.
Quelle phrase est bien écrite (et ou est) ?|Le ciel est bleu et le soleil brille.|Le ciel et bleu est le soleil brille.|Le ciel est bleu est le soleil brille.|Le ciel et bleu et le soleil brille.|Est se remplace par était ; et se remplace par et puis.
Quelle phrase est bien écrite (on ou ont) ?|Ils ont fini et on rentre.|Ils on fini et ont rentre.|Ils ont fini et ont rentre.|Ils on fini et on rentre.|Ont est le verbe avoir (ils avaient) ; on est un pronom (il, elle).
Quelle phrase est bien écrite (son ou sont) ?|Ils sont partis avec son chien.|Ils son partis avec sont chien.|Ils sont partis avec sont chien.|Ils son partis avec son chien.|Sont est le verbe être (ils étaient) ; son est un déterminant (le sien).
Quel mot complète « Léa cherche ... clés », si ce sont ses propres clés ?|Ses|Ces|C'est|S'est|Ses signifie « les siennes » ; ces sert à montrer.
Quel mot complète « Il ... endormi devant la télévision » ?|S'est|C'est|Ses|Ces|S'est est le verbe s'endormir au passé composé : il s'était endormi.
Quel mot complète « Il ... lève tôt » ?|Se|Ce|Sa|Ceux|Se lever est un verbe pronominal : il se lève.
Quel mot complète « Ce livre, Marie ... lu hier » ?|L'a|La|Là|Las|On peut dire « Marie l'avait lu » : l'a est formé de le et a.
Quel mot complète « ... habites-tu ? » ?|Où|Ou|Oû|Ous|Où avec un accent indique le lieu ; ou sans accent signifie ou bien.
Quel mot complète « ... amis sont arrivés » si ce sont les amis de celui qui parle ?|Mes|Mais|Met|Mets|Mes signifie « les miens » ; mais est une conjonction.
Quel mot complète « Les enfants rangent ... jouets » ?|Leurs|Leur|Leure|Leur's|Les jouets sont plusieurs : leurs prend un s.
Quel est le féminin de « un loup » ?|Une louve|Une loupe|Une loupine|Une lupe|Le féminin de loup est louve.
Quel est le féminin de « un roi » ?|Une reine|Une roie|Une roine|Une rois|Le féminin de roi est reine.
Quel est le pluriel de « un animal » ?|Des animaux|Des animals|Des animales|Des animal|Les noms en -al font leur pluriel en -aux.
Quel est le pluriel de « un nez » ?|Des nez|Des nezs|Des nezes|Des nezx|Les noms qui se terminent par s, x ou z ne changent pas au pluriel.
Quel est le pluriel de « un pneu » ?|Des pneus|Des pneux|Des pneu|Des pneuxs|Pneu est une exception : il prend un s au pluriel.
Comment écrit-on « Des fleurs (rouge) » ?|Des fleurs rouges|Des fleurs rouge|Des fleurs rougent|Des fleurs rougeux|L'adjectif s'accorde en genre et en nombre avec le nom.
Comment écrit-on « Une robe (vert) » ?|Une robe verte|Une robe vert|Une robe verts|Une robe vertes|Robe est féminin singulier : l'adjectif prend un e.
Comment écrit-on « La porte est (fermer) » ?|La porte est fermée|La porte est fermé|La porte est fermer|La porte est fermés|Le participe passé employé avec être s'accorde avec le sujet.
Pourquoi écrit-on « nous mangeons » avec un e ?|Pour garder le son [j] devant la lettre o|Pour marquer le pluriel|Pour marquer le féminin|Par erreur|Sans le e, le g se prononcerait comme dans « gorge » devant o ; le e garde le son doux.
Quel mot est bien orthographié (accent circonflexe) ?|Forêt|Foret|Forèt|Fôret|On écrit forêt avec un accent circonflexe sur le e.
Quel mot est bien orthographié (apostrophe) ?|Aujourd'hui|Aujourd'huit|Aujourdhui|Aujour d'hui|Aujourd'hui s'écrit avec une apostrophe et se termine par hui.
Comment retrouver la lettre muette finale du mot « petit » ?|En pensant au féminin « petite »|En comptant les syllabes|En regardant le verbe|On ne peut pas la retrouver|On entend le t dans petite : le masculin s'écrit donc avec un t.
Quel mot est bien orthographié (m ou n) ?|Emporter|Enporter|Emmporter|Anporter|Devant la lettre p, on écrit toujours m et non n.
# Vocabulaire
Quel mot est un synonyme de « joyeux » ?|Gai|Triste|Fâché|Fatigué|Deux mots sont synonymes quand leur sens est proche.
Quel est le contraire de « courageux » ?|Peureux|Brave|Hardi|Vaillant|Deux mots de sens contraire sont des antonymes.
Quel est le contraire de « construire » ?|Détruire|Bâtir|Édifier|Élever|Construire et détruire sont des antonymes.
Quel préfixe exprime le contraire dans le mot « défaire » ?|Dé-|Re-|Pré-|Sur-|Le préfixe dé- indique souvent le contraire : faire, défaire.
Quel préfixe signifie « de nouveau » dans le mot « relire » ?|Re-|Dé-|In-|Mal-|Relire, c'est lire de nouveau.
Quels mots appartiennent à la famille du mot « terre » ?|Terrain, terrasse, atterrir|Terminer, terrible, terminus|Tarte, tartine, tarder|Tortue, tordre, tourner|Les mots d'une même famille ont un radical commun : terr-.
Quel mot n'appartient pas à la famille du mot « lait » ?|Laid|Laitier|Laitage|Allaiter|Laid vient d'un autre mot ; il s'écrit comme lait mais ne se rattache pas à lui.
Que signifie le suffixe -able dans « mangeable » ?|Qui peut être mangé|Qui mange beaucoup|Qui n'a pas mangé|Qui aime manger|Le suffixe -able exprime la possibilité.
Qu'est-ce qu'un mot polysémique ?|Un mot qui a plusieurs sens|Un mot qui a le même sens qu'un autre|Un mot de sens contraire|Un mot inventé|Par exemple, le mot pièce peut désigner une salle ou une monnaie.
Que veut dire l'expression « avoir la tête dans les nuages » ?|Être rêveur ou distrait|Voyager en avion|Avoir mal à la tête|Être très grand|C'est une expression au sens figuré.
Que veut dire l'expression « poser un lapin » ?|Ne pas venir à un rendez-vous|Offrir un animal|Faire un tour de magie|Courir très vite|On pose un lapin à quelqu'un quand on ne vient pas à un rendez-vous.
Que veut dire l'expression « coûter les yeux de la tête » ?|Coûter très cher|Faire très mal|Rendre aveugle|Être gratuit|C'est une expression au sens figuré.
Que veut dire l'expression « avoir le cafard » ?|Être triste|Avoir peur des insectes|Être sale|Avoir faim|Avoir le cafard, c'est avoir des idées noires.
Que veut dire l'expression « tomber dans les pommes » ?|S'évanouir|Cueillir des fruits|Rater un gâteau|Tomber d'un arbre|C'est une expression au sens figuré.
Parmi arbre, album, avion et bateau, quel mot est classé en premier dans le dictionnaire ?|Album|Arbre|Avion|Bateau|Le classement suit l'ordre alphabétique lettre après lettre : al vient avant ar, puis av.
Quel mot regroupe « chêne », « sapin » et « bouleau » ?|Arbre|Fleur|Légume|Fruit|Un mot générique regroupe des mots de même catégorie.
À quel registre de langue appartient le mot « bagnole » ?|Familier|Soutenu|Courant|Scientifique|Bagnole est un mot familier pour voiture.
Que sont les mots « verre », « vert », « vers » et « ver » ?|Des homophones|Des synonymes|Des antonymes|Des mots de la même famille|Ils se prononcent de la même façon mais s'écrivent différemment.
Qu'est-ce qu'un antonyme ?|Un mot de sens contraire|Un mot de sens proche|Un mot de la même famille|Un mot étranger|Grand et petit sont des antonymes.
Qu'est-ce qu'un synonyme ?|Un mot de sens proche|Un mot de sens contraire|Un mot de la même famille|Un mot inventé|Rapide et vif sont des synonymes.
# Lecture et littérature
Qui a écrit « Le Petit Prince » ?|Antoine de Saint-Exupéry|Jules Verne|Victor Hugo|Charles Perrault|Le Petit Prince est un conte publié en 1943.
Qui a écrit les fables « Le Corbeau et le Renard » et « La Cigale et la Fourmi » ?|Jean de La Fontaine|Molière|Charles Perrault|Jules Verne|Jean de La Fontaine est un poète du XVIIe siècle.
Qui a écrit les contes « Cendrillon » et « Le Chat botté » ?|Charles Perrault|Jean de La Fontaine|Victor Hugo|Molière|Charles Perrault a publié ses contes en 1697.
Comment appelle-t-on un récit où le narrateur dit « je » ?|Un récit à la première personne|Un récit sans narrateur|Un poème|Une pièce de théâtre|Le narrateur fait partie de l'histoire.
Que sont les rimes dans un poème ?|Des sons identiques à la fin de deux vers|Des mots de même sens|Des majuscules|Des paragraphes|Par exemple, « soleil » et « sommeil » riment.
Comment se termine généralement une fable ?|Par une morale|Par une recette|Par une adresse|Par un code|La morale est la leçon que l'on retient de l'histoire.
Par quelle formule commence souvent un conte ?|Il était une fois|Mode d'emploi|En résumé|Attention danger|Cette formule situe l'histoire dans un temps imaginaire.
`);
})();
