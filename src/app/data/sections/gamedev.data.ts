import { GameDevSectionContent, LocalizedData } from '../../models/portfolio.model';

export const GAMEDEV_DATA: LocalizedData<GameDevSectionContent> = {
  es: {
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
  en: {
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
} as const;
