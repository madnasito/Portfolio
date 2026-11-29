import { FeaturedProjectContent, LocalizedData } from '../../models/portfolio.model';

export const FEATURED_PROJECT_DATA: LocalizedData<FeaturedProjectContent> = {
  es: {
    pageIndex: '01 / PROYECTO INSIGNIA',
    pageTitle: 'Madnolia',
    pageSubtitle:
      'Ecosistema multiplataforma para agendar partidas competitivas, chat en vivo, videoconferencia y red LAN virtual P2P.',
    statusLabel: 'EN PRODUCCIÓN',
    name: 'Madnolia',
    tagline: 'Web SSR · Backend NestJS · Flutter Mobile Offline-First · Desktop P2P LAN',
    roleLabel: 'Rol',
    role: 'Arquitecto Principal & Full-Stack / Móvil / Escritorio',
    liveUrl: 'https://madnolia.app',
    liveLinkLabel: 'Visitar madnolia.app',
    openCaseStudyLabel: 'Ver Decisiones de Arquitectura',
    closeCaseStudyLabel: 'Cerrar',
    summary:
      'Diseñé el ecosistema completo de extremo a extremo: desde la normalización de base de datos y gateway WebSocket hasta apps móviles resilientes sin conexión y túneles P2P entre PCs.',
    stackSummary:
      'Angular · NestJS · MongoDB · Flutter (Móvil & Escritorio) · WebSockets · Docker · Redes P2P',
    tablistLabel: 'Capas de arquitectura de Madnolia',
    tabs: [
      {
        id: 'backend',
        label: 'Backend & DB',
        shortBadge: 'NestJS · MongoDB · Docker',
        headline: 'Backend, Tiempo Real y Base de Datos',
        accent: 'cyan',
        architecturalMetric: 'Express → NestJS + WebSockets',
        stackSummary: 'NestJS · MongoDB · WebSockets · Docker · TypeScript',
        achievements: [
          'Modelado y normalización de base de datos en MongoDB desde cero con queries avanzadas de alto rendimiento.',
          'Migración completa de Express a NestJS para lograr modularidad, tipado estricto y escalabilidad.',
          'Comunicación bidireccional en vivo con WebSockets para chat y notificaciones, blindada con validación estricta de payloads.',
          'Orquestación y despliegue reproducible en contenedores Docker.',
        ],
      },
      {
        id: 'mobile',
        label: 'Móvil Offline-First',
        shortBadge: 'Flutter · MVVM · BLoC',
        headline: 'Ingeniería Móvil (Flutter)',
        accent: 'emerald',
        architecturalMetric: '-80% consumo de datos móviles',
        stackSummary: 'Flutter Mobile · MVVM · BLoC · Offline-First · Push Rich Reply',
        achievements: [
          'Arquitectura MVVM con enfoque Offline-First que redujo el consumo de datos móviles hasta en un 80%.',
          'Manejo de estado reactivo escalable y predecible mediante BLoC.',
          'Notificaciones push personalizadas con previsualización de imágenes y respuesta directa al chat sin abrir la app.',
        ],
      },
      {
        id: 'desktop',
        label: 'Escritorio & Red P2P',
        shortBadge: 'Desktop · P2P LAN · Hardware',
        headline: 'Escritorio & Redes P2P (Flutter Desktop)',
        accent: 'violet',
        architecturalMetric: 'Red LAN Virtual P2P',
        stackSummary: 'Flutter Desktop · Redes P2P · Videoconferencia · Control de Hardware',
        achievements: [
          'Extensión del núcleo a escritorio incorporando conexión P2P multipunto para simular una red LAN virtual de baja latencia.',
          'Sistema de videoconferencia integrado con control granular de dispositivos/componentes de hardware y gestión de sala.',
        ],
      },
    ],
    modalTitle: 'Decisiones Técnicas: Madnolia',
    modalSubtitle:
      'Retos arquitectónicos resueltos al unificar web, móvil sin conexión y malla P2P en escritorio.',
    modalTopologyLabel: 'Flujo de Topología',
    modalDecisionsTitle: 'Retos → Decisiones → Resultados',
    modalDecisions: [
      {
        challenge:
          'Endpoints acoplados en Express sin contratos tipados compartidos con WebSockets.',
        decision:
          'Migración a NestJS modular con DTOs estrictos, guards WS y despliegue Docker.',
        outcome: 'Escalabilidad limpia por dominio y cero errores por payloads inválidos.',
      },
      {
        challenge:
          'Consumo excesivo de datos celulares al sincronizar salas, perfiles y multimedia.',
        decision:
          'MVVM + BLoC Offline-First con caché local prioritaria y deltas por WebSocket.',
        outcome: 'Hasta 80% menos transferencia móvil y respuesta instantánea.',
      },
      {
        challenge:
          'Partidas LAN y voz/video simultáneos entre PCs remotas sin cuello de botella central.',
        decision:
          'Enrutamiento P2P en Flutter Desktop y control granular de dispositivos locales.',
        outcome: 'Red LAN virtual estable y videoconferencia nativa en sala.',
      },
    ],
    modalHighlightsTitle: 'Capacidades clave en producción',
    modalHighlights: [
      'Índices compuestos y agregaciones de baja latencia en MongoDB.',
      'Validación defensiva en formularios, REST y eventos WebSocket.',
      'Push notifications enriquecidas con respuesta inline directa al chat.',
      'Administración de dispositivos periféricos y permisos de sala en tiempo real.',
    ],
  },
  en: {
    pageIndex: '01 / FLAGSHIP WORK',
    pageTitle: 'Madnolia',
    pageSubtitle:
      'Cross-platform ecosystem for competitive match scheduling, real-time chat, video conferencing, and a P2P virtual LAN.',
    statusLabel: 'PRODUCTION',
    name: 'Madnolia',
    tagline: 'SSR Web · NestJS Backend · Flutter Offline-First Mobile · Desktop P2P LAN',
    roleLabel: 'Role',
    role: 'Principal Architect & Full-Stack / Mobile / Desktop Engineer',
    liveUrl: 'https://madnolia.app',
    liveLinkLabel: 'Visit madnolia.app',
    openCaseStudyLabel: 'View Architecture Decisions',
    closeCaseStudyLabel: 'Close',
    summary:
      'Architected the complete system end to end: from MongoDB normalization and WebSocket gateways to offline-resilient mobile clients and P2P desktop virtual LAN routing.',
    stackSummary:
      'Angular · NestJS · MongoDB · Flutter (Mobile & Desktop) · WebSockets · Docker · P2P Networking',
    tablistLabel: 'Madnolia architecture layers',
    tabs: [
      {
        id: 'backend',
        label: 'Backend & DB',
        shortBadge: 'NestJS · MongoDB · Docker',
        headline: 'Backend, Real-Time & Database',
        accent: 'cyan',
        architecturalMetric: 'Express → NestJS + WebSockets',
        stackSummary: 'NestJS · MongoDB · WebSockets · Docker · TypeScript',
        achievements: [
          'Modeled and normalized MongoDB schemas from scratch with high-throughput compound indexing and queries.',
          'Led the full migration from Express to NestJS for modular architecture, strict typing, and scale.',
          'Built bidirectional WebSocket messaging and live notifications hardened with strict payload validation.',
          'Containerized deployment workflows with Docker.',
        ],
      },
      {
        id: 'mobile',
        label: 'Mobile Offline-First',
        shortBadge: 'Flutter · MVVM · BLoC',
        headline: 'Mobile Engineering (Flutter)',
        accent: 'emerald',
        architecturalMetric: '-80% mobile data usage',
        stackSummary: 'Flutter Mobile · MVVM · BLoC · Offline-First · Push Rich Reply',
        achievements: [
          'Engineered an Offline-First MVVM architecture reducing mobile cellular data usage by up to 80%.',
          'Implemented scalable, deterministic reactive state management using BLoC.',
          'Built custom push notifications with image previews and direct inline chat reply support.',
        ],
      },
      {
        id: 'desktop',
        label: 'Desktop & P2P LAN',
        shortBadge: 'Desktop · P2P LAN · Hardware',
        headline: 'Desktop & P2P Networking (Flutter Desktop)',
        accent: 'violet',
        architecturalMetric: 'Virtual P2P LAN',
        stackSummary: 'Flutter Desktop · P2P Networking · Video Rooms · Hardware Control',
        achievements: [
          'Extended the cross-platform core to desktop with multi-peer P2P tunneling simulating a low-latency virtual LAN.',
          'Integrated video conferencing featuring granular PC hardware device controls and live room moderation.',
        ],
      },
    ],
    modalTitle: 'Architecture Decisions: Madnolia',
    modalSubtitle:
      'Core trade-offs solved while unifying web, Offline-First mobile, and P2P desktop LAN.',
    modalTopologyLabel: 'Topology Flow',
    modalDecisionsTitle: 'Challenge → Decision → Outcome',
    modalDecisions: [
      {
        challenge:
          'Tightly coupled Express routes lacking shared schemas with real-time WebSocket payloads.',
        decision:
          'Modular NestJS migration with strict DTO pipes, WS payload guards, and Docker containers.',
        outcome: 'Clean domain isolation and zero runtime malformed payload errors.',
      },
      {
        challenge:
          'Heavy cellular bandwidth drain syncing match histories, player profiles, and imagery.',
        decision:
          'Cache-first MVVM + BLoC persistence paired with delta WebSocket sync.',
        outcome: 'Up to 80% less mobile traffic and instant UI response.',
      },
      {
        challenge:
          'Low-latency LAN play and voice/video across remote PCs without central relay bottlenecks.',
        decision:
          'Flutter Desktop P2P mesh routing with granular audio/video peripheral device selection.',
        outcome: 'Unified competitive rooms with virtual LAN and native desktop conferencing.',
      },
    ],
    modalHighlightsTitle: 'Key production capabilities',
    modalHighlights: [
      'MongoDB compound indexing and low-latency aggregation pipelines.',
      'Defensive schema validation across forms, REST, and WebSocket events.',
      'Rich media push notifications with direct inline chat reply.',
      'Granular PC hardware controls and real-time room permissions.',
    ],
  },
} as const;
