import type { Course } from '../models/portfolio.models';

export const COURSE_FILTERS: readonly { id: Course['area'] | 'all'; label: string }[] = [
  { id: 'all', label: '$ todos' },
  { id: 'frontend', label: '$ frontend' },
  { id: 'backend', label: '$ backend' },
  { id: 'ai', label: '$ ia' },
  { id: 'tools', label: '$ herramientas' },
];
