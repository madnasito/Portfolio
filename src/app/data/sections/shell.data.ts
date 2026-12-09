import { LocalizedData, PersonalContactConfig, SiteShellContent } from '../../models/portfolio.model';

/**
 * ============================================================================
 * PERSONAL IDENTITY, CONTACT & ASSET PLACEHOLDERS
 * Replace `email` once your `madna.tech` inbox/forwarding alias is active,
 * and place the real PDF files under `public/cv/`.
 * ============================================================================
 */
export const PERSONAL_CONTACT: PersonalContactConfig = {
  brandName: 'Madna',
  fullName: 'Manuel Del Nogal',
  email: 'contact@madna.tech',
  linkedInUrl: 'https://www.linkedin.com/in/manuel-del-nogal-5900ab154',
  githubUrl: 'https://github.com/madnasito',
  cvPdfPaths: {
    es: '/cv/manuel-del-nogal-es.pdf',
    en: '/cv/manuel-del-nogal-en.pdf',
  },
} as const;

export const SITE_SHELL_DATA: LocalizedData<SiteShellContent> = {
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
    footer: {
      tagline: 'End-to-end engineering: from C++ and SQL tuning to MCP agents and P2P networks.',
      builtWith: 'Angular 22 SSR · Signals',
      backToTopLabel: 'Top',
      copyrightNote: 'All rights reserved.',
    },
  },
} as const;
