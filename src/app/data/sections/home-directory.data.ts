import { HomeContent, LocalizedData } from '../../models/portfolio.model';

export const HOME_DATA: LocalizedData<HomeContent> = {
  es: {
    directoryTitle: 'Lo que construyo',
    directorySubtitle: 'Un vistazo rápido a mis proyectos y recorrido.',
    exploreLabel: 'Ver más',
    spotlightTag: 'PROYECTO PRINCIPAL · EN PRODUCCIÓN',
    spotlightTitle: 'Madnolia',
    spotlightSummary:
      'Una plataforma pensada para organizar partidas, chatear al instante, hacer videollamadas y jugar en red local a distancia.',
    spotlightMetrics: ['Backend NestJS + MongoDB', 'App ahorrando 80% de datos', 'Conexión directa entre PCs'],
    spotlightCta: 'Ver cómo funciona Madnolia',
    pageCards: [
      {
        index: '01',
        path: '/experience',
        category: '2022 – 2026',
        title: 'Experiencia',
        description: 'J Software, BestMenu, Losemex, Micefra y mis bases desde los 16 años.',
      },
      {
        index: '02',
        path: '/lab',
        category: 'Godot Engine',
        title: 'Juegos 2D y 3D',
        description: 'RPG 2D con navegación e IA de enemigos y proyecto actual en 3D.',
      },
      {
        index: '03',
        path: '/stack',
        category: 'Herramientas',
        title: 'Qué tecnologías uso',
        description: 'IA (Claude/MCP), .NET, NestJS, Angular, Flutter, SQL y Docker.',
      },
    ],
    closingTitle: '¿Buscas sumar experiencia Senior o lanzar un proyecto?',
    closingCtaLabel: 'Hablemos',
  },
  en: {
    directoryTitle: 'What I build',
    directorySubtitle: 'A quick tour through my work and background.',
    exploreLabel: 'See more',
    spotlightTag: 'FLAGSHIP WORK · LIVE IN PRODUCTION',
    spotlightTitle: 'Madnolia',
    spotlightSummary:
      'A cross-platform hub for scheduling matches, chatting live, hopping on video calls, and playing over a virtual LAN.',
    spotlightMetrics: ['NestJS + MongoDB backend', 'App using 80% less mobile data', 'Direct PC-to-PC LAN play'],
    spotlightCta: 'See how Madnolia works',
    pageCards: [
      {
        index: '01',
        path: '/experience',
        category: '2022 – 2026',
        title: 'Experience',
        description: 'J Software, BestMenu, Losemex, Micefra & coding since age 16.',
      },
      {
        index: '02',
        path: '/lab',
        category: 'Godot Engine',
        title: '2D & 3D Games',
        description: 'Top-down 2D game with AI navigation & active 3D development.',
      },
      {
        index: '03',
        path: '/stack',
        category: 'Toolkit',
        title: 'Tools I work with',
        description: 'AI (Claude/MCP), .NET, NestJS, Angular, Flutter, SQL & Docker.',
      },
    ],
    closingTitle: 'Hiring Senior talent or starting a new product?',
    closingCtaLabel: 'Let’s talk',
  },
} as const;
