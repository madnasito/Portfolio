import { HomeContent, LocalizedData } from '../../models/portfolio.model';

export const HOME_DATA: LocalizedData<HomeContent> = {
  es: {
    directoryTitle: 'Áreas de especialización',
    directorySubtitle: 'Explora cada bloque técnico en profundidad sin ruido visual.',
    exploreLabel: 'Explorar',
    pageCards: [
      {
        index: '01',
        path: '/projects',
        category: 'Caso de Estudio',
        title: 'Madnolia — Ecosistema P2P & Móvil',
        description:
          'Plataforma en producción: NestJS, MongoDB, Flutter Offline-First (-80% datos), videoconferencia y red LAN virtual P2P.',
      },
      {
        index: '02',
        path: '/experience',
        category: 'Trayectoria & Perfil',
        title: 'Experiencia y Fundamentos',
        description:
          'Desde C++ a los 16 años hasta +4 años liderando producción en .NET, SQL Server (+7,000%), Anthropic MCP y Vue.js.',
      },
      {
        index: '03',
        path: '/lab',
        category: 'Motores & Gráficos',
        title: 'Laboratorio 2D / 3D',
        description:
          'Ingeniería de bajo nivel en Godot 3 y 4: hitboxes dirigidos por animación, netcode multiplayer y arquitectura 3D.',
      },
      {
        index: '04',
        path: '/stack',
        category: 'Especificación Técnica',
        title: 'Matriz de Capacidades',
        description:
          'Índice filtrable por dominio: IA agéntica, Full-Stack web, desarrollo móvil/escritorio, datos e infraestructura.',
      },
    ],
    closingTitle: '¿Hablamos de arquitectura o de tu próximo proyecto?',
    closingCtaLabel: 'Iniciar conversación',
  },
  en: {
    directoryTitle: 'Engineering focus areas',
    directorySubtitle: 'Inspect each domain in depth without visual clutter.',
    exploreLabel: 'Inspect',
    pageCards: [
      {
        index: '01',
        path: '/projects',
        category: 'Case Study',
        title: 'Madnolia — P2P & Mobile Ecosystem',
        description:
          'Live production platform: NestJS, MongoDB, Flutter Offline-First (-80% data), video rooms, and virtual P2P LAN.',
      },
      {
        index: '02',
        path: '/experience',
        category: 'Background',
        title: 'Experience & Fundamentals',
        description:
          'From C++ at age 16 to 4+ years shipping production .NET, SQL Server (+7,000%), Anthropic MCP, and Vue.js.',
      },
      {
        index: '03',
        path: '/lab',
        category: 'Engines & Graphics',
        title: '2D / 3D Engineering Lab',
        description:
          'Low-level systems in Godot 3 & 4: animation-driven hitboxes, multiplayer netcode, and modular 3D architecture.',
      },
      {
        index: '04',
        path: '/stack',
        category: 'Technical Spec',
        title: 'Technology Matrix',
        description:
          'Domain-filterable index across Agentic AI, Full-Stack web, cross-platform mobile, databases, and infra.',
      },
    ],
    closingTitle: 'Need high-impact engineering or architecture?',
    closingCtaLabel: 'Get in touch',
  },
} as const;
