import type { Stat, Programme, ParrainageOption, TimelineEvent, TeamMember, ImpactAmount } from "../types";

export const HERO_STATS: Stat[] = [
  { value: "100", suffix: "%", label: "Taux de scolarisation", color: "pink" },
  { value: "35", label: "Bénévoles actifs", color: "blue" },
  { value: "8", label: "Projets en cours", color: "pink" },
];

export const PROGRAMMES: Programme[] = [
  {
    tag: "Hébergement",
    title: "Foyers d'accueil",
    description: "Des foyers sécurisés et chaleureux où les enfants peuvent grandir dans un environnement familial aimant.",
    chips: ["3 foyers actifs", "40 enfants hébergés"],
    imageUrl: "/assets/foyer.png",
  },
  {
    tag: "Éducation",
    title: "Soutien scolaire",
    description: "Matériel scolaire, tutorat et suivi pédagogique pour assurer la réussite de chaque enfant.",
    chips: ["120 enfants scolarisés", "15 tuteurs"],
    imageUrl: "/assets/scolaire.png",
  },
  {
    tag: "Spiritualité",
    title: "Accompagnement spirituel",
    description: "Découverte de la foi chrétienne à travers des activités bibliques et des moments de prière.",
    chips: ["Sessions hebdo", "5 accompagnateurs"],
    imageUrl: "/assets/spirituel.png",
  },
  {
    tag: "Bien-être",
    title: "Soutien psychologique",
    description: "Accompagnement psychologique adapté pour aider les enfants à surmonter les traumatismes.",
    chips: ["Suivi individuel", "3 psychologues"],
    imageUrl: "/assets/psychologie.png",
  },
  {
    tag: "Loisirs",
    title: "Activités culturelles",
    description: "Activités culturelles, sportives et artistiques pour développer les talents de chaque enfant.",
    chips: ["Activités hebdo", "Sport & Arts"],
    imageUrl: "/assets/activites.png",
  },
  {
    tag: "Santé",
    title: "Nutrition et santé",
    description: "Alimentation équilibrée et suivi médical régulier pour garantir la bonne santé de tous.",
    chips: ["3 repas/jour", "Suivi médical"],
    imageUrl: "/assets/sante.png",
  },
];

export const PARRAINAGE_OPTIONS: ParrainageOption[] = [
  {
    title: "Parrainage Éducation",
    price: 15000, // <-- Modifié : 15 000 FCFA
    description: "Fournir le matériel scolaire pour un enfant pendant 1 mois",
    features: ["Fournitures scolaires complètes", "Livres et cahiers", "Tenue d'école"],
  },
  {
    title: "Parrainage Alimentation",
    price: 30000, // <-- Modifié : 30 000 FCFA
    description: "Assurer 3 repas équilibrés par jour pour un enfant pendant 1 mois",
    features: ["Petit-déjeuner quotidien", "Déjeuner équilibré", "Dîner nourrissant", "Collations nutritives"],
    featured: true,
  },
  {
    title: "Parrainage Complet",
    price: 60000, // <-- Modifié : 60 000 FCFA
    description: "Soutien complet pour un enfant (logement, nourriture, éducation)",
    features: ["Hébergement sécurisé", "Repas quotidiens", "Frais de scolarité", "Suivi médical", "Accompagnement spirituel"],
  },
];

export const TIMELINE: TimelineEvent[] = [
  { year: "2015", description: "Création de la Fondation Mwana Mwassi à Brazzaville par Salem Gnagna." },
  { year: "2017", description: "Ouverture du premier foyer d'accueil officiel et lancement du programme éducatif." },
  { year: "2019", description: "Expansion à 40 enfants hébergés et lancement des parrainages internationaux." },
  { year: "2022", description: "Ouverture du 3ème foyer, atteinte de 100 enfants accompagnés." },
  { year: "2025", description: "120 enfants accompagnés, 35 bénévoles engagés et 8 nouveaux projets lancés." },
];

export const TEAM: TeamMember[] = [
  {
    name: "Salem Gnagna",
    role: "Fondatrice & Directrice",
    imageUrl: "/assets/salem.png",
  },
  {
    name: "Équipe éducative",
    role: "Enseignants & Tuteurs",
    imageUrl: "/assets/equipe.png",
  },
  {
    name: "Nos Bénévoles",
    role: "35 bénévoles engagés",
    imageUrl: "/assets/benevoles.png",
  },
];

export const IMPACT_AMOUNTS: ImpactAmount[] = [
  { amount: "15 000 FCFA", description: "Fournitures scolaires pour 1 enfant pendant 1 mois" },
  { amount: "30 000 FCFA", description: "Alimentation pour 1 enfant pendant 1 mois" },
  { amount: "60 000 FCFA", description: "Parrainage complet d'un enfant pendant 1 mois" },
  { amount: "150 000 FCFA", description: "Soutien éducatif pour 5 enfants pendant 1 mois" },
];

export const DON_AMOUNTS = [5000, 10000, 25000, 50000, 100000, 250000]; // <-- Modifié : vrais montants en FCFA