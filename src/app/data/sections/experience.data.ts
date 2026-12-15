import { AboutContent, ExperienceSectionContent, LocalizedData } from '../../models/portfolio.model';

export const ABOUT_DATA: LocalizedData<AboutContent> = {
  es: {
    sectionTitle: 'Sobre mí',
    paragraphs: [
      'Programo en C++ desde los 16 años y llevo 4+ años creando software en producción.',
    ],
    principlesTitle: 'Cómo trabajo',
    principles: [
      'Mido primero antes de optimizar',
      'Código claro para todo el equipo',
      'Velocidad y bajo consumo de datos',
    ],
    milestones: [
      { badge: '16 AÑOS', title: 'Primeros proyectos en C++' },
      { badge: '17 AÑOS', title: 'Ingeniería de Software' },
      { badge: '4+ AÑOS', title: 'Web, móvil y servidores en producción' },
      { badge: 'HOY', title: 'IA con MCP, P2P y juegos 3D' },
    ],
  },
  en: {
    sectionTitle: 'About me',
    paragraphs: [
      'Writing code since 16 (C++) with 4+ years building software in production.',
    ],
    principlesTitle: 'How I work',
    principles: [
      'Measure before optimizing',
      'Clean code teams move fast on',
      'Fast screens and low data usage',
    ],
    milestones: [
      { badge: 'AGE 16', title: 'First code in C++' },
      { badge: 'AGE 17', title: 'Software Engineering degree' },
      { badge: '4+ YRS', title: 'Production web, mobile & APIs' },
      { badge: 'TODAY', title: 'MCP AI, P2P & 3D game dev' },
    ],
  },
} as const;

export const EXPERIENCE_DATA: LocalizedData<ExperienceSectionContent> = {
  es: {
    pageIndex: '02 / TRAYECTORIA',
    pageTitle: 'Experiencia',
    pageSubtitle: 'Equipos y proyectos reales de los últimos años.',
    detailsLabel: 'Logros clave',
    items: [
      {
        id: 'j-software',
        company: 'J Software',
        period: '2024 – 2026',
        role: 'Senior Full-Stack & AI Systems Engineer',
        summary: 'Consultas SQL +7,000% más rápidas e IA segura en producción.',
        impactHighlight: '+7,000% SQL · Claude MCP',
        achievements: [
          'Sistemas empresariales con .NET y Entity Framework.',
          'Consultas SQL Server hasta 7,000% más rápidas.',
          'Servidores MCP con Claude, ahorro de tokens y JWT.',
          'Chatbots en vivo con OpenAI y Claude.',
        ],
        stackSummary: '.NET · EF · SQL Server · Claude MCP · OpenAI · JWT',
        highlightAccent: 'violet',
      },
      {
        id: 'bestmenu',
        company: 'BestMenu',
        period: '2023',
        role: 'Senior Front-End Engineer (Vue.js)',
        summary: 'Flujos claros y Arquitectura Atómica (+70% velocidad de equipo).',
        impactHighlight: '+70% Eficiencia · Vue.js',
        achievements: [
          'Capacitación técnica subiendo 70% la productividad.',
          'Componentes atómicos reutilizables en Vue.js.',
          'Estado centralizado en VueX y validación previa.',
        ],
        stackSummary: 'Vue.js · VueX · Arquitectura Atómica',
        highlightAccent: 'cyan',
      },
      {
        id: 'losemex',
        company: 'Losemex',
        period: '2022',
        role: 'Lead Mobile & Backend Developer',
        summary: 'App móvil en Flutter desde cero para logística de eventos.',
        impactHighlight: 'App Flutter · API REST',
        achievements: [
          'App completa en Flutter para personal en campo.',
          'API REST en CodeIgniter sincronizada al instante.',
        ],
        stackSummary: 'Flutter · Dart · CodeIgniter · PHP',
        highlightAccent: 'emerald',
      },
      {
        id: 'micefra',
        company: 'Micefra',
        period: '2022',
        role: 'Full-Stack Web Developer',
        summary: 'Portal financiero claro y seguro para inversionistas.',
        impactHighlight: 'Portal Web',
        achievements: [
          'Panel financiero con Vue 2, PHP y MySQL.',
        ],
        stackSummary: 'Vue 2 · PHP · MySQL',
        highlightAccent: 'cyan',
      },
    ],
  },
  en: {
    pageIndex: '02 / EXPERIENCE',
    pageTitle: 'Experience',
    pageSubtitle: 'Teams and production products from recent years.',
    detailsLabel: 'Key highlights',
    items: [
      {
        id: 'j-software',
        company: 'J Software',
        period: '2024 – 2026',
        role: 'Senior Full-Stack & AI Systems Engineer',
        summary: '7,000% faster SQL queries and secure AI assistants.',
        impactHighlight: '+7,000% SQL · Claude MCP',
        achievements: [
          'Enterprise web apps built with .NET and Entity Framework.',
          'Tuned critical SQL Server queries up to 7,000% faster.',
          'Claude MCP servers with lower token cost and JWT security.',
          'Live production chatbots using OpenAI and Claude.',
        ],
        stackSummary: '.NET · EF · SQL Server · Claude MCP · OpenAI · JWT',
        highlightAccent: 'violet',
      },
      {
        id: 'bestmenu',
        company: 'BestMenu',
        period: '2023',
        role: 'Senior Front-End Engineer (Vue.js)',
        summary: 'Atomic Architecture & cleaner workflows (+70% team output).',
        impactHighlight: '+70% Output · Vue.js',
        achievements: [
          'Mentored teammates and boosted delivery speed by 70%.',
          'Reusable Atomic UI components cutting bug fixes.',
          'Unified VueX state with client checks cutting wasted requests.',
        ],
        stackSummary: 'Vue.js · VueX · Atomic Architecture',
        highlightAccent: 'cyan',
      },
      {
        id: 'losemex',
        company: 'Losemex',
        period: '2022',
        role: 'Lead Mobile & Backend Developer',
        summary: 'Built a Flutter mobile app from scratch for event field crews.',
        impactHighlight: 'Flutter App · REST API',
        achievements: [
          'Full Flutter app for managing installations and field staff.',
          'CodeIgniter REST API syncing field jobs with admin.',
        ],
        stackSummary: 'Flutter · Dart · CodeIgniter · PHP',
        highlightAccent: 'emerald',
      },
      {
        id: 'micefra',
        company: 'Micefra',
        period: '2022',
        role: 'Full-Stack Web Developer',
        summary: 'Clean, secure web dashboard built for investors.',
        impactHighlight: 'Investor Portal',
        achievements: [
          'Built the financial investor dashboard in Vue 2, PHP & MySQL.',
        ],
        stackSummary: 'Vue 2 · PHP · MySQL',
        highlightAccent: 'cyan',
      },
    ],
  },
} as const;
