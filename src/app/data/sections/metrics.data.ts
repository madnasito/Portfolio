import { LocalizedData, MetricsSectionContent } from '../../models/portfolio.model';

export const METRICS_DATA: LocalizedData<MetricsSectionContent> = {
  es: {
    sectionTitle: 'Resultados reales',
    items: [
      { id: 'sql-speed', value: '+7,000%', label: 'Consultas SQL más rápidas', accent: 'emerald' },
      { id: 'mobile-data', value: '-80%', label: 'Menos consumo de datos móviles', accent: 'cyan' },
      { id: 'team-efficiency', value: '+70%', label: 'Más productividad en equipo', accent: 'violet' },
      { id: 'end-to-end', value: '360°', label: 'De la base de datos a la pantalla', accent: 'cyan' },
    ],
  },
  en: {
    sectionTitle: 'Real impact',
    items: [
      { id: 'sql-speed', value: '+7,000%', label: 'Faster SQL queries', accent: 'emerald' },
      { id: 'mobile-data', value: '-80%', label: 'Less mobile data used', accent: 'cyan' },
      { id: 'team-efficiency', value: '+70%', label: 'Higher team output', accent: 'violet' },
      { id: 'end-to-end', value: '360°', label: 'Database to user screen', accent: 'cyan' },
    ],
  },
} as const;
