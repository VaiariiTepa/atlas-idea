import { options } from './atelier-options.mjs';

export const themes = {
  water: { label: 'Eau', symbol: 'drop' },
  food: { label: 'Alimentation', symbol: 'leaf' },
  energy: { label: 'Énergie', symbol: 'sun' },
  mobility: { label: 'Mobilité', symbol: 'route' },
  nature: { label: 'Environnement', symbol: 'sprout' },
  culture: { label: 'Culture & formation', symbol: 'book' },
  health: { label: 'Santé & solidarité', symbol: 'heart' },
  habitat: { label: 'Habitat & résilience', symbol: 'home' },
  digital: { label: 'Services numériques', symbol: 'signal' }
};

export const forms = {
  service: 'Service', filiere: 'Filière', equipement: 'Équipement', infrastructure: 'Infrastructure', commun: 'Commun local'
};

export const territories = { polynesie: 'Polynésie française', tahiti: 'Tahiti', atolls: 'Atolls' };

export const stages = {
  explore: 'Piste à explorer', review: 'À réexaminer', framed: 'Concept cadré', field: 'Pilote en cours', measured: 'Résultats mesurés'
};

export const profiles = {
  public: { label: 'Habitants & associations', action: 'Comprendre', detail: 'Usages et premier pas', icon: 'people', file: 'Fiche citoyenne' },
  institution: { label: 'Collectivités & institutions', action: 'Décider', detail: 'Acteurs, arbitrages et impact', icon: 'building', file: 'Note de décision' },
  finance: { label: 'Entreprises & financeurs', action: 'Financer', detail: 'Modèle et conditions d’engagement', icon: 'chart', file: 'Note économique' },
  technique: { label: 'Équipes techniques', action: 'Expérimenter', detail: 'Essai, mesure et risques', icon: 'tools', file: 'Fiche d’essai' }
};

export function normaliser(value) {
  return value.normalize('NFD').replace(/\p{Mark}/gu, '').toLocaleLowerCase('fr');
}

export function sections(idea, profile) {
  const shared = [ ['Essai proposé', idea.experiment], ['Mesure de l’essai', idea.indicator], ['Point de vigilance', idea.risk] ];
  const sectionsByProfile = {
    public: [
      ['Concrètement', idea.summary], ['Qui pourrait agir ?', idea.actors],
      ['Un premier pas', idea.experiment], ['Ce qu’on chercherait à mesurer', idea.indicator]
    ],
    institution: [
      ['Décision à instruire', 'Autoriser un cadrage ou un essai limité, avec un responsable désigné et une règle d’arrêt avant engagement.'],
      ['Acteurs à réunir', idea.actors], ...shared
    ],
    finance: [
      ['Modèle à tester', idea.economics], ['Acteurs économiques et relais', idea.actors],
      ['Vérification avant engagement', idea.experiment], ['Mesure utile à la décision', idea.indicator], ['Risque à chiffrer', idea.risk]
    ],
    technique: [
      ['Périmètre fonctionnel', idea.summary], ...shared,
      ['Équipe et exploitation', idea.actors]
    ]
  };
  const extra = idea.reading?.[profile];
  return extra ? [extra, ...sectionsByProfile[profile]] : sectionsByProfile[profile];
}

export function atelier({ besoin, territoire, acteurs, indicateur = '', theme = '' }) {
  const need = besoin.trim();
  const place = territoire.trim();
  const people = acteurs.trim();
  const desiredMeasure = indicateur.trim();
  if (!need || !place || !people) throw new Error('Le besoin, le territoire et les acteurs sont nécessaires.');
  const tailored = Object.hasOwn(options, theme) ? options[theme] : null;
  return [
    { title: 'Améliorer l’existant', channel: 'Organisation', hypothesis: 'Un changement dans le parcours déjà utilisé pourrait réduire la difficulté sans créer de nouveau service.', experiment: 'Observer le parcours avec les personnes concernées, isoler une étape qui échoue, puis tester une seule modification.', indicator: desiredMeasure || 'Temps, effort ou abandon à l’étape modifiée' },
    { title: 'Mutualiser une ressource', channel: 'Commun local', hypothesis: 'Les acteurs concernés pourraient partager un moyen peu utilisé séparément : matériel, lieu, stock ou temps d’accompagnement.', experiment: 'Recenser les ressources disponibles, convenir d’une règle d’accès puis tester un partage à petite échelle.', indicator: desiredMeasure || 'Taux d’usage, accès équitable et charge de coordination' },
    { title: 'Rapprocher un service', channel: 'Service de proximité', hypothesis: 'Un relais humain, mobile ou hors ligne pourrait lever un obstacle d’accès.', experiment: 'Comparer un scénario avec relais et le parcours actuel auprès de personnes aux contraintes différentes.', indicator: desiredMeasure || 'Part des personnes arrivant au bout du parcours' },
    { title: 'Adapter un outil', channel: 'Équipement ou numérique', hypothesis: 'Un outil réparable localement pourrait rendre le service plus régulier.', experiment: 'Fabriquer une maquette ou simuler l’outil, y compris lors d’une panne, avant toute dépense importante.', indicator: desiredMeasure || 'Disponibilité, réparabilité et coût de possession' }
  ].map((route, index) => {
    const [title, experiment] = tailored?.[index] ?? [route.title, route.experiment];
    return { ...route, title, experiment, theme: themes[theme]?.label ?? null, need, place, people };
  });
}
