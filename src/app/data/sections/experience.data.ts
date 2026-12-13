import { AboutContent, ExperienceSectionContent, LocalizedData } from '../../models/portfolio.model';

export const ABOUT_DATA: LocalizedData<AboutContent> = {
  es: {
    sectionTitle: 'Origen & Criterio',
    paragraphs: [
      'Código en C++ desde los 16 años, universidad a los 17 y +4 años entregando software crítico en producción.',
    ],
    principlesTitle: 'Principios',
    principles: [
      'Medir SQL, red y memoria antes de optimizar.',
      'Contratos tipados de extremo a extremo.',
      'Resiliencia Offline-First y Docker.',
    ],
    milestones: [
      { badge: '16 AÑOS', title: 'C++ y gestión de memoria' },
      { badge: '17 AÑOS', title: 'Ingeniería de Software' },
      { badge: '4+ AÑOS', title: '.NET · SQL · Vue · Flutter' },
      { badge: 'HOY', title: 'Anthropic MCP · P2P · Godot 4' },
    ],
  },
  en: {
    sectionTitle: 'Origin & Principles',
    paragraphs: [
      'Coding in C++ since 16, university at 17, and 4+ years shipping production systems.',
    ],
    principlesTitle: 'Principles',
    principles: [
      'Profile SQL, memory & network before tuning.',
      'Strict typed contracts end to end.',
      'Offline-First & Docker resilience.',
    ],
    milestones: [
      { badge: 'AGE 16', title: 'C++ & memory fundamentals' },
      { badge: 'AGE 17', title: 'Software Engineering degree' },
      { badge: '4+ YRS', title: '.NET · SQL · Vue · Flutter' },
      { badge: 'TODAY', title: 'Anthropic MCP · P2P · Godot 4' },
    ],
  },
} as const;

export const EXPERIENCE_DATA: LocalizedData<ExperienceSectionContent> = {
  es: {
    pageIndex: '02 / TRAYECTORIA',
    pageTitle: 'Experiencia',
    pageSubtitle: '4+ años optimizando backends, agentes IA y apps multiplataforma.',
    detailsLabel: 'Detalles técnicos',
    items: [
      {
        id: 'j-software',
        company: 'J Software',
        period: '2024 – 2026',
        role: 'Senior Full-Stack & AI Systems Engineer',
        summary: 'Tuning SQL Server (+7,000% velocidad) y servidores Anthropic MCP seguros con JWT.',
        impactHighlight: '+7,000% SQL · Anthropic MCP',
        achievements: [
          'Sistemas empresariales multi-tecnología con .NET y Entity Framework.',
          'Consultas SQL Server optimizadas hasta +7,000% en tiempo de respuesta.',
          'Servidores Anthropic MCP con skills, ahorro de tokens y JWT.',
          'Chatbots en producción con OpenAI y Claude.',
        ],
        stackSummary: '.NET · EF · SQL Server · Anthropic MCP · Claude · OpenAI · JWT',
        highlightAccent: 'violet',
      },
      {
        id: 'bestmenu',
        company: 'BestMenu',
        period: '2023',
        role: 'Senior Front-End Engineer (Vue.js)',
        summary: 'Arquitectura Atómica en Vue.js y capacitación técnica (+70% eficiencia).',
        impactHighlight: '+70% Eficiencia · Atómica',
        achievements: [
          'Capacitación y flujos de trabajo (+70% eficiencia operativa).',
          'Arquitectura Atómica reutilizable y menor costo de mantenimiento.',
          'VueX + validación preventiva eliminando requests redundantes.',
        ],
        stackSummary: 'Vue.js · VueX · Arquitectura Atómica · JS',
        highlightAccent: 'cyan',
      },
      {
        id: 'losemex',
        company: 'Losemex',
        period: '2022',
        role: 'Lead Mobile & Backend Developer',
        summary: 'App logística en Flutter desde cero conectada a API REST CodeIgniter.',
        impactHighlight: 'Flutter End-to-End · REST',
        achievements: [
          'App móvil Flutter completa para instalación de eventos y cuadrillas.',
          'Diseño conjunto de API REST en CodeIgniter en tiempo real.',
        ],
        stackSummary: 'Flutter · Dart · CodeIgniter · PHP',
        highlightAccent: 'emerald',
      },
      {
        id: 'micefra',
        company: 'Micefra',
        period: '2022',
        role: 'Full-Stack Web Developer',
        summary: 'Portal financiero y operativo para inversionistas en Vue 2, PHP y MySQL.',
        impactHighlight: 'Portal Inversionistas',
        achievements: [
          'Portal web estructurado con acceso seguro a reportes financieros.',
        ],
        stackSummary: 'Vue 2 · PHP · MySQL',
        highlightAccent: 'cyan',
      },
    ],
  },
  en: {
    pageIndex: '02 / EXPERIENCE',
    pageTitle: 'Experience',
    pageSubtitle: '4+ years tuning backends, AI agents, and cross-platform apps.',
    detailsLabel: 'Technical details',
    items: [
      {
        id: 'j-software',
        company: 'J Software',
        period: '2024 – 2026',
        role: 'Senior Full-Stack & AI Systems Engineer',
        summary: 'SQL Server tuning (+7,000% speedup) & JWT-hardened Anthropic MCP servers.',
        impactHighlight: '+7,000% SQL · Anthropic MCP',
        achievements: [
          'Enterprise multi-tech systems using .NET & Entity Framework.',
          'SQL Server query re-engineering up to +7,000% faster.',
          'Anthropic MCP servers with modular skills, token savings & JWT.',
          'Production chatbots powered by OpenAI & Claude.',
        ],
        stackSummary: '.NET · EF · SQL Server · Anthropic MCP · Claude · OpenAI · JWT',
        highlightAccent: 'violet',
      },
      {
        id: 'bestmenu',
        company: 'BestMenu',
        period: '2023',
        role: 'Senior Front-End Engineer (Vue.js)',
        summary: 'Atomic Architecture in Vue.js and team training (+70% efficiency).',
        impactHighlight: '+70% Efficiency · Atomic',
        achievements: [
          'Structured workflows & training (+70% team operational efficiency).',
          'Reusable Atomic Architecture cutting maintenance overhead.',
          'Centralized VueX state + preventive validation.',
        ],
        stackSummary: 'Vue.js · VueX · Atomic Architecture · JS',
        highlightAccent: 'cyan',
      },
      {
        id: 'losemex',
        company: 'Losemex',
        period: '2022',
        role: 'Lead Mobile & Backend Developer',
        summary: 'Logistics Flutter app from scratch synced with a CodeIgniter REST API.',
        impactHighlight: 'End-to-End Flutter · REST',
        achievements: [
          'Built field-operations Flutter app from scratch for event logistics.',
          'Co-designed real-time CodeIgniter REST API synchronization.',
        ],
        stackSummary: 'Flutter · Dart · CodeIgniter · PHP',
        highlightAccent: 'emerald',
      },
      {
        id: 'micefra',
        company: 'Micefra',
        period: '2022',
        role: 'Full-Stack Web Developer',
        summary: 'Financial & operations investor portal using Vue 2, PHP, and MySQL.',
        impactHighlight: 'Investor Portal',
        achievements: [
          'Structured investor web portal for secure financial metrics.',
        ],
        stackSummary: 'Vue 2 · PHP · MySQL',
        highlightAccent: 'cyan',
      },
    ],
  },
} as const;
