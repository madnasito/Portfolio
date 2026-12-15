import { HomeContent, LocalizedData } from '../../models/portfolio.model';

export const HOME_DATA: LocalizedData<HomeContent> = {
  es: {
    directoryTitle: 'Lo que construyo',
    directorySubtitle: 'Un vistazo rápido a mis proyectos.',
    exploreLabel: 'Ver',
    spotlightTag: 'PROYECTO PRINCIPAL · EN VIVO',
    spotlightTitle: 'Madnolia',
    spotlightSummary:
      'Plataforma para partidas online, chat en vivo, video y red LAN entre PCs.',
    spotlightMetrics: ['NestJS + MongoDB', '-80% datos móviles', 'Red P2P'],
    spotlightCta: 'Ver Madnolia',
    pageCards: [
      {
        index: '01',
        path: '/experience',
        category: '2022 – 2026',
        title: 'Experiencia',
        description: 'SQL (+7,000%), sistemas .NET, Vue.js y apps Flutter.',
      },
      {
        index: '02',
        path: '/lab',
        category: 'Godot Engine',
        title: 'Juegos 2D y 3D',
        description: 'Videos reales de gameplay en PC 2D y 3D.',
      },
      {
        index: '03',
        path: '/stack',
        category: 'Herramientas',
        title: 'Stack Técnico',
        description: 'Claude MCP, .NET, NestJS, Angular, Flutter y SQL.',
      },
    ],
    closingTitle: '¿Buscas talento Senior o lanzar un proyecto?',
    closingCtaLabel: 'Hablemos',
  },
  en: {
    directoryTitle: 'What I build',
    directorySubtitle: 'A quick tour of my work.',
    exploreLabel: 'Explore',
    spotlightTag: 'FLAGSHIP WORK · LIVE',
    spotlightTitle: 'Madnolia',
    spotlightSummary:
      'One hub for online matches, live chat, video rooms, and PC-to-PC LAN play.',
    spotlightMetrics: ['NestJS + MongoDB', '-80% mobile data', 'P2P LAN'],
    spotlightCta: 'Explore Madnolia',
    pageCards: [
      {
        index: '01',
        path: '/experience',
        category: '2022 – 2026',
        title: 'Experience',
        description: '+7,000% SQL tuning, .NET, Vue.js & Flutter apps.',
      },
      {
        index: '02',
        path: '/lab',
        category: 'Godot Engine',
        title: '2D & 3D Games',
        description: 'Real PC gameplay clips in 2D and 3D.',
      },
      {
        index: '03',
        path: '/stack',
        category: 'Toolkit',
        title: 'Tech Stack',
        description: 'Claude MCP, .NET, NestJS, Angular, Flutter & SQL.',
      },
    ],
    closingTitle: 'Hiring Senior talent or starting a project?',
    closingCtaLabel: 'Let’s talk',
  },
} as const;
