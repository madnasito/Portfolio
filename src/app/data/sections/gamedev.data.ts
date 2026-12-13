import { GameDevSectionContent, LocalizedData } from '../../models/portfolio.model';

export const GAMEDEV_DATA: LocalizedData<GameDevSectionContent> = {
  es: {
    pageIndex: '03 / LABORATORIO 2D Y 3D',
    pageTitle: 'Proyectos en Godot',
    pageSubtitle: 'Hacer videojuegos me enseñó a cuidar cada cuadro por segundo y el detalle visual.',
    filterAriaLabel: 'Filtrar por motor',
    filters: [
      { id: 'all', label: 'Todos' },
      { id: 'godot3', label: 'Godot 3 · 2D' },
      { id: 'godot4', label: 'Godot 4 · 3D' },
    ],
    projects: [
      {
        id: 'sf2-clone',
        filterCategory: 'godot3',
        title: 'Street Fighter 2 Online (Clon)',
        year: '2021',
        statusBadge: 'MULTIJUGADOR · PC Y ANDROID',
        engineLabel: 'Godot Engine 3',
        stackSummary: 'Godot 3 · GDScript · Online · PC & Android',
        summary: 'Juego de pelea 2D con personajes modulares, combos fluidos y partidas por internet.',
        achievements: [
          'Base reutilizable para agregar peleadores sin reescribir código.',
          'Golpes ligados directo a la animación para cuidar el rendimiento.',
          'Combos encadenados y versión jugable en PC y Android.',
        ],
        telemetryPreviewTitle: 'animation-track-hitbox.gd',
        telemetryPreviewLines: [
          'anim: "hadouken" -> activa hitbox en frame justo',
          'combo_window: 8 frames de margen',
          'online: sincronizado PC <-> Android',
        ],
      },
      {
        id: 'godot4-3d',
        filterCategory: 'godot4',
        title: 'Videojuego 3D (En Desarrollo)',
        year: 'Actualidad',
        statusBadge: 'EN DESARROLLO · 3D',
        engineLabel: 'Godot Engine 4',
        stackSummary: 'Godot 4 · Física 3D · GDScript / C#',
        summary: 'Proyecto actual en 3D con movimientos encadenados, física y mundos modulares.',
        achievements: [
          'Transiciones limpias entre caminar, esquivar y atacar.',
          'Escenarios armados por piezas para escalar niveles fácilmente.',
          'Ajuste gráfico constante para mantener fluidez en pantalla.',
        ],
        telemetryPreviewTitle: 'scene-architecture-3d.cs',
        telemetryPreviewLines: [
          'motor: Godot 4 Forward+',
          'movimiento: estados combinados en 3D',
          'fisica: 60 actualizaciones por segundo',
        ],
      },
    ],
  },
  en: {
    pageIndex: '03 / 2D & 3D LAB',
    pageTitle: 'Godot Projects',
    pageSubtitle: 'Building games taught me to respect every millisecond and care about feel.',
    filterAriaLabel: 'Filter by engine',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'godot3', label: 'Godot 3 · 2D' },
      { id: 'godot4', label: 'Godot 4 · 3D' },
    ],
    projects: [
      {
        id: 'sf2-clone',
        filterCategory: 'godot3',
        title: 'Street Fighter 2 Online (Clone)',
        year: '2021',
        statusBadge: 'MULTIPLAYER · PC & ANDROID',
        engineLabel: 'Godot Engine 3',
        stackSummary: 'Godot 3 · GDScript · Online · PC & Android',
        summary: '2D fighting game with modular fighters, chained combos, and online matches.',
        achievements: [
          'Reusable character controls so new fighters plug right in.',
          'Hits triggered directly on animation frames to keep CPU load light.',
          'Combo buffering and working builds for both PC and Android.',
        ],
        telemetryPreviewTitle: 'animation-track-hitbox.gd',
        telemetryPreviewLines: [
          'anim: "hadouken" -> activates hit area on frame',
          'combo_window: 8 frames grace window',
          'online: synced PC <-> Android',
        ],
      },
      {
        id: 'godot4-3d',
        filterCategory: 'godot4',
        title: '3D Game (In Development)',
        year: 'Present',
        statusBadge: 'ACTIVE · 3D',
        engineLabel: 'Godot Engine 4',
        stackSummary: 'Godot 4 · 3D Physics · GDScript / C#',
        summary: 'Current 3D title combining smooth character states, physics, and modular levels.',
        achievements: [
          'Seamless transitions across movement, dodging, and combat.',
          'Modular scene pieces built to scale larger worlds.',
          'Ongoing rendering tuning for steady frame rates.',
        ],
        telemetryPreviewTitle: 'scene-architecture-3d.cs',
        telemetryPreviewLines: [
          'engine: Godot 4 Forward+',
          'motion: blended 3D character states',
          'physics: steady 60Hz tick',
        ],
      },
    ],
  },
} as const;
