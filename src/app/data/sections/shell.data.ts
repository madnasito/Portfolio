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
      title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Arquitecto de Software Full-Stack, Móvil e IA`,
      description:
        'Creo software rápido y útil: desde servidores con IA (Claude/MCP) y bases SQL optimizadas hasta apps móviles que ahorran datos y redes P2P.',
      jobTitle: 'Senior Full-Stack, Mobile & AI Systems Architect',
      personDescription:
        'Ingeniero y arquitecto de software con más de 4 años en producción optimizando bases de datos (+7,000%), creando asistentes de IA, apps Flutter Offline-First y videojuegos 2D/3D.',
      ogLocale: 'es_ES',
      routes: {
        home: {
          title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Arquitecto de Software`,
          description:
            'Software rápido pensado para personas: IA aplicada, optimización SQL (+7,000%), apps móviles ligeras y sistemas en tiempo real.',
        },
        projects: {
          title: `Madnolia · Proyecto Destacado — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Mi plataforma para partidas, chat en vivo, videollamadas y conexión directa entre computadoras.',
        },
        experience: {
          title: `Experiencia & Perfil — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Más de 4 años construyendo productos reales en equipo, empezando desde los 16 años en C++.',
        },
        lab: {
          title: `Proyectos 2D y 3D — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Juegos y motores en Godot 3 y 4 con multijugador online, combos y mundos 3D.',
        },
        stack: {
          title: `Herramientas y Stack — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Lenguajes, frameworks y bases de datos que uso a diario para resolver problemas reales.',
        },
        contact: {
          title: `Hablemos — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Escríbeme directo si buscas talento Senior o quieres desarrollar un proyecto completo.',
        },
      },
    },
    navbar: {
      brandSubtitle: 'Arquitecto de Software',
      primaryNavAriaLabel: 'Navegación principal',
      menuButtonLabel: 'Menú',
      openMenuLabel: 'Abrir menú',
      closeMenuLabel: 'Cerrar menú',
      languageSwitcherLabel: 'Cambiar idioma',
      ctaLabel: 'Hablemos',
      items: [
        { path: '/', label: 'Inicio' },
        { path: '/projects', label: 'Madnolia' },
        { path: '/experience', label: 'Experiencia' },
        { path: '/lab', label: 'Lab 2D/3D' },
        { path: '/stack', label: 'Stack' },
      ],
    },
    commandPalette: {
      triggerLabel: 'Atajos',
      title: 'Ir rápido a...',
      searchPlaceholder: 'Busca una página, mi correo o mi CV...',
      emptyLabel: 'No encontré nada con ese nombre.',
      closeLabel: 'Cerrar',
      actions: [
        { id: 'go-home', label: 'Ir al inicio', hint: '/', kind: 'route', target: '/' },
        { id: 'go-projects', label: 'Conocer Madnolia', hint: '/projects', kind: 'route', target: '/projects' },
        { id: 'go-experience', label: 'Mi experiencia', hint: '/experience', kind: 'route', target: '/experience' },
        { id: 'go-lab', label: 'Proyectos 2D / 3D en Godot', hint: '/lab', kind: 'route', target: '/lab' },
        { id: 'go-stack', label: 'Herramientas que domino', hint: '/stack', kind: 'route', target: '/stack' },
        { id: 'go-contact', label: 'Escribirme un mensaje', hint: '/contact', kind: 'route', target: '/contact' },
        { id: 'act-cv', label: 'Descargar mi CV (PDF)', hint: 'PDF', kind: 'download-cv' },
        { id: 'act-email', label: `Copiar mi correo (${PERSONAL_CONTACT.email})`, hint: 'Copiar', kind: 'copy-email' },
        { id: 'act-lang', label: 'Cambiar idioma (ES / EN)', hint: 'Idioma', kind: 'toggle-lang' },
        { id: 'ext-madnolia', label: 'Visitar madnolia.app', hint: '↗', kind: 'external', target: 'https://madnolia.app' },
        { id: 'ext-github', label: 'Ver mi GitHub (@madnasito)', hint: '↗', kind: 'external', target: PERSONAL_CONTACT.githubUrl },
        { id: 'ext-linkedin', label: 'Ver mi LinkedIn', hint: '↗', kind: 'external', target: PERSONAL_CONTACT.linkedInUrl },
      ],
    },
    footer: {
      tagline: 'Construyendo software claro, rápido y pensado para personas.',
      builtWith: 'Angular 22 SSR · Signals',
      backToTopLabel: 'Subir',
      copyrightNote: 'Todos los derechos reservados.',
    },
  },
  en: {
    language: 'en',
    skipToContentLabel: 'Skip to content',
    seo: {
      title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Full-Stack, Mobile & AI Software Architect`,
      description:
        'Fast, thoughtful software: practical AI assistants, optimized SQL databases (+7,000%), lightweight mobile apps, and P2P networking.',
      jobTitle: 'Senior Full-Stack, Mobile & AI Systems Architect',
      personDescription:
        'Software engineer and architect with 4+ years in production optimizing databases (+7,000%), shipping AI tools, Offline-First Flutter apps, and 2D/3D games.',
      ogLocale: 'en_US',
      routes: {
        home: {
          title: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName} — Software Architect`,
          description:
            'Fast software built for real people: applied AI, SQL optimization (+7,000%), lightweight mobile apps, and real-time systems.',
        },
        projects: {
          title: `Madnolia · Featured Work — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'My platform for competitive gaming, live chat, video calls, and direct computer-to-computer play.',
        },
        experience: {
          title: `Experience & Profile — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            '4+ years building real-world software with teams, starting with C++ at age 16.',
        },
        lab: {
          title: `2D & 3D Projects — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Games and engines in Godot 3 & 4 featuring online multiplayer, combos, and 3D scenes.',
        },
        stack: {
          title: `Toolkit & Stack — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Languages, frameworks, and databases I use daily to solve real problems.',
        },
        contact: {
          title: `Let’s talk — ${PERSONAL_CONTACT.brandName} (${PERSONAL_CONTACT.fullName})`,
          description:
            'Reach out directly for Senior roles or end-to-end product development.',
        },
      },
    },
    navbar: {
      brandSubtitle: 'Software Architect',
      primaryNavAriaLabel: 'Primary navigation',
      menuButtonLabel: 'Menu',
      openMenuLabel: 'Open menu',
      closeMenuLabel: 'Close menu',
      languageSwitcherLabel: 'Switch language',
      ctaLabel: 'Let’s talk',
      items: [
        { path: '/', label: 'Home' },
        { path: '/projects', label: 'Madnolia' },
        { path: '/experience', label: 'Experience' },
        { path: '/lab', label: '2D/3D Lab' },
        { path: '/stack', label: 'Stack' },
      ],
    },
    commandPalette: {
      triggerLabel: 'Shortcuts',
      title: 'Quick jump to...',
      searchPlaceholder: 'Find a page, my email, or my resume...',
      emptyLabel: 'Nothing matched that search.',
      closeLabel: 'Close',
      actions: [
        { id: 'go-home', label: 'Go Home', hint: '/', kind: 'route', target: '/' },
        { id: 'go-projects', label: 'Explore Madnolia', hint: '/projects', kind: 'route', target: '/projects' },
        { id: 'go-experience', label: 'My experience', hint: '/experience', kind: 'route', target: '/experience' },
        { id: 'go-lab', label: '2D / 3D Godot projects', hint: '/lab', kind: 'route', target: '/lab' },
        { id: 'go-stack', label: 'Tools & stack I use', hint: '/stack', kind: 'route', target: '/stack' },
        { id: 'go-contact', label: 'Send me a message', hint: '/contact', kind: 'route', target: '/contact' },
        { id: 'act-cv', label: 'Download my Resume (PDF)', hint: 'PDF', kind: 'download-cv' },
        { id: 'act-email', label: `Copy email (${PERSONAL_CONTACT.email})`, hint: 'Copy', kind: 'copy-email' },
        { id: 'act-lang', label: 'Switch language (ES / EN)', hint: 'Lang', kind: 'toggle-lang' },
        { id: 'ext-madnolia', label: 'Visit madnolia.app', hint: '↗', kind: 'external', target: 'https://madnolia.app' },
        { id: 'ext-github', label: 'GitHub (@madnasito)', hint: '↗', kind: 'external', target: PERSONAL_CONTACT.githubUrl },
        { id: 'ext-linkedin', label: 'LinkedIn', hint: '↗', kind: 'external', target: PERSONAL_CONTACT.linkedInUrl },
      ],
    },
    footer: {
      tagline: 'Building clear, fast software designed for real people.',
      builtWith: 'Angular 22 SSR · Signals',
      backToTopLabel: 'Top',
      copyrightNote: 'All rights reserved.',
    },
  },
} as const;
