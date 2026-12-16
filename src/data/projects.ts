import kilosWelcome from '../assets/projects/kilos/bot-welcome.webp'
import pronoCover from '../assets/projects/pronomax/cover.webp'
import type { Lang } from '../i18n'

type Localized = Record<Lang, string>

/** live : en ligne. paused : arrêté pour l'instant, page conservée. in-progress : pas de page. */
export type ProjectStatus = 'live' | 'paused' | 'in-progress'

export interface Project {
  slug: string
  name: string
  status: ProjectStatus
  year: number
  category: Localized
  summary: Localized
  stack: string[]
  links: { label: string; href: string }[]
  /** Image de l'étiquette du hero. */
  cover?: { src: string; width: number; height: number; alt: Localized }
}

/**
 * Ajouter un projet = ajouter un objet ici. Aucun composant à modifier.
 * Le premier projet `live` de la liste est mis en avant dans le hero.
 * Les projets `live` et `paused` ont une page détaillée. Ne lister que des projets achevés.
 */
export const projects: Project[] = [
  {
    slug: 'pronomax',
    name: 'PronoMax',
    status: 'live',
    year: 2026,
    category: {
      fr: 'Application Android et iPhone',
      en: 'Android and iPhone app',
      ru: 'Приложение для Android и iPhone',
    },
    summary: {
      fr: 'Une application de pronostics foot, basket et hockey construite à partir des chiffres réels de la saison, avec un bilan public, gagné ou perdu.',
      en: 'A football, basketball and hockey predictions app built on the season’s real numbers, with a public record, won or lost.',
      ru: 'Приложение с прогнозами на футбол, баскетбол и хоккей на основе реальных цифр сезона, с открытой статистикой выигрышей и проигрышей.',
    },
    stack: ['React Native', 'Expo', 'Firebase'],
    cover: {
      src: pronoCover,
      width: 900,
      height: 447,
      alt: {
        fr: 'Page d’accueil du site PronoMax : prono du jour, bilan et téléchargement',
        en: 'PronoMax website home page: prediction of the day, record and download',
        ru: 'Главная страница сайта PronoMax: прогноз дня, статистика и загрузка',
      },
    },
    links: [
      { label: 'pronomax-6c96b.web.app', href: 'https://pronomax-6c96b.web.app/' },
      { label: '@PronoMax_Agent', href: 'https://t.me/PronoMax_Agent' },
    ],
  },
  {
    slug: 'code-quest',
    name: 'Code Quest',
    status: 'live',
    year: 2026,
    category: { fr: 'Jeu PC (Windows)', en: 'PC game (Windows)', ru: 'Игра для ПК (Windows)' },
    summary: {
      fr: 'Un jeu d’aventure dans un style manga pour apprendre la programmation : missions en code, duels entre joueurs, mises à jour automatiques.',
      en: 'A manga-style adventure game to learn programming: coding missions, player duels, automatic updates.',
      ru: 'Приключенческая игра в стиле манги для изучения программирования: миссии с кодом, дуэли игроков, автоматические обновления.',
    },
    stack: ['Electron'],
    links: [
      {
        label: 'GitHub — Code Quest',
        href: 'https://github.com/webpet-creator/code-quest-releases/releases/latest',
      },
    ],
  },
  {
    slug: 'kilos-russie-afrique',
    name: 'Kilos Russie ↔ Afrique',
    status: 'paused',
    year: 2026,
    category: {
      fr: 'Bot Telegram et site web',
      en: 'Telegram bot and website',
      ru: 'Telegram-бот и сайт',
    },
    summary: {
      fr: 'Un bot Telegram et un site qui mettent en relation des voyageurs ayant des kilos de bagage libres et des personnes qui veulent envoyer un colis entre la Russie et l’Afrique. Projet en pause.',
      en: 'A Telegram bot and website that connect travellers with spare luggage kilos to people who want to send a parcel between Russia and Africa. Project on hold.',
      ru: 'Telegram-бот и сайт, которые связывают путешественников со свободными килограммами багажа и тех, кто хочет отправить посылку между Россией и Африкой. Проект на паузе.',
    },
    stack: ['Python', 'aiogram'],
    cover: {
      src: kilosWelcome,
      width: 900,
      height: 447,
      alt: {
        fr: 'Message d’accueil du bot Kilos Russie Afrique dans Telegram',
        en: 'Welcome message of the Kilos Russie Afrique bot in Telegram',
        ru: 'Приветственное сообщение бота Kilos Russie Afrique в Telegram',
      },
    },
    links: [
      { label: '@KilosAfriqueBot', href: 'https://t.me/KilosAfriqueBot' },
      { label: 't.me/kilos_russie_afrique', href: 'https://t.me/kilos_russie_afrique' },
    ],
  },
]

/** Projets qui ont une page détaillée. */
export function hasPage(project: Project): boolean {
  return project.status !== 'in-progress'
}

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
