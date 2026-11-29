import { AboutContent, ExperienceSectionContent, LocalizedData } from '../../models/portfolio.model';

export const ABOUT_DATA: LocalizedData<AboutContent> = {
  es: {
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
  en: {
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
} as const;

export const EXPERIENCE_DATA: LocalizedData<ExperienceSectionContent> = {
  es: {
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
  en: {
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
} as const;
