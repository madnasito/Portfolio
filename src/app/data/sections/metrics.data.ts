import { LocalizedData, MetricsSectionContent } from '../../models/portfolio.model';

export const METRICS_DATA: LocalizedData<MetricsSectionContent> = {
  es: {
    sectionTitle: 'Métricas de impacto',
    items: [
      { id: 'sql-speed', value: '+7,000%', label: 'Velocidad SQL Server', accent: 'emerald' },
      { id: 'mobile-data', value: '-80%', label: 'Datos móviles Flutter', accent: 'cyan' },
      { id: 'team-efficiency', value: '+70%', label: 'Eficiencia de equipo', accent: 'violet' },
      { id: 'end-to-end', value: '360°', label: 'Web · App · IA · 3D', accent: 'cyan' },
    ],
  },
  en: {
    sectionTitle: 'Production metrics',
    items: [
      { id: 'sql-speed', value: '+7,000%', label: 'SQL Server speedup', accent: 'emerald' },
      { id: 'mobile-data', value: '-80%', label: 'Flutter cellular data', accent: 'cyan' },
      { id: 'team-efficiency', value: '+70%', label: 'Team efficiency', accent: 'violet' },
      { id: 'end-to-end', value: '360°', label: 'Web · App · AI · 3D', accent: 'cyan' },
    ],
  },
} as const;
