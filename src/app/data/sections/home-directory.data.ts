import { HomeContent, LocalizedData } from '../../models/portfolio.model';

export const HOME_DATA: LocalizedData<HomeContent> = {
  es: {
    directoryTitle: 'Explorar sistema',
    directorySubtitle: 'Pruebas en producción, sin relleno.',
    exploreLabel: 'Abrir',
    spotlightTag: '00 / PRODUCTO INSIGNIA · EN PRODUCCIÓN',
    spotlightTitle: 'Madnolia',
    spotlightSummary: 'Matchmaking, chat WebSocket, videoconferencia y red LAN virtual P2P.',
    spotlightMetrics: ['NestJS + MongoDB', 'Flutter MVVM (-80% datos)', 'Desktop P2P LAN'],
    spotlightCta: 'Inspeccionar arquitectura',
    pageCards: [
      {
        index: '01',
        path: '/experience',
        category: '2022 – 2026',
        title: 'Experiencia',
        description: 'J Software, BestMenu, Losemex, Micefra · +4 años y base C++.',
      },
      {
        index: '02',
        path: '/lab',
        category: 'Godot 3 & 4',
        title: 'Lab 2D / 3D',
        description: 'Netcode multiplayer, hitboxes por animación y escenas 3D.',
      },
      {
        index: '03',
        path: '/stack',
        category: '8 Dominios',
        title: 'Stack Técnico',
        description: 'MCP, Claude, .NET, NestJS, Angular, Flutter, SQL y Docker.',
      },
    ],
    closingTitle: '¿Rol Senior o proyecto complejo?',
    closingCtaLabel: 'Contactar',
  },
  en: {
    directoryTitle: 'Explore system',
    directorySubtitle: 'Production proof, zero filler.',
    exploreLabel: 'Open',
    spotlightTag: '00 / FLAGSHIP PRODUCT · LIVE',
    spotlightTitle: 'Madnolia',
    spotlightSummary: 'Matchmaking, WebSocket chat, video rooms, and virtual P2P LAN.',
    spotlightMetrics: ['NestJS + MongoDB', 'Flutter MVVM (-80% data)', 'Desktop P2P LAN'],
    spotlightCta: 'Inspect architecture',
    pageCards: [
      {
        index: '01',
        path: '/experience',
        category: '2022 – 2026',
        title: 'Experience',
        description: 'J Software, BestMenu, Losemex, Micefra · 4+ yrs & C++ roots.',
      },
      {
        index: '02',
        path: '/lab',
        category: 'Godot 3 & 4',
        title: '2D / 3D Lab',
        description: 'Multiplayer netcode, keyframe hitboxes & 3D architecture.',
      },
      {
        index: '03',
        path: '/stack',
        category: '8 Domains',
        title: 'Tech Stack',
        description: 'MCP, Claude, .NET, NestJS, Angular, Flutter, SQL & Docker.',
      },
    ],
    closingTitle: 'Hiring Senior or building end to end?',
    closingCtaLabel: 'Get in touch',
  },
} as const;
