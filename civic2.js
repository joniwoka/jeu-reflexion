/* v1.50.4 : test civique CACHE, partie 2 : 100 questions supplementaires (200 au total avec civic.js) d'apres le livret du citoyen, meme repartition (27 / 15 / 27 / 20 / 11 par tranche de 100), et regle de serie propre au test civique : la partie s'arrete apres 40 questions posees, bien ou mal repondues (au lieu de 15 bonnes reponses). Charge a la demande apres civic.js. Format d'une ligne : question|bonne reponse|mauvaise 1|mauvaise 2|mauvaise 3|explication. */
(function(){
if(typeof QB==='undefined'||!QB.civic||QB.civic.length!==100)return;
QLOAD('civic',`
# Principes et valeurs de la République (27)
Que signifie « République indivisible » ?|La France forme un seul État, avec les mêmes lois pour tous sur son territoire|Chaque région fait ses propres lois|Les départements peuvent se séparer de la France|Le pouvoir est partagé avec un roi|Indivisible signifie que la France n'est pas divisée en États séparés.
Que signifie « République sociale » ?|L'État assure la solidarité, par exemple avec la Sécurité sociale et l'école|L'État interdit les entreprises privées|Tous les citoyens ont le même salaire|L'État ne s'occupe pas de la santé|La République sociale protège les citoyens : santé, éducation, solidarité.
Que signifie « République démocratique » ?|Le pouvoir appartient au peuple, qui choisit ses représentants par des élections|Le Président décide seul|Le pouvoir se transmet par héritage|Les juges choisissent les lois|La démocratie repose sur des élections libres.
Qu'est-ce que la Déclaration des droits de l'homme et du citoyen de 1789 ?|Un texte qui proclame les libertés et l'égalité des droits de tous|Un traité de paix|Le code de la route|La première loi sur les impôts|Ce texte fait partie de la Constitution actuelle.
Que signifie l'égalité devant la loi ?|La loi est la même pour tous, qu'elle protège ou qu'elle punisse|Les plus riches sont jugés autrement|Les fonctionnaires sont au-dessus de la loi|La loi dépend de la religion de chacun|Tous les citoyens sont égaux devant la loi.
Qu'est-ce que la neutralité des agents publics ?|Ils traitent tous les usagers de la même façon et n'affichent pas leurs convictions|Ils n'ont pas le droit d'avoir une religion|Ils doivent partager les opinions du Gouvernement|Ils choisissent les usagers qu'ils servent|La neutralité garantit l'égalité de traitement des usagers.
Quelle liberté la loi du 29 juillet 1881 garantit-elle ?|La liberté de la presse|Le droit de grève|Le droit de vote des femmes|L'école obligatoire|La loi de 1881 garantit la liberté de la presse, dans les limites de la loi.
Peut-on être puni pour ses opinions politiques ?|Non, chacun est libre d'avoir ses opinions, dans le respect de la loi|Oui, si elles s'opposent au Gouvernement|Oui, si elles sont minoritaires|Oui, dès qu'on les exprime en public|La liberté d'opinion est protégée par la Déclaration de 1789.
Que veut dire la fraternité entre citoyens ?|Se respecter et s'entraider, quelles que soient les origines|Avoir la même famille|Partager tous ses biens|Voter pour les mêmes personnes|La fraternité est la troisième valeur de la devise.
Quel est le rôle de l'école de la République ?|Transmettre des connaissances et les valeurs de la République à tous les enfants|Enseigner une religion officielle|Former seulement des fonctionnaires|Choisir le métier des élèves|L'école publique est gratuite, laïque et obligatoire.
Dans l'école publique, que peuvent faire les élèves à propos de leur religion ?|Croire librement, sans porter de signe religieux ostensible|Porter n'importe quel signe religieux|Refuser de suivre certains cours|Imposer leur religion aux autres élèves|La liberté de conscience est protégée, dans le respect de la loi de 2004.
Une personne est insultée à cause de sa religion. Que peut-elle faire ?|Porter plainte : l'injure à caractère religieux est punie par la loi|Rien, c'est de la liberté d'expression|Répondre par la violence|Demander au maire de juger|Les injures liées à la religion sont punies par la loi.
Un restaurant refuse l'entrée à un client à cause de la couleur de sa peau. Que dit la loi ?|C'est une discrimination punie par la loi|C'est le droit du commerçant|C'est autorisé s'il affiche un panneau|C'est une simple impolitesse|Refuser un service à cause de l'origine est une discrimination.
Une femme enceinte est refusée à l'embauche à cause de sa grossesse. Que dit la loi ?|C'est une discrimination interdite|C'est autorisé pendant la grossesse|C'est autorisé dans les petites entreprises|C'est autorisé avec l'accord du mari|La grossesse ne peut pas être un motif de refus d'embauche.
Un maire peut-il refuser de célébrer un mariage à cause de la religion des futurs époux ?|Non, il doit appliquer la loi de la même façon pour tous|Oui, si sa religion le lui interdit|Oui, s'il prévient le préfet|Oui, si la cérémonie a lieu un dimanche|Le maire agit au nom de l'État, qui est neutre.
Une femme adulte décide de ne plus pratiquer la religion de sa famille. Que dit la laïcité ?|Elle est libre de ne pas avoir de religion, personne ne peut l'y obliger|Sa famille peut le lui interdire|Elle doit demander l'accord du maire|Elle doit prévenir la préfecture|La liberté de conscience inclut le droit de ne pas croire.
Que permet la loi du 17 mai 2013 ?|Le mariage entre deux personnes de même sexe|La création de la Sécurité sociale|L'abolition de la peine de mort|Le droit de vote des femmes|La loi du 17 mai 2013 ouvre le mariage aux couples de même sexe.
Comment l'école publique accueille-t-elle les filles et les garçons ?|Dans les mêmes classes et avec les mêmes droits|Dans des écoles séparées|Les garçons passent d'abord|Les filles n'y passent pas d'examens|L'école publique est mixte et applique l'égalité entre filles et garçons.
Qui a le droit d'utiliser les services publics ?|Tous les usagers, sans discrimination|Seulement les Français|Seulement les électeurs|Seulement les personnes nées en France|Les services publics sont ouverts à tous de manière égale.
Quel article de la Constitution cite la langue, le drapeau, l'hymne et la devise ?|L'article 2|L'article 1er|L'article 34|L'article 89|L'article 2 de la Constitution cite la langue, l'émblème national, l'hymne et la devise.
Qui est protégé par la liberté de conscience ?|Les croyants, les athées et les agnostiques|Seulement les croyants|Seulement les chrétiens|Seulement les membres d'une association|La liberté de conscience protège toutes les convictions.
Un salarié peut-il être licencié à cause de sa religion ?|Non, c'est une discrimination interdite|Oui, si l'employeur le décide|Oui, si la religion est minoritaire|Oui, après un mois de travail|Les discriminations au travail sont punies par la loi.
Votre voisin vous dit que vous n'êtes pas un vrai Français à cause de votre origine. Que dit la loi ?|Les propos racistes et les injures racistes sont punis|C'est de la liberté d'expression sans limite|C'est interdit seulement au travail|C'est interdit seulement par écrit|Le racisme n'est pas une opinion : c'est un délit.
Un chef d'entreprise refuse une promotion à un salarié à cause de son âge. Que dit la loi ?|C'est une discrimination liée à l'âge, interdite par la loi|C'est autorisé après 50 ans|C'est autorisé s'il n'y a pas de syndicat|C'est le libre choix de l'employeur, sans limite|La loi interdit les discriminations liées à l'âge.
Que faire face à des propos haineux vus sur Internet ?|Les signaler à la plateforme ou aux autorités|Les partager|Ne rien faire, c'est légal|Répondre par des insultes|Les appels à la haine sont interdits, y compris en ligne.
Dans un service public, peut-on refuser d'être servi par une femme ?|Non, les usagers doivent respecter l'égalité entre les femmes et les hommes|Oui, par respect de sa religion|Oui, si on prévient à l'avance|Oui, si on paie|L'égalité entre les femmes et les hommes s'applique dans les services publics.
La France reconnaît-elle une religion d'État ?|Non, la République est laïque et ne reconnaît aucun culte|Oui, la religion catholique|Oui, celle de la majorité|Oui, celle choisie par le Président|La loi de 1905 sépare les Églises et l'État.
# Système institutionnel et politique (15)
Qui nomme le Premier ministre ?|Le Président de la République|Les députés|Les sénateurs|Le Conseil constitutionnel|Le Président nomme le Premier ministre, qui dirige le Gouvernement.
Que fait le Gouvernement ?|Il conduit la politique de la nation et fait appliquer les lois|Il juge les procès|Il vote seul la loi|Il élit le Président|Le Gouvernement est dirigé par le Premier ministre.
Où siège l'Assemblée nationale ?|Au Palais Bourbon, à Paris|Au château de Versailles|À Strasbourg|À l'Élysée|Les députés siègent au Palais Bourbon.
Où siège le Sénat ?|Au palais du Luxembourg, à Paris|Au Palais Bourbon|À l'Élysée|À Matignon|Les sénateurs siègent au palais du Luxembourg.
Où travaille le Président de la République ?|Au palais de l'Élysée|À l'hôtel de Matignon|Au Palais Bourbon|Au Conseil d'État|Le palais de l'Élysée est la résidence officielle du Président.
Où travaille le Premier ministre ?|À l'hôtel de Matignon|À l'Élysée|Au Sénat|Au château de Versailles|L'hôtel de Matignon est la résidence du Premier ministre.
Quel pouvoir le Président a-t-il à l'égard de l'Assemblée nationale ?|Il peut la dissoudre|Il peut la supprimer définitivement|Il vote ses lois|Il nomme les députés|La dissolution organise de nouvelles élections législatives.
Comment s'appellent les élections des députés ?|Les élections législatives|Les élections municipales|Les élections européennes|L'élection présidentielle|Les électeurs choisissent leurs députés aux élections législatives.
Pour combien de temps les conseillers municipaux sont-ils élus ?|Six ans|Cinq ans|Quatre ans|Dix ans|Le maire est élu par le conseil municipal.
Qui représente l'État dans le département ?|Le préfet|Le maire|Le président de région|Le député|Le préfet fait appliquer les décisions du Gouvernement.
Qu'est-ce qu'un référendum ?|Un vote où les citoyens répondent par oui ou non à une question|Une élection de députés|Une manifestation|Un recensement|Le référendum permet aux citoyens de décider directement.
Que fait le Conseil d'État ?|Il conseille le Gouvernement et juge les litiges avec l'administration|Il vote les lois|Il juge les crimes|Il dirige les armées|Le Conseil d'État est la plus haute juridiction administrative.
Où siège le Parlement européen ?|À Strasbourg|À Paris|À Rome|À Berlin|Le Parlement européen siège à Strasbourg. Ses députés sont élus tous les cinq ans.
Quel est l'hymne de l'Union européenne ?|L'Ode à la joie|La Marseillaise|Le Boléro|Le Chant des partisans|L'hymne européen est tiré de la neuvième symphonie de Beethoven.
Depuis quand l'euro est-il utilisé en France ?|Depuis 2002|Depuis 1992|Depuis 1957|Depuis 2012|Les pièces et les billets en euros sont en circulation depuis 2002.
# Droits et devoirs (27)
Quel droit protège une personne qui fuit des persécutions à cause de son combat pour la liberté ?|Le droit d'asile|Le droit de grève|Le droit de propriété|Le droit de pétition|Le droit d'asile figure dans le préambule de la Constitution de 1946.
Que protège le droit de propriété ?|Le droit de posséder des biens, dans le respect de la loi|Le droit de prendre les biens d'autrui|Le droit de ne pas payer d'impôts|Le droit de construire n'importe où|La propriété est un droit proclamé en 1789.
Qu'est-ce que la liberté d'aller et venir ?|Le droit de circuler librement, dans les limites de la loi|Le droit de voyager sans papiers|Le droit d'entrer chez les autres|Le droit de conduire sans permis|La liberté d'aller et venir s'exerce dans le respect de la loi.
Que garantit la liberté syndicale ?|Le droit de se regrouper en syndicat pour défendre ses intérêts de travailleur|Le droit de ne jamais travailler|Le droit de refuser tous les impôts|Le droit de choisir seul son salaire|Le préambule de 1946 reconnaît la liberté syndicale.
Peut-on être puni pour un acte qui n'était pas interdit au moment où il a été commis ?|Non, on ne peut être puni que selon une loi déjà en vigueur|Oui, si le juge le décide|Oui, si l'acte est choquant|Oui, si la loi change ensuite|La loi pénale n'est pas rétroactive.
Quel droit a une personne accusée devant un tribunal ?|Être jugée équitablement et se défendre avec un avocat|Être jugée sans être entendue|Être jugée en secret|Être jugée par ses voisins|Le droit à un procès équitable est garanti.
Que signifie l'indépendance de la justice ?|Les juges décident sans recevoir d'ordres du pouvoir politique|Les juges obéissent au Président|Les juges sont élus tous les ans|Les juges sont des députés|La justice est rendue au nom du peuple français.
Que doit faire un témoin convoqué par la justice ?|Se présenter et dire la vérité|Ignorer la convocation|Mentir si l'accusé est un proche|Envoyer un voisin à sa place|Un témoin est tenu de dire la vérité.
Peut-on se faire justice soi-même ?|Non, c'est à la justice de trancher les conflits|Oui, si on a raison|Oui, si on est plusieurs|Oui, si la police est lente|Il faut s'adresser à la police, à la gendarmerie ou à la justice.
Que faire si on est victime d'un vol ?|Porter plainte au commissariat ou à la gendarmerie|Voler en retour|Attendre un an|Prévenir seulement le maire|Une plainte permet à la justice d'enquêter.
Qu'est-ce qu'une plainte ?|Le fait de signaler à la police ou au procureur une infraction dont on est victime|Une amende|Un impôt|Un contrat|La plainte peut être déposée à la police, à la gendarmerie ou au procureur.
Qui engage les poursuites au nom de la société ?|Le procureur de la République|Le maire|Le préfet|Le député|Le procureur représente la société devant le tribunal.
Qui juge les mineurs auteurs d'infractions ?|Des juridictions spécialisées pour les mineurs|La cour d'assises des adultes seulement|Le maire|Les parents|Les mineurs sont jugés par des juges des enfants et des tribunaux spécialisés.
Que prévoit la loi pour les violences conjugales ?|Elles sont punies par la loi et la victime peut porter plainte|Elles relèvent de la vie privée|Elles sont autorisées entre époux|Elles ne sont punies que sur témoignage de la famille|Le 3919 est le numéro d'écoute pour les victimes.
Est-il permis de frapper un enfant pour l'éduquer ?|Non, les violences éducatives sont interdites par la loi|Oui, dans la limite du raisonnable|Oui, si les parents l'ont décidé|Oui, avant 10 ans|Les parents doivent éduquer sans violence.
Le mariage forcé est-il autorisé ?|Non, le mariage exige le consentement libre des deux époux|Oui, si les familles sont d'accord|Oui, devant un notaire|Oui, avant 18 ans|Le mariage repose sur le consentement des deux personnes.
À partir de quel âge peut-on se marier ?|18 ans|16 ans|15 ans|21 ans|L'âge minimum du mariage est de 18 ans.
Que dit la loi sur la polygamie ?|Elle est interdite en France|Elle est autorisée avec deux épouses|Elle est autorisée pour certaines religions|Elle est autorisée avec l'accord du maire|Le mariage civil ne peut unir que deux personnes.
Peut-on filmer et diffuser quelqu'un sans son accord ?|Non, le droit à l'image protège chacun|Oui, dans la rue|Oui, si c'est drôle|Oui, sur Internet|Le droit à l'image fait partie du respect de la vie privée.
Qui veille à la protection des données personnelles ?|La CNIL|Le Sénat|La mairie|Le préfet|La CNIL protège les données personnelles et la vie privée.
Qui doit payer des impôts ?|Toutes les personnes résidentes, selon leurs revenus|Seulement les Français|Seulement les plus riches|Seulement les entreprises|Chacun contribue aux dépenses publiques selon ses moyens.
À quoi servent les impôts ?|À financer les services publics comme les écoles, les hôpitaux et les routes|À payer uniquement le Président|À financer une religion|À rien de précis|Les impôts financent les services publics.
Comment s'appelle l'impôt payé sur ses revenus ?|L'impôt sur le revenu|La TVA|La taxe foncière|La cotisation syndicale|Il se déclare chaque année.
Que doit faire un conducteur impliqué dans un accident ?|S'arrêter et porter secours|Partir vite|Cacher la voiture|Prévenir seulement un ami|Quitter les lieux est le délit de fuite.
Quelles sont les obligations des parents envers leurs enfants ?|Les nourrir, les protéger, les éduquer et les scolariser|Aucune|Seulement jusqu'à 3 ans|Seulement en cas de divorce|Les parents exercent l'autorité parentale dans l'intérêt de l'enfant.
Peut-on créer une association sans autorisation ?|Oui, il suffit de la déclarer|Non, il faut l'accord du préfet|Non, seules les entreprises le peuvent|Oui, sans jamais la déclarer|La loi de 1901 reconnaît la liberté d'association.
Que signifie « nul n'est censé ignorer la loi » ?|Chacun doit respecter la loi, même s'il ne la connaît pas|Tout le monde connaît toutes les lois|Les juges ignorent la loi|Les lois ne s'appliquent qu'aux Français|Ne pas connaître la loi n'excuse pas de l'enfreindre.
# Histoire, géographie et culture (20)
Qui est Jeanne d'Arc ?|Une héroïne de la guerre de Cent Ans, brûlée à Rouen en 1431|Une reine de France au XVIIe siècle|Une résistante de 1940|Une scientifique du XIXe siècle|Jeanne d'Arc aide le roi Charles VII pendant la guerre de Cent Ans.
Qui est couronné empereur en l'an 800 ?|Charlemagne|Clovis|Louis XIV|Napoléon Ier|Charlemagne est couronné empereur à Rome en l'an 800.
Quand la Première République est-elle proclamée ?|En 1792|En 1815|En 1871|En 1958|La Première République est proclamée en 1792, pendant la Révolution.
Quel roi est guillotiné en 1793 ?|Louis XVI|Louis XIV|Henri IV|Charles X|Louis XVI est condamné à mort pendant la Révolution.
Qui est élu Président en 1848 puis devient empereur en 1852 ?|Napoléon III|Napoléon Ier|Charles X|Louis-Philippe|Napoléon III est le neveu de Napoléon Ier.
Qui dirige le régime de Vichy à partir de 1940 ?|Le maréchal Pétain|Charles de Gaulle|Jean Moulin|Georges Clemenceau|Le régime de Vichy collabore avec l'Allemagne nazie.
Qui unifie la Résistance intérieure et meurt en 1943 ?|Jean Moulin|Charles de Gaulle|Georges Clemenceau|Philippe Pétain|Jean Moulin est arrêté puis meurt en 1943.
Quand Paris est-elle libérée ?|En août 1944|En juin 1940|En novembre 1918|En octobre 1958|Paris est libérée en août 1944.
Quand les femmes votent-elles pour la première fois en France ?|En 1945|En 1848|En 1789|En 1974|Les femmes obtiennent le droit de vote en 1944 et votent pour la première fois en 1945.
En quelle année l'Algérie devient-elle indépendante ?|1962|1945|1954|1975|L'Algérie devient indépendante en 1962.
Quelle bataille de 1916 est l'une des plus longues et des plus meurtrières de la Première Guerre mondiale ?|Verdun|Valmy|Waterloo|Austerlitz|La bataille de Verdun dure près de dix mois.
Quel traité signé en 1957 crée la Communauté économique européenne ?|Le traité de Rome|Le traité de Versailles|Le traité de Maastricht|Le traité de Paris|Six pays fondateurs, dont la France, signent le traité de Rome.
Combien de régions compte la France métropolitaine ?|13|18|5|22|La France compte 18 régions, dont 5 en outre-mer.
Quel fleuve traverse Paris ?|La Seine|La Loire|Le Rhône|La Garonne|La Seine traverse Paris et se jette dans la Manche.
Quelle chaîne de montagnes sépare la France et l'Espagne ?|Les Pyrénées|Les Alpes|Le Jura|Les Vosges|Les Pyrénées forment la frontière sud-ouest.
Quelle est la plus grande île de la France métropolitaine ?|La Corse|Oléron|Belle-Île|Noirmoutier|La Corse est une île de la mer Méditerranée.
Qui a écrit Les Misérables ?|Victor Hugo|Molière|Émile Zola|Jean de La Fontaine|Victor Hugo est un grand écrivain du XIXe siècle.
Quelle scientifique a reçu deux prix Nobel ?|Marie Curie|Simone Veil|Jeanne d'Arc|Colette|Marie Curie a reçu un prix Nobel de physique et un de chimie.
Qui a mis au point le vaccin contre la rage ?|Louis Pasteur|Victor Hugo|Gustave Eiffel|Charles de Gaulle|Louis Pasteur est un chimiste et biologiste français.
Quel jour célèbre-t-on la fête de la musique ?|Le 21 juin|Le 14 juillet|Le 1er mai|Le 11 novembre|La fête de la musique existe depuis 1982.
# Vivre dans la société française (11)
Qu'est-ce que la TVA ?|Une taxe incluse dans le prix de nombreux produits et services|Un impôt sur le revenu|Une assurance|Un salaire|La TVA est payée par les consommateurs.
Que garantit le SMIC ?|Un salaire horaire minimum légal|Un emploi garanti|Un logement gratuit|Une retraite|Aucun salarié ne peut être payé en dessous du SMIC.
Quel organisme aide à chercher un emploi ?|France Travail|La CNIL|Le Sénat|La préfecture de police|France Travail accompagne les demandeurs d'emploi.
Quel organisme verse les allocations familiales ?|La CAF|La CNIL|France Travail|La Poste|La CAF est la caisse d'allocations familiales.
À quoi sert la carte Vitale ?|À prouver ses droits à l'Assurance Maladie|À voter|À conduire|À payer ses impôts|La carte Vitale facilite le remboursement des soins.
Quel numéro européen peut-on appeler en cas d'urgence ?|Le 112|Le 3919|Le 119|Le 114|Le 112 fonctionne dans toute l'Union européenne.
Quel numéro appeler pour la police ?|Le 17|Le 18|Le 15|Le 115|Le 17 est le numéro de la police et de la gendarmerie.
Quel numéro appeler pour les pompiers ?|Le 18|Le 17|Le 119|Le 115|Le 18 est le numéro des pompiers.
Quel numéro appeler pour un enfant en danger ?|Le 119|Le 115|Le 3919|Le 114|Le 119 est le numéro de l'enfance en danger.
Que doit faire un locataire chaque mois ?|Payer son loyer et ses charges|Rien|Payer le notaire|Payer la mairie|Le loyer et les charges sont fixés par le bail.
Qu'est-ce qu'un contrat de travail ?|Un document qui fixe les conditions de travail entre un salarié et son employeur|Un acte de naissance|Un permis de conduire|Un bail|Le contrat de travail précise le poste, le salaire et la durée.
`);
/* serie de 40 questions posees : seulement pour le theme civique (curBank) ; les autres themes gardent la regle des 15 bonnes reponses. Pendant next() et spawn(), run.ok est masque pour neutraliser la regle des 15 bonnes reponses de ux.js (fin de partie et vie du monstre), puis restitue. */
if(typeof next!=='function'||typeof spawn!=='function'||typeof end!=='function')return;
var LEN=40,onx=next,osp=spawn;
function civ(){return typeof curBank!=='undefined'&&curBank==='civic'&&typeof run!=='undefined'&&run&&!run.over}
next=function(){if(!civ())return onx.apply(this,arguments);var r=run;if((r.asked||0)>=LEN&&r.hp>0)return end();var ok=r.ok;r.ok=Math.min(ok||0,14);try{return onx.apply(this,arguments)}finally{r.ok=ok}};
spawn=function(){if(!civ())return osp.apply(this,arguments);var r=run,ok=r.ok;r.ok=0;try{return osp.apply(this,arguments)}finally{r.ok=ok}};
})();
