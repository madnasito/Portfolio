import { AboutContent, ExperienceSectionContent, LocalizedData } from '../../models/portfolio.model';

export const ABOUT_DATA: LocalizedData<AboutContent> = {
  es: {
    sectionTitle: 'Sobre mí',
    paragraphs: [
      'Empecé a programar en C++ a los 16 años por curiosidad de entender cómo funciona el software por dentro. Entré a la universidad a los 17 y llevo más de 4 años creando productos reales.',
    ],
    principlesTitle: 'Mi forma de trabajar',
    principles: [
      'Primero mido dónde está el problema real antes de tocar el código.',
      'Mantengo las cosas claras para que todo el equipo avance sin miedo a romper nada.',
      'Pienso siempre en quien usa el producto: que sea rápido y no consuma de más.',
    ],
    milestones: [
      { badge: '16 AÑOS', title: 'Mis primeras líneas en C++' },
      { badge: '17 AÑOS', title: 'Carrera de Ingeniería de Software' },
      { badge: '4+ AÑOS', title: 'Productos reales en web, móvil y backend' },
      { badge: 'HOY', title: 'Agentes IA, redes P2P y juegos 3D' },
    ],
  },
  en: {
    sectionTitle: 'About me',
    paragraphs: [
      'I started writing C++ at 16 because I wanted to understand how software works under the hood. Entered university at 17 and spent 4+ years shipping real products.',
    ],
    principlesTitle: 'How I work',
    principles: [
      'Measure where the real bottleneck lives before changing code.',
      'Keep architecture clean so teammates move fast with confidence.',
      'Design for end users first: snappy screens and lean data usage.',
    ],
    milestones: [
      { badge: 'AGE 16', title: 'First code written in C++' },
      { badge: 'AGE 17', title: 'Software Engineering at university' },
      { badge: '4+ YRS', title: 'Production web, mobile & servers' },
      { badge: 'TODAY', title: 'AI agents, P2P & 3D game dev' },
    ],
  },
} as const;

export const EXPERIENCE_DATA: LocalizedData<ExperienceSectionContent> = {
  es: {
    pageIndex: '02 / TRAYECTORIA',
    pageTitle: 'Experiencia',
    pageSubtitle: 'Empresas donde ayudé a acelerar sistemas, ordenar equipos y lanzar productos.',
    detailsLabel: 'Qué logré aquí',
    items: [
      {
        id: 'j-software',
        company: 'J Software',
        period: '2024 – 2026',
        role: 'Senior Full-Stack & AI Systems Engineer',
        summary: 'Aceleré reportes críticos en SQL Server (+7,000%) y construí asistentes IA seguros.',
        impactHighlight: '+7,000% SQL · Claude MCP',
        achievements: [
          'Desarrollé y escalé sistemas empresariales en .NET y Entity Framework.',
          'Optimicé consultas muy lentas en SQL Server haciéndolas hasta 7,000% más rápidas.',
          'Creé servidores MCP con Claude cuidando el consumo de tokens y acceso con JWT.',
          'Integré chatbots útiles en producción usando OpenAI y Claude.',
        ],
        stackSummary: '.NET · EF · SQL Server · Anthropic MCP · Claude · OpenAI · JWT',
        highlightAccent: 'violet',
      },
      {
        id: 'bestmenu',
        company: 'BestMenu',
        period: '2023',
        role: 'Senior Front-End Engineer (Vue.js)',
        summary: 'Ordené el flujo de trabajo y la arquitectura frontend (+70% productividad).',
        impactHighlight: '+70% Eficiencia · Vue.js',
        achievements: [
          'Capacité al equipo y ordené procesos, subiendo en 70% la velocidad de entrega.',
          'Organicé componentes reutilizables (Arquitectura Atómica) reduciendo fallos.',
          'Centralicé el estado con VueX y validé antes de llamar al servidor para evitar carga extra.',
        ],
        stackSummary: 'Vue.js · VueX · Arquitectura Atómica · JS',
        highlightAccent: 'cyan',
      },
      {
        id: 'losemex',
        company: 'Losemex',
        period: '2022',
        role: 'Lead Mobile & Backend Developer',
        summary: 'Creé desde cero la app móvil en Flutter para coordinar equipos en campo.',
        impactHighlight: 'App Flutter · API REST',
        achievements: [
          'Construí la aplicación completa en Flutter para organizar montajes de eventos y personal.',
          'Participé en la API REST en CodeIgniter para mantener todo sincronizado en tiempo real.',
        ],
        stackSummary: 'Flutter · Dart · CodeIgniter · PHP',
        highlightAccent: 'emerald',
      },
      {
        id: 'micefra',
        company: 'Micefra',
        period: '2022',
        role: 'Full-Stack Web Developer',
        summary: 'Desarrollé un portal web claro y seguro para inversionistas.',
        impactHighlight: 'Portal Inversionistas',
        achievements: [
          'Construí con Vue 2, PHP y MySQL un panel ordenado para consultar cifras financieras al día.',
        ],
        stackSummary: 'Vue 2 · PHP · MySQL',
        highlightAccent: 'cyan',
      },
    ],
  },
  en: {
    pageIndex: '02 / EXPERIENCE',
    pageTitle: 'Experience',
    pageSubtitle: 'Teams where I sped up systems, mentored developers, and launched real apps.',
    detailsLabel: 'What I achieved',
    items: [
      {
        id: 'j-software',
        company: 'J Software',
        period: '2024 – 2026',
        role: 'Senior Full-Stack & AI Systems Engineer',
        summary: 'Sped up SQL Server reporting (+7,000%) and built secure AI assistants.',
        impactHighlight: '+7,000% SQL · Claude MCP',
        achievements: [
          'Built and scaled enterprise products with .NET and Entity Framework.',
          'Rewrote sluggish SQL Server queries to run up to 7,000% faster.',
          'Designed Claude MCP servers optimizing token spend and securing endpoints with JWT.',
          'Shipped production chatbots powered by OpenAI and Claude.',
        ],
        stackSummary: '.NET · EF · SQL Server · Anthropic MCP · Claude · OpenAI · JWT',
        highlightAccent: 'violet',
      },
      {
        id: 'bestmenu',
        company: 'BestMenu',
        period: '2023',
        role: 'Senior Front-End Engineer (Vue.js)',
        summary: 'Structured workflows and frontend architecture (+70% team output).',
        impactHighlight: '+70% Output · Vue.js',
        achievements: [
          'Trained developers and improved daily workflows, lifting team output by 70%.',
          'Introduced reusable UI building blocks (Atomic Architecture) cutting maintenance bugs.',
          'Unified app state in VueX and stopped duplicate API calls on the client.',
        ],
        stackSummary: 'Vue.js · VueX · Atomic Architecture · JS',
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
          'Created the Flutter mobile app from zero to coordinate event installations and staff.',
          'Co-built the CodeIgniter REST API keeping field updates synced with admin.',
        ],
        stackSummary: 'Flutter · Dart · CodeIgniter · PHP',
        highlightAccent: 'emerald',
      },
      {
        id: 'micefra',
        company: 'Micefra',
        period: '2022',
        role: 'Full-Stack Web Developer',
        summary: 'Built a clear, secure web portal for company investors.',
        impactHighlight: 'Investor Portal',
        achievements: [
          'Developed an investor dashboard in Vue 2, PHP, and MySQL for transparent financial reporting.',
        ],
        stackSummary: 'Vue 2 · PHP · MySQL',
        highlightAccent: 'cyan',
      },
    ],
  },
} as const;
