import { HeroContent, LocalizedData } from '../../models/portfolio.model';

export const HERO_DATA: LocalizedData<HeroContent> = {
  es: {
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
  en: {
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
} as const;
