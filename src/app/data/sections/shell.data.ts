import { LocalizedData, PersonalContactConfig, SiteShellContent } from '../../models/portfolio.model';

/**
 * ============================================================================
 * PERSONAL IDENTITY, CONTACT & ASSETS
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
    skipToContentLabel: 'Saltar al contenido',
    seo: {
      title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Senior Full-Stack, Mobile & AI Systems Architect`,
      description:
        'Portafolio de ingeniería: IA agéntica (Anthropic MCP), SQL Server (+7,000%), Flutter Offline-First (-80% datos), redes P2P, NestJS, .NET y Angular SSR.',
      jobTitle: 'Senior Full-Stack, Mobile & AI Systems Architect',
      personDescription:
        'Arquitecto Full-Stack, Móvil e IA especializado en servidores Anthropic MCP, tuning SQL Server (+7,000%), Flutter Offline-First, redes P2P y Godot 2D/3D.',
      ogLocale: 'es_ES',
      routes: {
        home: {
          title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Senior Software Architect`,
          description:
            'Sistemas de alto rendimiento, IA agéntica (Anthropic MCP), SQL Server (+7,000%), Flutter Offline-First y redes P2P.',
        },
        projects: {
          title: `Madnolia · Caso de Estudio — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Ecosistema en producción: NestJS, MongoDB, WebSockets, Flutter Offline-First (-80% datos) y red LAN virtual P2P.',
        },
        experience: {
          title: `Experiencia & Perfil — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            '4+ años en producción: .NET, SQL Server (+7,000%), Anthropic MCP, Vue.js, Flutter y base C++ desde los 16 años.',
        },
        lab: {
          title: `Lab 2D/3D — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Godot 3 y 4: hitboxes por animación, netcode multiplayer y arquitectura 3D.',
        },
        stack: {
          title: `Stack — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Anthropic MCP, TypeScript, .NET, NestJS, Angular, Flutter, SQL Server, MongoDB, Docker y Godot.',
        },
        contact: {
          title: `Contacto — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Contacto directo para roles Senior/Architect, optimización SQL/.NET y desarrollo end-to-end.',
        },
      },
    },
    navbar: {
      brandSubtitle: 'Systems Architect',
      primaryNavAriaLabel: 'Navegación principal',
      menuButtonLabel: 'Menú',
      openMenuLabel: 'Abrir menú',
      closeMenuLabel: 'Cerrar menú',
      languageSwitcherLabel: 'Selector de idioma',
      ctaLabel: 'Contactar',
      items: [
        { path: '/', label: 'Inicio' },
        { path: '/projects', label: 'Madnolia' },
        { path: '/experience', label: 'Experiencia' },
        { path: '/lab', label: 'Lab' },
        { path: '/stack', label: 'Stack' },
      ],
    },
    commandPalette: {
      triggerLabel: 'Comandos',
      title: 'Paleta de comandos',
      searchPlaceholder: 'Ir a ruta, copiar email, descargar CV...',
      emptyLabel: 'Sin coincidencias.',
      closeLabel: 'Cerrar',
      actions: [
        { id: 'go-home', label: 'Inicio', hint: '/', kind: 'route', target: '/' },
        { id: 'go-projects', label: 'Madnolia · Arquitectura', hint: '/projects', kind: 'route', target: '/projects' },
        { id: 'go-experience', label: 'Experiencia & Trayectoria', hint: '/experience', kind: 'route', target: '/experience' },
        { id: 'go-lab', label: 'Lab 2D / 3D (Godot)', hint: '/lab', kind: 'route', target: '/lab' },
        { id: 'go-stack', label: 'Stack Tecnológico', hint: '/stack', kind: 'route', target: '/stack' },
        { id: 'go-contact', label: 'Contacto', hint: '/contact', kind: 'route', target: '/contact' },
        { id: 'act-cv', label: 'Descargar CV (PDF)', hint: 'PDF', kind: 'download-cv' },
        { id: 'act-email', label: `Copiar email (${PERSONAL_CONTACT.email})`, hint: 'Clip', kind: 'copy-email' },
        { id: 'act-lang', label: 'Cambiar idioma (ES / EN)', hint: 'i18n', kind: 'toggle-lang' },
        { id: 'ext-madnolia', label: 'Abrir madnolia.app', hint: '↗', kind: 'external', target: 'https://madnolia.app' },
        { id: 'ext-github', label: 'GitHub (@madnasito)', hint: '↗', kind: 'external', target: PERSONAL_CONTACT.githubUrl },
        { id: 'ext-linkedin', label: 'LinkedIn', hint: '↗', kind: 'external', target: PERSONAL_CONTACT.linkedInUrl },
      ],
    },
    footer: {
      tagline: 'De C++ y tuning SQL a agentes MCP y redes P2P.',
      builtWith: 'Angular 22 SSR · Signals',
      backToTopLabel: 'Subir',
      copyrightNote: 'Todos los derechos reservados.',
    },
  },
  en: {
    language: 'en',
    skipToContentLabel: 'Skip to content',
    seo: {
      title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Senior Full-Stack, Mobile & AI Systems Architect`,
      description:
        'Engineering portfolio: Agentic AI (Anthropic MCP), SQL Server (+7,000%), Flutter Offline-First (-80% data), P2P LANs, NestJS, .NET, and Angular SSR.',
      jobTitle: 'Senior Full-Stack, Mobile & AI Systems Architect',
      personDescription:
        'Senior Full-Stack, Mobile & AI Systems Architect focused on Anthropic MCP servers, extreme SQL Server tuning, Offline-First Flutter apps, P2P networking, and Godot 2D/3D.',
      ogLocale: 'en_US',
      routes: {
        home: {
          title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Senior Software Architect`,
          description:
            'High-performance systems, agentic AI (Anthropic MCP), SQL Server (+7,000%), Offline-First Flutter, and P2P software.',
        },
        projects: {
          title: `Madnolia Case Study — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Production ecosystem: NestJS, MongoDB, WebSockets, Offline-First Flutter (-80% mobile data), and P2P virtual LAN.',
        },
        experience: {
          title: `Experience & Profile — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            '4+ years in production: .NET, SQL Server (+7,000%), Anthropic MCP, Vue.js, Flutter, C++ since age 16.',
        },
        lab: {
          title: `2D/3D Lab — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Godot 3 & 4: animation-track hitboxes, multiplayer netcode, and modular 3D architecture.',
        },
        stack: {
          title: `Tech Stack — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Anthropic MCP, TypeScript, .NET, NestJS, Angular, Flutter, SQL Server, MongoDB, Docker, and Godot.',
        },
        contact: {
          title: `Contact — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Direct contact for Senior/Architect roles and end-to-end engineering.',
        },
      },
    },
    navbar: {
      brandSubtitle: 'Systems Architect',
      primaryNavAriaLabel: 'Primary navigation',
      menuButtonLabel: 'Menu',
      openMenuLabel: 'Open menu',
      closeMenuLabel: 'Close menu',
      languageSwitcherLabel: 'Language selector',
      ctaLabel: 'Contact',
      items: [
        { path: '/', label: 'Home' },
        { path: '/projects', label: 'Madnolia' },
        { path: '/experience', label: 'Experience' },
        { path: '/lab', label: 'Lab' },
        { path: '/stack', label: 'Stack' },
      ],
    },
    commandPalette: {
      triggerLabel: 'Commands',
      title: 'Command Palette',
      searchPlaceholder: 'Jump to page, copy email, download resume...',
      emptyLabel: 'No matches.',
      closeLabel: 'Close',
      actions: [
        { id: 'go-home', label: 'Home', hint: '/', kind: 'route', target: '/' },
        { id: 'go-projects', label: 'Madnolia · Architecture', hint: '/projects', kind: 'route', target: '/projects' },
        { id: 'go-experience', label: 'Experience & Track', hint: '/experience', kind: 'route', target: '/experience' },
        { id: 'go-lab', label: '2D / 3D Lab (Godot)', hint: '/lab', kind: 'route', target: '/lab' },
        { id: 'go-stack', label: 'Tech Stack Matrix', hint: '/stack', kind: 'route', target: '/stack' },
        { id: 'go-contact', label: 'Contact', hint: '/contact', kind: 'route', target: '/contact' },
        { id: 'act-cv', label: 'Download Resume (PDF)', hint: 'PDF', kind: 'download-cv' },
        { id: 'act-email', label: `Copy email (${PERSONAL_CONTACT.email})`, hint: 'Clip', kind: 'copy-email' },
        { id: 'act-lang', label: 'Switch language (ES / EN)', hint: 'i18n', kind: 'toggle-lang' },
        { id: 'ext-madnolia', label: 'Visit madnolia.app', hint: '↗', kind: 'external', target: 'https://madnolia.app' },
        { id: 'ext-github', label: 'GitHub (@madnasito)', hint: '↗', kind: 'external', target: PERSONAL_CONTACT.githubUrl },
        { id: 'ext-linkedin', label: 'LinkedIn', hint: '↗', kind: 'external', target: PERSONAL_CONTACT.linkedInUrl },
      ],
    },
    footer: {
      tagline: 'From C++ and SQL tuning to MCP agents and P2P networks.',
      builtWith: 'Angular 22 SSR · Signals',
      backToTopLabel: 'Top',
      copyrightNote: 'All rights reserved.',
    },
  },
} as const;
