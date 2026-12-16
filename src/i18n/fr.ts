/** Dictionnaire source. Les autres langues doivent avoir exactement les mêmes clés. */
export const fr = {
  meta: {
    title: 'Pierre Gnadjro — Développeur web et bots Telegram',
    description:
      'Pierre Gnadjro, développeur web et bots Telegram à Kalouga. Je construis des bots et des sites pour des besoins concrets, en français, anglais et russe.',
  },
  nav: {
    main: 'Navigation principale',
    skip: 'Aller au contenu',
    menu: 'Menu',
    close: 'Fermer',
    projects: 'Projets',
    process: 'Méthode',
    about: 'À propos',
    contact: 'Contact',
    language: 'Langue',
  },
  hero: {
    role: 'Développeur web et bots Telegram',
    statement:
      'Je construis des bots Telegram, des sites et des applications pour des besoins concrets. Mes projets récents : PronoMax, une application de pronostics sportifs sur Android et iPhone, et Code Quest, un jeu pour PC qui apprend à programmer.',
    cardLabel: 'Projet n° 01',
    imageNeeded: '[IMAGE NEEDED] capture du bot',
    typeLabel: 'Type',
    stackLabel: 'Technique',
    yearLabel: 'Année',
    basedLabel: 'Basé à',
    based: 'Kalouga, Russie',
    languagesLabel: 'Langues de travail',
    languages: 'Français, anglais, russe',
    availabilityLabel: 'Disponibilité',
    availability: 'Ouvert aux missions freelance',
  },
  actions: {
    viewProject: 'Voir le projet',
    telegram: 'Écrire sur Telegram',
    email: 'Envoyer un email',
  },
  status: {
    live: 'En ligne',
    paused: 'En pause',
    inProgress: 'En cours',
  },
  projects: {
    label: 'Projets',
    title: 'Projets réalisés',
  },
  skills: {
    label: 'Compétences',
    title: 'Ce que je sais faire',
    level: 'Niveau : bases',
    usedIn: 'Utilisé dans',
    items: {
      web: {
        title: 'Développement web',
        text: 'Les bases de la programmation et du développement web, mises en pratique sur mes propres projets.',
      },
      data: {
        title: 'Bases de données',
        text: 'Requêtes SQL simples et notions de conception de bases de données relationnelles.',
      },
      tools: {
        title: 'Outils de développement',
        text: 'Dépôts GitHub pour stocker et publier mes projets, y compris ce portfolio.',
      },
      business: {
        title: 'Gestion et analyse de données',
        text: 'Utilisation du logiciel de gestion 1C, et traitement statistique des données avec SPSS.',
      },
      ai: {
        title: 'Intelligence artificielle',
        text: 'J’utilise les outils d’IA pour chercher, analyser, résoudre des problèmes et m’aider à développer. Je sais formuler des consignes précises pour en tirer un résultat fiable.',
      },
    },
  },
  process: {
    label: 'Méthode',
    title: 'Comment je travaille',
    steps: [
      {
        title: 'Vérifier le besoin',
        text: 'Avant d’écrire du code, je parle aux personnes concernées. Pour Kilos Russie ↔ Afrique, plusieurs m’ont confirmé le besoin avant le début du développement.',
      },
      {
        title: 'Commencer petit',
        text: 'Un bot Telegram plutôt qu’une application : les utilisateurs y sont déjà, et on apprend plus vite ce qui compte.',
      },
      {
        title: 'Tester, puis corriger',
        text: 'Chaque version est essayée en conditions réelles. Ce qui gêne est corrigé avant d’ajouter autre chose.',
      },
      {
        title: 'Mettre en ligne et suivre',
        text: 'Je déploie sur serveur et je règle ce qui apparaît ensuite, comme un hébergement d’où Telegram était injoignable.',
      },
    ],
  },
  about: {
    label: 'À propos',
    title: 'Qui je suis',
    portraitAlt: 'Portrait de Pierre Gnadjro',
    paragraphs: [
      'Je m’appelle Komlan Pierre Gnadjro. Je suis en troisième année à l’Université d’État de Kalouga, en Russie, dans la spécialité « Systèmes et technologies de l’information ».',
      'Mes projets partent de besoins concrets : envoyer un colis entre la Russie et l’Afrique avec un voyageur vérifié, ou suivre des pronostics sportifs dont le bilan est affiché, gagné ou perdu.',
    ],
    studyLabel: 'Formation',
    study: 'Systèmes et technologies de l’information, 3ᵉ année',
    universityLabel: 'Université',
    university: 'Université d’État de Kalouga',
    languagesLabel: 'Langues',
    languages: 'Français, anglais, russe',
  },
  contact: {
    label: 'Contact',
    title: 'Écrivez-moi',
    text: 'Le plus rapide est Telegram. Je réponds en français, en anglais ou en russe.',
    form: {
      nameLabel: 'Votre nom',
      contactLabel: 'Où vous répondre',
      contactHint: 'Email ou identifiant Telegram',
      messageLabel: 'Votre message',
      submit: 'Envoyer le message',
      sending: 'Envoi en cours…',
      success: 'Message envoyé. Je vous réponds dès que possible.',
      error: 'Le message n’est pas parti. Réessayez, ou écrivez-moi directement sur Telegram.',
      required: 'Ce champ est obligatoire.',
      tooShort: 'C’est un peu court.',
      tooLong: 'C’est trop long.',
    },
  },
  project: {
    back: 'Tous les projets',
    roleLabel: 'Rôle',
    stackLabel: 'Technique',
    launchedLabel: 'Lancement',
    linksLabel: 'Liens',
  },
  footer: {
    basedLabel: 'Basé à',
    based: 'Kalouga, Russie',
    emailLabel: 'Email',
    telegramLabel: 'Telegram',
  },
  notFound: {
    title: 'Page introuvable',
    back: 'Retour à l’accueil',
  },
}

export type Dict = typeof fr
