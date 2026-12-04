# Protocole IDÉE-LAB

## Objet et limites

Le portefeuille transforme des besoins observables en propositions comparables, puis en essais évaluables. Il accueille les initiatives des habitants et associations, des entreprises et coopératives, des collectivités et institutions ainsi que des équipes de terrain. Le territoire est un attribut de chaque idée. Il peut s’agir d’un quartier, d’une commune, d’un archipel ou d’un autre territoire.

Une idée a un identifiant et peut être liée à plusieurs autres par un sujet, une dépendance, un précédent ou une variante. La généalogie des dossiers historiques reste exploitable pour la navigation. Elle ne fixe aucun nombre d’idées, aucune profondeur obligatoire et aucun quota par idée mère. L’unité de travail est le besoin, la décision ou l’essai, selon le stade.

## Déroulé d’une campagne

| Étape | Travail | Sortie attendue | Revue |
| --- | --- | --- | --- |
| Écouter | Observer un usage réel, rencontrer les personnes concernées, examiner ce qui existe déjà. Repérer qui bénéficie, qui reste exclu et qui peut contribuer. | Situation de départ, territoire, acteurs, douleur observable et incertitudes. | Le besoin a un usage concret et des personnes à consulter. |
| Explorer | Ouvrir au moins trois mécanismes réellement différents lorsque cela a du sens. Examiner l’amélioration de l’existant, la mutualisation, le relais humain ou un outil. Inclure le scénario de référence. | Courte liste d’options et critères de comparaison. | Fusionner les doublons et écarter les pistes fondées sur une affirmation réfutée. |
| Cadrer | Identifier le premier apprentissage utile, documenter l’ordre de grandeur des moyens et les effets sur les groupes concernés. Consigner coûts, dépendances, réversibilité et risques territoriaux. | Une fiche et quatre lectures dérivées du même dossier. | Décider de poursuivre, regrouper, mettre en attente ou abandonner. |
| Expérimenter | Nommer le porteur, mesurer la situation de départ, convenir de la fenêtre d’essai et des seuils avant de lancer. Choisir le plus petit essai sûr, légal et interprétable. | Plan d’essai, seuil de poursuite, règle d’arrêt et relevés. | Arrêter si la sécurité, l’autorisation, la protection des personnes ou l’interprétation ne peuvent être garanties. |
| Décider | Comparer le résultat à la référence avec ses limites. Consulter les participants. | Décision datée de poursuivre, d’adapter ou d’arrêter, conditions et prochaines mesures. | Publier l’apprentissage, y compris un résultat défavorable ou incertain, dans les limites du consentement. |

### Diversifier la production

Croiser une situation locale avec un public, une échelle, un secteur et des mécanismes différents. Faire varier le coût d’entrée et le portage. Une même campagne peut couvrir le soin, la vie associative, l’économie, la culture, le logement, l’environnement, l’action publique ou l’éducation. Comparer le portefeuille par type de porteur, territoire, domaine, effort et bénéfice attendu. Chercher volontairement les publics et domaines peu représentés avant une seconde vague.

Exemple. Pour l’accès aux outils de bricolage, comparer la réparation des objets existants, un prêt mutualisé, un service mobile et un système de location commerciale. Le premier essai peut être un registre papier dans un lieu associatif. Le choix final dépendra de l’usage observé, de l’entretien et de l’accès aux personnes sans smartphone.

### Trier sans scores artificiels

Consigner séparément l’utilité, la faisabilité locale, l’accès équitable, les effets indésirables, le coût et la solidité des preuves. Utiliser pour chaque critère les états documenté, plausible ou incertain, avec une justification et une prochaine vérification. Un total ne doit jamais masquer un risque grave. Après une revue contradictoire, enregistrer les décisions et les options écartées avec leur motif.

### Vérifier les sources

