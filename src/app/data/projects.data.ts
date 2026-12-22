import type { ProjectCategory } from '../models/portfolio.models';

export const PROJECT_FILTERS: readonly { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: '$ todos' },
  { id: 'backend', label: '$ backend' },
  { id: 'frontend', label: '$ frontend' },
  { id: 'integration', label: '$ integraciones' },
  { id: 'ai', label: '$ ia' },
];
