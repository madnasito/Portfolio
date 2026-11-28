import {
  LanguageCode,
  PersonalContactConfig,
  PortfolioContent,
} from '../models/portfolio.model';

/**
 * ============================================================================
 * PERSONAL IDENTITY, CONTACT & ASSET PLACEHOLDERS
 * Replace the 4 remaining placeholders with your real contact info & PDF path.
 * ============================================================================
 */
export const PERSONAL_CONTACT: PersonalContactConfig = {
  brandName: 'Madna',
  fullName: 'Manuel Del Nogal',
  email: '[TU_EMAIL]',
  linkedInUrl: '[TU_LINKEDIN_URL]',
  githubUrl: '[TU_GITHUB_URL]',
  cvPdfPath: '[RUTA_CV_PDF]',
} as const;

export const PORTFOLIO_DATA: Readonly<Record<LanguageCode, PortfolioContent>> = {
  es: {
    language: 'es',
    skipToContentLabel: 'Saltar al contenido principal',
    seo: {
      title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Senior Full-Stack, Mobile & AI Systems Architect`,
      description:
        'Portafolio de arquitectura de software: IA agéntica (Anthropic MCP), SQL Server (+7,000%), Flutter Offline-First (-80% datos), redes P2P, NestJS, .NET y Angular SSR.',
      jobTitle: 'Senior Full-Stack, Mobile & AI Systems Architect',
      personDescription:
        'Senior Full-Stack, Mobile & AI Systems Architect especializado en sistemas de alto rendimiento, servidores Anthropic MCP, tuning extremo en SQL Server, Flutter Offline-First, redes P2P y motores 2D/3D.',
      ogLocale: 'es_ES',
      routes: {
        home: {
          title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Senior Software Architect`,
          description:
            'Arquitecturas de alto rendimiento, sistemas de IA agéntica (Anthropic MCP), SQL Server (+7,000%), Flutter Offline-First y redes P2P.',
        },
        projects: {
          title: `Madnolia · Caso de Estudio — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Ecosistema multiplataforma en producción: NestJS, MongoDB, WebSockets, Flutter Offline-First (-80% datos) y red LAN virtual P2P.',
        },
        experience: {
          title: `Experiencia & Perfil — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            '4+ años liderando producción en .NET, SQL Server (+7,000%), Anthropic MCP, Vue.js, Flutter y fundamentos en C++ desde los 16 años.',
        },
        lab: {
          title: `Lab 2D/3D — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Motores gráficos en Godot 3 y 4: colisiones por pistas de animación, netcode multiplayer y arquitectura 3D.',
        },
        stack: {
          title: `Stack Tecnológico — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Capacidades técnicas en producción: Anthropic MCP, TypeScript, .NET, NestJS, Angular, Flutter, SQL Server, MongoDB, Docker y Godot.',
        },
        contact: {
          title: `Contacto — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Contacto directo para roles Senior/Lead Architect, auditoría de rendimiento SQL/.NET y sistemas de IA con Anthropic MCP.',
        },
      },
    },
    navbar: {
      brandSubtitle: 'Systems Architect',
      primaryNavAriaLabel: 'Navegación principal',
      menuButtonLabel: 'Menú',
      openMenuLabel: 'Abrir menú de navegación',
      closeMenuLabel: 'Cerrar menú de navegación',
      languageSwitcherLabel: 'Selector de idioma',
      ctaLabel: 'Contactar',
      items: [
        { path: '/', label: 'Inicio' },
        { path: '/projects', label: 'Madnolia' },
        { path: '/experience', label: 'Experiencia' },
        { path: '/lab', label: 'Lab 2D/3D' },
        { path: '/stack', label: 'Stack' },
      ],
    },
    hero: {
      availabilityBadge: 'Disponible · Roles Senior y Arquitectura',
      roleTitle: 'Senior Full-Stack, Mobile & AI Systems Architect',
      headline:
        'Diseño sistemas de alto rendimiento, IA agéntica y software multiplataforma de principio a fin.',
      subtitle:
        'Programando desde los 16 años (C++), con +4 años en producción optimizando SQL Server (+7,000%), construyendo servidores Anthropic MCP, apps Flutter Offline-First y redes P2P.',
      primaryCta: 'Explorar Madnolia',
      primaryCtaPath: '/projects',
      secondaryCta: 'Descargar CV',
      terminalTitle: 'topology.arch — End-to-End Stack',
      terminalStatusLive: 'LIVE',
      terminalStatusPaused: 'PAUSED',
      pauseTraceLabel: 'Pausar',
      resumeTraceLabel: 'Reanudar',
      architectureTitle: 'Arquitectura de Sistemas',
      telemetryPrefix: 'trace://',
      layers: [
        {
          id: 'ai',
          index: '01',
          nodeLabel: 'AI / MCP',
          protocolTag: 'Anthropic MCP · Skills',
          title: 'IA Agéntica & Orquestación MCP',
          summary:
            'Servidores Model Context Protocol con Claude, skills modulares, reducción de tokens y seguridad JWT empresarial.',
          stackSummary: 'Anthropic MCP · Claude AI · OpenAI API · Agent Skills · JWT',
          telemetrySample:
            'mcp-server skill="sql-diagnostic" tokens_saved=42% auth=JWT_RS256 status=200',
          latencyMetric: '-42% Tokens / Req',
          accent: 'violet',
        },
        {
          id: 'backend',
          index: '02',
          nodeLabel: 'NestJS / .NET',
          protocolTag: 'REST · WebSockets · Docker',
          title: 'Backend, Tiempo Real & Microservicios',
          summary:
            'Migración modular Express → NestJS con tipado estricto, servicios .NET empresariales y mensajería WebSocket validada.',
          stackSummary: 'NestJS · .NET · Entity Framework · WebSockets · Docker',
          telemetrySample:
            'ws-gateway room="match-409" event="rtc.signal" validated=true rtt=11ms',
          latencyMetric: '11ms WS Dispatch',
          accent: 'cyan',
        },
        {
          id: 'database',
          index: '03',
          nodeLabel: 'SQL / Mongo',
          protocolTag: 'Execution Plans · Modeling',
          title: 'Motores de Datos & Tuning Extremo',
          summary:
            'Reingeniería de planes de ejecución en SQL Server (+7,000% velocidad) y modelado normalizado de alta concurrencia.',
          stackSummary: 'SQL Server · MongoDB · PostgreSQL · TypeORM · SQLite',
          telemetrySample:
            'sql-tuning query="reporting_ledger" before=14200ms after=198ms gain=+7071%',
          latencyMetric: '+7,000% SQL Speed',
          accent: 'emerald',
        },
        {
          id: 'client',
          index: '04',
          nodeLabel: 'Angular / Flutter P2P',
          protocolTag: 'SSR · Offline-First · LAN',
          title: 'Clientes Multiplataforma & Red P2P',
          summary:
            'Web SSR con Angular Signals, apps Flutter MVVM + BLoC (-80% datos móviles) y cliente escritorio con malla LAN P2P.',
          stackSummary: 'Angular SSR · Flutter Mobile & Desktop · BLoC / MVVM · P2P LAN',
          telemetrySample:
            'p2p-lan peers=6 state="connected" cache_hit=91% data_saved=-80%',
          latencyMetric: '-80% Mobile Data',
          accent: 'cyan',
        },
      ],
    },
    metrics: {
      sectionTitle: 'Impacto medido en producción',
      items: [
        {
          id: 'sql-speed',
          value: '+7,000%',
          label: 'Velocidad en consultas críticas SQL Server (.NET)',
          accent: 'emerald',
        },
        {
          id: 'mobile-data',
          value: '-80%',
          label: 'Consumo de datos móviles (Flutter MVVM Offline-First)',
          accent: 'cyan',
        },
        {
          id: 'team-efficiency',
          value: '+70%',
          label: 'Eficiencia operativa con Arquitectura Atómica',
          accent: 'violet',
        },
        {
          id: 'end-to-end',
          value: '360°',
          label: 'Web, Móvil, Escritorio P2P, IA MCP y 3D',
          accent: 'cyan',
        },
      ],
    },
    home: {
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
    featuredProject: {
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
    about: {
      sectionTitle: 'Perfil & Fundamentos',
      paragraphs: [
        'Inicié a los 16 años programando en C++, forjando una base sólida en memoria, rendimiento y pensamiento sistémico. Ingresé a la universidad a los 17 y me gradué hace 4 años.',
        'Diseño productos completos de principio a fin: desde bases de datos de alto tráfico e infraestructura Docker/Linux hasta web SSR, apps móviles Flutter, agentes de IA con protocolo Anthropic MCP y motores 2D/3D.',
      ],
      principlesTitle: 'Principios de Arquitectura',
      principles: [
        'Medir antes de optimizar con diagnósticos reales de SQL, memoria y red.',
        'Contratos estrictos end-to-end: tipado fuerte, validación defensiva y estado predecible.',
        'Resiliencia por diseño: Offline-First, aislamiento Docker y bajo acoplamiento.',
      ],
      milestones: [
        { badge: '16 AÑOS', title: 'Primeras líneas en C++ y gestión de memoria' },
        { badge: '17 AÑOS', title: 'Ingreso universitario en Ingeniería de Software' },
        { badge: '4+ AÑOS', title: 'Producción en .NET, SQL Server, Vue, Angular y Flutter' },
        { badge: 'HOY', title: 'Servidores Anthropic MCP, redes P2P y Godot 4 3D' },
      ],
    },
    experience: {
      pageIndex: '02 / TRAYECTORIA',
      pageTitle: 'Experiencia & Perfil',
      pageSubtitle:
        'Impacto comprobado en rendimiento SQL, sistemas de IA agéntica y entregas multiplataforma.',
      detailsLabel: 'Ver logros técnicos',
      items: [
        {
          id: 'j-software',
          company: 'J Software',
          period: '2024 – 2026',
          role: 'Senior Full-Stack & AI Systems Engineer',
          summary:
            'Optimización extrema de consultas SQL Server en entornos .NET (+7,000% velocidad) y arquitectura de servidores Anthropic MCP seguros.',
          impactHighlight: '+7,000% velocidad SQL · Anthropic MCP · .NET Enterprise',
          achievements: [
            'Escalé múltiples sistemas empresariales con .NET y Entity Framework.',
            'Reingeniería profunda de consultas SQL Server logrando mejoras de hasta 7,000% en tiempos de respuesta.',
            'Arquitecté servidores MCP con Anthropic (Claude), skills modulares, optimización de tokens y seguridad JWT empresarial.',
            'Integré chatbots inteligentes en producción con modelos de OpenAI y Claude.',
          ],
          stackSummary: '.NET · Entity Framework · SQL Server · Anthropic MCP · Claude · OpenAI · JWT',
          highlightAccent: 'violet',
        },
        {
          id: 'bestmenu',
          company: 'BestMenu',
          period: '2023 (1 año)',
          role: 'Senior Front-End Engineer (Vue.js)',
          summary:
            'Estandarización de procesos, capacitación técnica y Arquitectura Atómica en Vue.js (+70% eficiencia operativa).',
          impactHighlight: '+70% eficiencia operativa · Arquitectura Atómica',
          achievements: [
            'Lideré capacitaciones y flujos técnicos que incrementaron la eficiencia del equipo en un 70%.',
            'Implementé Arquitectura Atómica reduciendo drásticamente el costo de mantenimiento.',
            'Centralicé estado global con VueX y validación preventiva para eliminar peticiones redundantes.',
          ],
          stackSummary: 'Vue.js · VueX · Arquitectura Atómica · JavaScript',
          highlightAccent: 'cyan',
        },
        {
          id: 'losemex',
          company: 'Losemex',
          period: '2022',
          role: 'Lead Mobile & Backend Developer',
          summary:
            'Aplicación móvil logística en Flutter desde cero integrada en tiempo real con API REST en CodeIgniter.',
          impactHighlight: 'App Flutter End-to-End · API REST',
          achievements: [
            'Construí desde cero la app móvil en Flutter para logística de eventos y personal en campo.',
            'Colaboré en la API REST en CodeIgniter para sincronización en tiempo real con administración central.',
          ],
          stackSummary: 'Flutter · Dart · CodeIgniter · PHP · REST API',
          highlightAccent: 'emerald',
        },
        {
          id: 'micefra',
          company: 'Micefra',
          period: '2022',
          role: 'Full-Stack Web Developer',
          summary:
            'Plataforma web financiera y operativa para inversionistas con Vue 2, PHP y MySQL.',
          impactHighlight: 'Portal para Inversionistas',
          achievements: [
            'Desarrollé portal web para inversionistas con acceso estructurado y seguro a reportes financieros y operativos.',
          ],
          stackSummary: 'Vue 2 · PHP · MySQL · HTML5 · CSS3',
          highlightAccent: 'cyan',
        },
      ],
    },
    gameDev: {
      pageIndex: '03 / LABORATORIO',
      pageTitle: 'Laboratorio 2D / 3D',
      pageSubtitle:
        'Motores gráficos, colisiones dirigidas por pistas de animación y máquinas de estado deterministas.',
      filterAriaLabel: 'Filtrar proyectos por motor',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'godot3', label: 'Godot 3 · Online 2D' },
        { id: 'godot4', label: 'Godot 4 · 3D' },
      ],
      projects: [
        {
          id: 'sf2-clone',
          filterCategory: 'godot3',
          title: 'Clon de Street Fighter 2 Online',
          year: '2021',
          statusBadge: 'MULTIPLAYER • PC & ANDROID',
          engineLabel: 'Godot Engine 3',
          stackSummary: 'Godot Engine 3 · GDScript · Multiplayer Netcode · PC & Android',
          summary:
            'Juego de lucha 2D con controladores modulares, combos encadenados y partidas online multiplataforma.',
          achievements: [
            'Controladores de personajes 100% modulares y reutilizables para escalar el roster.',
            'Hitboxes/hurtboxes sincronizados directamente desde pistas de animación evitando cálculos pesados frame a frame.',
            'Combos encadenados, multiplayer online funcional y port para PC y Android.',
          ],
          telemetryPreviewTitle: 'animation-track-hitbox.gd',
          telemetryPreviewLines: [
            'track: "AnimPlayer/hadouken_active"',
            'hitbox.sync = KEYFRAME_DRIVEN // zero per-frame allocation',
            'combo_buffer.window_frames = 8',
            'netcode: authoritative_sync(PC <-> Android)',
          ],
        },
        {
          id: 'godot4-3d',
          filterCategory: 'godot4',
          title: 'Videojuego 3D (En Desarrollo)',
          year: 'Actualidad',
          statusBadge: 'DESARROLLO ACTIVO • 3D',
          engineLabel: 'Godot Engine 4',
          stackSummary: 'Godot Engine 4 · 3D Architecture · GDScript / C#',
          summary:
            'Título 3D aplicando máquinas de estado de animación, física espacial, composición escalable de escenas y tuning de renderizado.',
          achievements: [
            'AnimationTree StateMachine desacoplando input buffering de transiciones esqueletales.',
            'Física espacial, colisiones jerárquicas y escenas modulares orientadas a escala.',
            'Optimización continua de renderizado Forward+ y perfilado de frame budget.',
          ],
          telemetryPreviewTitle: 'scene-architecture-3d.cs',
          telemetryPreviewLines: [
            'engine: "Godot 4.x Forward+"',
            'state_machine: HierarchicalBlendTree3D',
            'physics_tick: 60Hz deterministic_step',
            'scene_composition: ModularEntityNodes',
          ],
        },
      ],
    },
    skills: {
      pageIndex: '04 / CAPACIDADES',
      pageTitle: 'Stack Tecnológico',
      pageSubtitle:
        'Herramientas y arquitecturas utilizadas en entornos de producción por dominio técnico.',
      filterAriaLabel: 'Filtrar capacidades por dominio',
      countLabel: 'dominios',
      filters: [
        { id: 'all', label: 'Todo' },
        { id: 'ai', label: 'IA & Agentes' },
        { id: 'fullstack', label: 'Full-Stack' },
        { id: 'mobile', label: 'Móvil & Desktop' },
        { id: 'databases', label: 'Datos & Tuning' },
        { id: 'devops', label: 'DevOps & P2P' },
        { id: 'gamedev', label: 'Game Dev' },
      ],
      categories: [
        {
          id: 'ai-agents',
          domain: 'ai',
          title: 'IA & Sistemas Agénticos',
          badge: 'MCP · LLMs',
          skills: [
            'Anthropic MCP (Model Context Protocol)',
            'Claude AI',
            'OpenAI API',
            'Agent Skills Modulares',
            'Optimización de Consumo de Tokens',
            'Chatbots en Producción',
          ],
        },
        {
          id: 'core-languages',
          domain: 'fullstack',
          title: 'Lenguajes Core',
          badge: 'Sistemas & App',
          skills: ['TypeScript', 'JavaScript', 'C++', 'Dart', 'C#', 'PHP', 'GDScript'],
        },
        {
          id: 'frontend-ui',
          domain: 'fullstack',
          title: 'Frontend & Arquitectura UI',
          badge: 'SSR & SPA',
          skills: [
            'Angular (SSR / Signals)',
            'React',
            'Vue.js (VueX)',
            'Arquitectura Atómica',
            'HTML5 & CSS3 Moderno',
          ],
        },
        {
          id: 'backend-apis',
          domain: 'fullstack',
          title: 'Backend & Tiempo Real',
          badge: 'APIs & Auth',
          skills: [
            'NestJS',
            'Node.js / Express',
            '.NET',
            'Laravel / CodeIgniter',
            'WebSockets',
            'REST APIs & Firebase',
            'Seguridad JWT Empresarial',
          ],
        },
        {
          id: 'mobile-desktop',
          domain: 'mobile',
          title: 'Móvil & Escritorio',
          badge: 'Offline-First',
          skills: [
            'Flutter Android & Desktop',
            'Arquitectura MVVM & BLoC',
            'Patrones Offline-First',
            'React Native',
          ],
        },
        {
          id: 'databases-orms',
          domain: 'databases',
          title: 'Bases de Datos & ORMs',
          badge: 'Performance Tuning',
          skills: [
            'SQL Server (Tuning Avanzado)',
            'PostgreSQL & MySQL',
            'MongoDB',
            'SQLite',
            'Entity Framework & TypeORM',
          ],
        },
        {
          id: 'devops-systems',
          domain: 'devops',
          title: 'DevOps, Infra & Redes',
          badge: 'Containers & LAN',
          skills: ['Docker', 'Linux', 'DigitalOcean', 'cPanel', 'Redes P2P Virtuales'],
        },
        {
          id: 'graphics-engines',
          domain: 'gamedev',
          title: 'Motores Gráficos',
          badge: '2D & 3D',
          skills: ['Godot Engine 3 & 4 (GDScript / C#)', 'Sistemas Multiplayer & Animación'],
        },
      ],
    },
    contact: {
      pageIndex: '05 / CONTACTO',
      pageTitle: 'Contacto',
      pageSubtitle:
        'Abierto a roles Senior / Lead Architect, auditoría de rendimiento SQL/.NET y arquitecturas con Anthropic MCP.',
      availabilityNote: 'Respuesta en menos de 24 horas hábiles.',
      emailCardLabel: 'Correo directo',
      copyEmailLabel: 'Copiar correo electrónico',
      emailCopiedFeedback: 'Copiado',
      emailCopyFailedFeedback: 'Error al copiar',
      directLinksTitle: 'Enlaces y CV',
      linkedInLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      cvDownloadLabel: 'Descargar CV (PDF)',
      form: {
        nameLabel: 'Nombre completo',
        namePlaceholder: 'Ej. Elena Martínez',
        nameHint: 'Cómo prefieres que me dirija a ti.',
        nameRequiredError: 'Error: Ingresa tu nombre completo.',
        nameMinError: 'Error: El nombre debe tener al menos 2 caracteres.',
        emailLabel: 'Correo electrónico',
        emailPlaceholder: 'elena@empresa.com',
        emailHint: 'Formato: nombre@empresa.com',
        emailRequiredError: 'Error: Ingresa un correo electrónico.',
        emailFormatError: 'Error: Ingresa un correo válido (nombre@empresa.com).',
        companyLabel: 'Empresa / Proyecto (opcional)',
        companyPlaceholder: 'Ej. Acme Labs',
        companyHint: 'Organización o contexto breve.',
        topicLabel: 'Tipo de colaboración',
        topics: [
          { value: 'senior-role', label: 'Rol Senior / Architect Full-Stack o Mobile' },
          { value: 'ai-mcp', label: 'Sistemas IA Agéntica / Anthropic MCP' },
          { value: 'perf-audit', label: 'Optimización SQL Server / .NET / Arquitectura' },
          { value: 'product-build', label: 'Desarrollo de Producto End-to-End' },
        ],
        messageLabel: 'Detalles del proyecto o vacante',
        messagePlaceholder: 'Resume el reto técnico, stack actual o alcance del rol...',
        messageHint: 'Mínimo 20 caracteres.',
        messageRequiredError: 'Error: Describe brevemente tu consulta.',
        messageMinError: 'Error: Comparte al menos 20 caracteres.',
        submitLabel: 'Preparar borrador',
        submittingLabel: 'Procesando...',
        successTitle: 'Borrador listo para enviar',
        successDescription:
          'Datos validados. Abre tu cliente de correo con el mensaje prellenado o copia la dirección directa.',
        sendViaEmailClientLabel: 'Abrir en cliente de correo',
        sendAnotherLabel: 'Nueva consulta',
        validationSummaryPrefix: 'Revisa los campos marcados antes de continuar.',
      },
    },
    footer: {
      tagline: 'Ingeniería end-to-end: de C++ y tuning SQL a servidores MCP y redes P2P.',
      builtWith: 'Angular 22 SSR · Signals',
      backToTopLabel: 'Subir',
      copyrightNote: 'Todos los derechos reservados.',
    },
  },
  en: {
    language: 'en',
    skipToContentLabel: 'Skip to main content',
    seo: {
      title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Senior Full-Stack, Mobile & AI Systems Architect`,
      description:
        'Senior Software Architect portfolio: Agentic AI (Anthropic MCP), SQL Server tuning (+7,000%), Flutter Offline-First (-80% data), P2P virtual LANs, NestJS, .NET, and Angular SSR.',
      jobTitle: 'Senior Full-Stack, Mobile & AI Systems Architect',
      personDescription:
        'Senior Full-Stack, Mobile & AI Systems Architect specializing in high-performance software architecture, Anthropic MCP servers, extreme SQL Server tuning, Flutter Offline-First apps, P2P networking, and 2D/3D engines.',
      ogLocale: 'en_US',
      routes: {
        home: {
          title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Senior Software Architect`,
          description:
            'High-performance systems, agentic AI workflows (Anthropic MCP), SQL Server tuning (+7,000%), Flutter Offline-First, and P2P software.',
        },
        projects: {
          title: `Madnolia Case Study — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Cross-platform production ecosystem: NestJS, MongoDB, WebSockets, Flutter Offline-First (-80% cellular data), and P2P virtual LAN.',
        },
        experience: {
          title: `Experience & Profile — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            '4+ years shipping production systems in .NET, SQL Server (+7,000%), Anthropic MCP, Vue.js, Flutter, rooted in C++ since age 16.',
        },
        lab: {
          title: `2D/3D Lab — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Graphics engines in Godot 3 & 4: animation-track hitboxes, multiplayer netcode, and modular 3D scene architecture.',
        },
        stack: {
          title: `Tech Stack — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Production capabilities across Anthropic MCP, TypeScript, .NET, NestJS, Angular, Flutter, SQL Server, MongoDB, Docker, and Godot.',
        },
        contact: {
          title: `Contact — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Direct contact for Senior / Lead Architect roles, SQL/.NET performance tuning, and Anthropic MCP agentic AI systems.',
        },
      },
    },
    navbar: {
      brandSubtitle: 'Systems Architect',
      primaryNavAriaLabel: 'Primary navigation',
      menuButtonLabel: 'Menu',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      languageSwitcherLabel: 'Language selector',
      ctaLabel: 'Contact',
      items: [
        { path: '/', label: 'Home' },
        { path: '/projects', label: 'Madnolia' },
        { path: '/experience', label: 'Experience' },
        { path: '/lab', label: '2D/3D Lab' },
        { path: '/stack', label: 'Stack' },
      ],
    },
    hero: {
      availabilityBadge: 'Available · Senior & Architect Roles',
      roleTitle: 'Senior Full-Stack, Mobile & AI Systems Architect',
      headline:
        'I architect high-performance systems, agentic AI workflows, and cross-platform software end to end.',
      subtitle:
        'Coding since age 16 (C++), with 4+ years in production optimizing SQL Server (+7,000%), building Anthropic MCP servers, Offline-First Flutter apps, and P2P networks.',
      primaryCta: 'Explore Madnolia',
      primaryCtaPath: '/projects',
      secondaryCta: 'Download Resume',
      terminalTitle: 'topology.arch — End-to-End Stack',
      terminalStatusLive: 'LIVE',
      terminalStatusPaused: 'PAUSED',
      pauseTraceLabel: 'Pause',
      resumeTraceLabel: 'Resume',
      architectureTitle: 'System Architecture',
      telemetryPrefix: 'trace://',
      layers: [
        {
          id: 'ai',
          index: '01',
          nodeLabel: 'AI / MCP',
          protocolTag: 'Anthropic MCP · Skills',
          title: 'Agentic AI & MCP Orchestration',
          summary:
            'Production Claude Model Context Protocol servers with modular agent skills, token optimization, and JWT security.',
          stackSummary: 'Anthropic MCP · Claude AI · OpenAI API · Agent Skills · JWT',
          telemetrySample:
            'mcp-server skill="sql-diagnostic" tokens_saved=42% auth=JWT_RS256 status=200',
          latencyMetric: '-42% Tokens / Req',
          accent: 'violet',
        },
        {
          id: 'backend',
          index: '02',
          nodeLabel: 'NestJS / .NET',
          protocolTag: 'REST · WebSockets · Docker',
          title: 'Core Backend & Real-Time',
          summary:
            'Express-to-NestJS modular migration, enterprise .NET services, strict payload validation, and WebSocket rooms.',
          stackSummary: 'NestJS · .NET · Entity Framework · WebSockets · Docker',
          telemetrySample:
            'ws-gateway room="match-409" event="rtc.signal" validated=true rtt=11ms',
          latencyMetric: '11ms WS Dispatch',
          accent: 'cyan',
        },
        {
          id: 'database',
          index: '03',
          nodeLabel: 'SQL / Mongo',
          protocolTag: 'Execution Plans · Modeling',
          title: 'Data Engines & Query Tuning',
          summary:
            'Deep SQL Server execution-plan re-engineering (+7,000% speedup) and normalized high-concurrency schemas.',
          stackSummary: 'SQL Server · MongoDB · PostgreSQL · TypeORM · SQLite',
          telemetrySample:
            'sql-tuning query="reporting_ledger" before=14200ms after=198ms gain=+7071%',
          latencyMetric: '+7,000% SQL Speed',
          accent: 'emerald',
        },
        {
          id: 'client',
          index: '04',
          nodeLabel: 'Angular / Flutter P2P',
          protocolTag: 'SSR · Offline-First · LAN',
          title: 'Cross-Platform Clients & P2P LAN',
          summary:
            'Angular SSR + Signals web apps, Flutter MVVM + BLoC Offline-First mobile (-80% data), and desktop P2P virtual LANs.',
          stackSummary: 'Angular SSR · Flutter Mobile & Desktop · BLoC / MVVM · P2P LAN',
          telemetrySample:
            'p2p-lan peers=6 state="connected" cache_hit=91% data_saved=-80%',
          latencyMetric: '-80% Mobile Data',
          accent: 'cyan',
        },
      ],
    },
    metrics: {
      sectionTitle: 'Verified production impact',
      items: [
        {
          id: 'sql-speed',
          value: '+7,000%',
          label: 'Critical SQL Server query speedup (.NET)',
          accent: 'emerald',
        },
        {
          id: 'mobile-data',
          value: '-80%',
          label: 'Cellular data reduction (Flutter MVVM Offline-First)',
          accent: 'cyan',
        },
        {
          id: 'team-efficiency',
          value: '+70%',
          label: 'Team operational efficiency via Atomic Architecture',
          accent: 'violet',
        },
        {
          id: 'end-to-end',
          value: '360°',
          label: 'Web, Mobile, P2P Desktop, MCP AI & 3D',
          accent: 'cyan',
        },
      ],
    },
    home: {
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
    featuredProject: {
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
    about: {
      sectionTitle: 'Profile & Fundamentals',
      paragraphs: [
        'I started coding in C++ at age 16, building a solid grounding in memory management, performance, and systems thinking. Entered university at 17 and graduated 4 years ago.',
        'I architect complete products end to end: from high-traffic databases and Docker/Linux infra to SSR web apps, Flutter mobile/desktop, Anthropic MCP AI agents, and 2D/3D engines.',
      ],
      principlesTitle: 'Engineering Principles',
      principles: [
        'Measure before tuning using real SQL execution plans, memory, and network traces.',
        'Strict end-to-end contracts: strong typing, defensive validation, predictable state.',
        'Resilient by design: Offline-First storage, Docker isolation, and clean modularity.',
      ],
      milestones: [
        { badge: 'AGE 16', title: 'First code in C++ and memory fundamentals' },
        { badge: 'AGE 17', title: 'University admission in Software Engineering' },
        { badge: '4+ YRS', title: 'Production .NET, SQL Server, Vue, Angular & Flutter' },
        { badge: 'TODAY', title: 'Anthropic MCP servers, P2P LANs & Godot 4 3D' },
      ],
    },
    experience: {
      pageIndex: '02 / EXPERIENCE',
      pageTitle: 'Experience & Profile',
      pageSubtitle:
        'Verified outcomes across SQL tuning, agentic AI infrastructure, and cross-platform engineering.',
      detailsLabel: 'Technical achievements',
      items: [
        {
          id: 'j-software',
          company: 'J Software',
          period: '2024 – 2026',
          role: 'Senior Full-Stack & AI Systems Engineer',
          summary:
            'Extreme SQL Server query optimization in .NET (+7,000% speedup) and enterprise Anthropic MCP server architecture.',
          impactHighlight: '+7,000% SQL speedup · Anthropic MCP · .NET Enterprise',
          achievements: [
            'Developed and scaled enterprise systems using .NET and Entity Framework.',
            'Executed deep SQL Server diagnostics and query re-engineering achieving up to 7,000% speedup.',
            'Architected Anthropic (Claude) MCP servers with modular agent skills, token optimization, and JWT enterprise security.',
            'Shipped production AI chatbots powered by OpenAI and Claude models.',
          ],
          stackSummary: '.NET · Entity Framework · SQL Server · Anthropic MCP · Claude · OpenAI · JWT',
          highlightAccent: 'violet',
        },
        {
          id: 'bestmenu',
          company: 'BestMenu',
          period: '2023 (1 year)',
          role: 'Senior Front-End Engineer (Vue.js)',
          summary:
            'Workflow standardization, technical mentorship, and Atomic Architecture in Vue.js (+70% team efficiency).',
          impactHighlight: '+70% team efficiency · Atomic Architecture',
          achievements: [
            'Structured engineering workflows and led training sessions increasing team efficiency by 70%.',
            'Implemented Atomic Architecture to maximize component reuse and cut maintenance cost.',
            'Centralized global state with VueX and preventive client validation eliminating redundant requests.',
          ],
          stackSummary: 'Vue.js · VueX · Atomic Architecture · JavaScript',
          highlightAccent: 'cyan',
        },
        {
          id: 'losemex',
          company: 'Losemex',
          period: '2022',
          role: 'Lead Mobile & Backend Developer',
          summary:
            'Built a field logistics Flutter mobile app from scratch integrated with a real-time CodeIgniter REST API.',
          impactHighlight: 'End-to-End Flutter App · REST API',
          achievements: [
            'Built the Flutter field-operations app from scratch for event canopy installation and crew tracking.',
            'Co-designed and implemented the CodeIgniter REST API for real-time administrative sync.',
          ],
          stackSummary: 'Flutter · Dart · CodeIgniter · PHP · REST API',
          highlightAccent: 'emerald',
        },
        {
          id: 'micefra',
          company: 'Micefra',
          period: '2022',
          role: 'Full-Stack Web Developer',
          summary:
            'Structured investor portal delivering secure financial and operational metrics in Vue 2, PHP, and MySQL.',
          impactHighlight: 'Investor Portal Platform',
          achievements: [
            'Built a dedicated investor portal with Vue 2, PHP, and MySQL ensuring structured financial data access.',
          ],
          stackSummary: 'Vue 2 · PHP · MySQL · HTML5 · CSS3',
          highlightAccent: 'cyan',
        },
      ],
    },
    gameDev: {
      pageIndex: '03 / ENGINEERING LAB',
      pageTitle: '2D / 3D Lab',
      pageSubtitle:
        'Graphics engines, animation-track hitboxes, multiplayer netcode, and deterministic state machines.',
      filterAriaLabel: 'Filter lab projects by engine',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'godot3', label: 'Godot 3 · Online 2D' },
        { id: 'godot4', label: 'Godot 4 · 3D' },
      ],
      projects: [
        {
          id: 'sf2-clone',
          filterCategory: 'godot3',
          title: 'Online Street Fighter 2 Clone',
          year: '2021',
          statusBadge: 'MULTIPLAYER • PC & ANDROID',
          engineLabel: 'Godot Engine 3',
          stackSummary: 'Godot Engine 3 · GDScript · Multiplayer Netcode · PC & Android',
          summary:
            '2D fighting game with modular character controllers, chained combos, and cross-platform online play.',
          achievements: [
            'Modular, reusable character controller architecture scaling roster additions cleanly.',
            'Hitboxes/hurtboxes driven directly by animation tracks eliminating heavy per-frame code checks.',
            'Chained combo buffering, multiplayer networking, and cross-platform PC & Android ports.',
          ],
          telemetryPreviewTitle: 'animation-track-hitbox.gd',
          telemetryPreviewLines: [
            'track: "AnimPlayer/hadouken_active"',
            'hitbox.sync = KEYFRAME_DRIVEN // zero per-frame allocation',
            'combo_buffer.window_frames = 8',
            'netcode: authoritative_sync(PC <-> Android)',
          ],
        },
        {
          id: 'godot4-3d',
          filterCategory: 'godot4',
          title: '3D Game (Active Development)',
          year: 'Present',
          statusBadge: 'ACTIVE DEVELOPMENT • 3D',
          engineLabel: 'Godot Engine 4',
          stackSummary: 'Godot Engine 4 · 3D Architecture · GDScript / C#',
          summary:
            'Active 3D title applying animation state machines, spatial physics, modular scene architecture, and frame-time profiling.',
          achievements: [
            'AnimationTree StateMachine decoupling input buffering from skeletal transitions.',
            'Spatial physics, hierarchical collision layers, and modular scene entity composition.',
            'Continuous real-time Forward+ rendering optimization and frame-budget profiling.',
          ],
          telemetryPreviewTitle: 'scene-architecture-3d.cs',
          telemetryPreviewLines: [
            'engine: "Godot 4.x Forward+"',
            'state_machine: HierarchicalBlendTree3D',
            'physics_tick: 60Hz deterministic_step',
            'scene_composition: ModularEntityNodes',
          ],
        },
      ],
    },
    skills: {
      pageIndex: '04 / CAPABILITIES',
      pageTitle: 'Technology Stack',
      pageSubtitle: 'Production technologies and engineering disciplines organized by domain.',
      filterAriaLabel: 'Filter stack by domain',
      countLabel: 'domains',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'ai', label: 'AI & Agents' },
        { id: 'fullstack', label: 'Full-Stack' },
        { id: 'mobile', label: 'Mobile & Desktop' },
        { id: 'databases', label: 'Data & Tuning' },
        { id: 'devops', label: 'DevOps & P2P' },
        { id: 'gamedev', label: 'Game Dev' },
      ],
      categories: [
        {
          id: 'ai-agents',
          domain: 'ai',
          title: 'AI & Agentic Systems',
          badge: 'MCP · LLMs',
          skills: [
            'Anthropic MCP (Model Context Protocol)',
            'Claude AI',
            'OpenAI API',
            'Modular Agent Skills',
            'Token Consumption Optimization',
            'Production AI Chatbots',
          ],
        },
        {
          id: 'core-languages',
          domain: 'fullstack',
          title: 'Core Languages',
          badge: 'Systems & App',
          skills: ['TypeScript', 'JavaScript', 'C++', 'Dart', 'C#', 'PHP', 'GDScript'],
        },
        {
          id: 'frontend-ui',
          domain: 'fullstack',
          title: 'Frontend & UI Architecture',
          badge: 'SSR & SPA',
          skills: [
            'Angular (SSR / Signals)',
            'React',
            'Vue.js (VueX)',
            'Atomic Architecture',
            'HTML5 & Modern CSS3',
          ],
        },
        {
          id: 'backend-apis',
          domain: 'fullstack',
          title: 'Backend & Real-Time',
          badge: 'APIs & Auth',
          skills: [
            'NestJS',
            'Node.js / Express',
            '.NET',
            'Laravel / CodeIgniter',
            'WebSockets',
            'REST APIs & Firebase',
            'Enterprise JWT Security',
          ],
        },
        {
          id: 'mobile-desktop',
          domain: 'mobile',
          title: 'Mobile & Desktop',
          badge: 'Offline-First',
          skills: [
            'Flutter Android & Desktop',
            'MVVM & BLoC Architecture',
            'Offline-First Sync Patterns',
            'React Native',
          ],
        },
        {
          id: 'databases-orms',
          domain: 'databases',
          title: 'Databases & ORMs',
          badge: 'Performance Tuning',
          skills: [
            'SQL Server (Advanced Tuning)',
            'PostgreSQL & MySQL',
            'MongoDB',
            'SQLite',
            'Entity Framework & TypeORM',
          ],
        },
        {
          id: 'devops-systems',
          domain: 'devops',
          title: 'DevOps, Infra & Networking',
          badge: 'Containers & LAN',
          skills: ['Docker', 'Linux', 'DigitalOcean', 'cPanel', 'Virtual P2P Networks'],
        },
        {
          id: 'graphics-engines',
          domain: 'gamedev',
          title: 'Graphics Engines',
          badge: '2D & 3D',
          skills: ['Godot Engine 3 & 4 (GDScript / C#)', 'Multiplayer & Animation Systems'],
        },
      ],
    },
    contact: {
      pageIndex: '05 / CONTACT',
      pageTitle: 'Contact',
      pageSubtitle:
        'Open to Senior / Lead Architect roles, SQL/.NET performance audits, and Anthropic MCP engagements.',
      availabilityNote: 'Typical response under 24 business hours.',
      emailCardLabel: 'Direct email',
      copyEmailLabel: 'Copy email address',
      emailCopiedFeedback: 'Copied',
      emailCopyFailedFeedback: 'Copy failed',
      directLinksTitle: 'Links & Resume',
      linkedInLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      cvDownloadLabel: 'Download Resume (PDF)',
      form: {
        nameLabel: 'Full name',
        namePlaceholder: 'e.g. Jordan Taylor',
        nameHint: 'How you prefer to be addressed.',
        nameRequiredError: 'Error: Please enter your full name.',
        nameMinError: 'Error: Name must be at least 2 characters.',
        emailLabel: 'Email address',
        emailPlaceholder: 'jordan@company.com',
        emailHint: 'Format: name@company.com',
        emailRequiredError: 'Error: Please enter an email address.',
        emailFormatError: 'Error: Enter a valid email (name@company.com).',
        companyLabel: 'Company / Project (optional)',
        companyPlaceholder: 'e.g. Acme Labs',
        companyHint: 'Brief organization context.',
        topicLabel: 'Engagement focus',
        topics: [
          { value: 'senior-role', label: 'Senior / Principal Full-Stack or Mobile Role' },
          { value: 'ai-mcp', label: 'Agentic AI Systems / Anthropic MCP' },
          { value: 'perf-audit', label: 'SQL Server / .NET / Architecture Tuning' },
          { value: 'product-build', label: 'End-to-End Product Engineering' },
        ],
        messageLabel: 'Project or role details',
        messagePlaceholder: 'Briefly share the technical challenge, stack, or scope...',
        messageHint: 'Minimum 20 characters.',
        messageRequiredError: 'Error: Please describe your inquiry briefly.',
        messageMinError: 'Error: Please enter at least 20 characters.',
        submitLabel: 'Prepare Draft',
        submittingLabel: 'Validating...',
        successTitle: 'Draft ready to send',
        successDescription:
          'All fields validated. Open your email client with the pre-filled message or copy my email directly.',
        sendViaEmailClientLabel: 'Open in email client',
        sendAnotherLabel: 'New inquiry',
        validationSummaryPrefix: 'Please review the marked fields before continuing.',
      },
    },
    footer: {
      tagline: 'End-to-end engineering: from C++ and SQL tuning to MCP agents and P2P networks.',
      builtWith: 'Angular 22 SSR · Signals',
      backToTopLabel: 'Top',
      copyrightNote: 'All rights reserved.',
    },
  },
};
