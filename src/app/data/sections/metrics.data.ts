import { LocalizedData, MetricsSectionContent } from '../../models/portfolio.model';

export const METRICS_DATA: LocalizedData<MetricsSectionContent> = {
  es: {
    sectionTitle: 'Impacto medido en producción',
    items: [
      {
        id: 'sql-speed',
        value: '+7,000%',
        label: 'Velocidad en consultas críticas SQL Server (.NET)',
        accent: 'emerald',
      },
      {
        id: 'mobile-data',
        value: '-80%',
        label: 'Consumo de datos móviles (Flutter MVVM Offline-First)',
        accent: 'cyan',
      },
      {
        id: 'team-efficiency',
        value: '+70%',
        label: 'Eficiencia operativa con Arquitectura Atómica',
        accent: 'violet',
      },
      {
        id: 'end-to-end',
        value: '360°',
        label: 'Web, Móvil, Escritorio P2P, IA MCP y 3D',
        accent: 'cyan',
      },
    ],
  },
  en: {
    sectionTitle: 'Verified production impact',
    items: [
      {
        id: 'sql-speed',
        value: '+7,000%',
        label: 'Critical SQL Server query speedup (.NET)',
        accent: 'emerald',
      },
      {
        id: 'mobile-data',
        value: '-80%',
        label: 'Cellular data reduction (Flutter MVVM Offline-First)',
        accent: 'cyan',
      },
      {
        id: 'team-efficiency',
        value: '+70%',
        label: 'Team operational efficiency via Atomic Architecture',
        accent: 'violet',
      },
      {
        id: 'end-to-end',
        value: '360°',
        label: 'Web, Mobile, P2P Desktop, MCP AI & 3D',
        accent: 'cyan',
      },
    ],
  },
} as const;