Pour chaque affirmation déterminante, identifier la source, sa date, le territoire, l’extrait ou l’observation qui soutient réellement l’affirmation et les limites de transposition. Distinguer constat, hypothèse, estimation et décision. Chercher une source contradictoire ou un cas où l’option a échoué. Sur un sujet réglementé, vérifier les textes et autorités compétentes avant un essai. Organiser la relecture par une personne distincte du rédacteur pour un passage au terrain. Une page consultable ou une quantité de liens ne suffit pas à établir une affirmation.

Sur une fiche migrée, les liens documentaires signalent d’où reprendre la recherche. Repasser sur les sources critiques avant un engagement. Les chiffres, autorisations, demandes, projections financières ou affiliations historiques n’ont pas été repris comme faits validés.

## Livrables selon le lecteur

| Lecture | Décision à faciliter | Livrable |
| --- | --- | --- |
| Habitants et associations | Comprendre l’intérêt et voir comment participer. | Fiche citoyenne avec exemple d’usage, acteurs, premier pas et effets à observer. |
| Collectivités et institutions | Donner suite, organiser une concertation ou autoriser une étude. | Note de décision avec option de référence, porteur à désigner, seuils d’arbitrage, risques et mesure. |
| Entreprises et financeurs | Consacrer du temps, un budget d’étude ou un financement conditionnel. | Note économique avec payeur, mécanisme de coût ou de revenu, hypothèses et données à chiffrer. |
| Équipes techniques | Concevoir le plus petit essai exploitable et prévoir l’entretien. | Fiche d’essai avec périmètre, responsable, mesure, arrêt et fonctionnement dégradé lorsqu’ils sont connus. |

Une fiche téléchargeable reflète le profil actif. Une note d’exploration peut porter des questions ouvertes. Un dossier prêt à engager doit préciser les termes, coûts et résultats qui conditionnent la décision.

## Exploitation du catalogue

1. Dans l’Atelier, saisir besoin, territoire, acteurs, thème et indicateur facultatifs. Exporter le canevas et confronter les pistes à la situation de départ. Les suggestions sont des variantes de méthode calculées dans le navigateur.
2. Dans le dépôt local, ajouter une ligne dans **content/portefeuille.txt**. Suivre l’ordre identifiant, thème, forme, territoire, titre, résumé, essai, indicateur, risque, porteurs, modèle économique, stade facultatif.
3. Pour ajouter une section propre à un profil, utiliser **content/lectures.json**. Pour citer une nouvelle source, utiliser **content/provenance.json** avec la date réelle de capture. Utiliser un champ previousStage nul pour une source ajoutée à une nouvelle fiche et origin à new. Le champ links accepte une liste d’identifiants de fiches liées. Les champs publics ne contiennent ni contact privé ni donnée personnelle.
4. Pour proposer un stade de terrain, compléter **content/revues.json** et indiquer **field** ou **measured** dans la fiche. Renseigner owner, reviewer, start, reviewedOn, baseline, threshold, stopRule et evidence. Chaque preuve contient title, url HTTPS et date. Pour measured, ajouter measurementDate, outcome, limitations et decision.
5. Générer et contrôler le catalogue avec **node scripts/publier.mjs** puis **node scripts/publier.mjs --check**. Une revue éditoriale contrôle les affirmations, la formulation des risques et les données qui seront affichées.
6. Relire les quatre versions à l’écran, puis ouvrir l’export qui correspond à la décision attendue.

## Références méthodologiques et interface

- [Design Council — Framework for Innovation](https://www.designcouncil.org.uk/resources/framework-for-innovation/). Étendre les options, puis converger en testant à petite échelle.
- [OCDE et Eurostat — Manuel d’Oslo](https://www.oecd.org/en/publications/oslo-manual-2018_9789264304604-en.html). Distinguer proposition, mise en usage et mesure.
- [Google — Material 3 Expressive, mouvement](https://m3.material.io/styles/motion). Transitions de forme et de surface qui rendent les changements d’état perceptibles.
- [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/). Repères pour le contraste, le focus et les cibles interactives.
