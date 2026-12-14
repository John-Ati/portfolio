import type { SiteConfig } from '../core/config/site-config.model';
import type { Course, Education, Experience } from '../models/portfolio.models';

/** The current role and its start date come from `.env` (VIAMATICA_ROLE, VIAMATICA_START). */
export function buildExperience(
  config: Pick<SiteConfig, 'currentRole' | 'currentRoleStart'>,
): readonly Experience[] {
  return [
    {
      id: 'viamatica',
      company: 'Viamatica S.A.',
      role: config.currentRole,
      start: config.currentRoleStart,
      end: 'Actualidad',
      location: 'Ecuador',
      current: true,
      summary:
        'Desarrollo backend, frontend y automatización con IA para proyectos de clientes de los sectores asegurador, público y corporativo.',
      highlights: [
        'Servicios backend en C# (.NET 8 y .NET Framework) y NestJS para integración, contact center y ventas.',
        'Frontend en Angular con microfrontends (Module Federation y Native Federation).',
        'Casos de uso con arquitectura hexagonal / Clean Architecture: puertos, adaptadores y CQRS.',
        'Consultas y repositorios sobre Oracle, PostgreSQL y MongoDB.',
        'Automatización de procesos con n8n y modelos de OpenAI.',
        'Pruebas unitarias y e2e, documentación de APIs y estándares de calidad (SonarQube, ESLint, Prettier).',
        'Sprints Scrum, estimación de requerimientos y paquetes y checklists para pases a producción.',
        'Prácticas de seguridad alineadas con ISO/IEC 27001: sin datos personales en logs, feature flags y JWT.',
      ],
      assignments: [
        {
          company: 'Citytech',
          client: 'Aseguradora del Sur',
          period: 'Septiembre 2025 – Actualidad',
          description:
            'Plataforma de integración omnicanal, ventas y vinculación: APIs .NET, microservicios NestJS, microfrontends Angular y flujos de IA con n8n.',
        },
      ],
      tags: ['C#', '.NET', 'NestJS', 'Angular', 'Oracle', 'Kafka', 'n8n'],
    },
    {
      id: 'telenews',
      company: 'Telenews',
      role: 'Soporte Técnico',
      start: 'Noviembre 2021',
      end: 'Febrero 2022',
      location: 'Ecuador',
      current: false,
      summary: 'Soporte a clientes de servicios de televisión e internet.',
      highlights: [
        'Diagnóstico y resolución de incidencias en servicios de televisión e internet.',
        'Asistencia en la configuración de módems, routers y decodificadores.',
        'Orientación a clientes sobre productos y servicios.',
      ],
      assignments: [],
      tags: ['Soporte', 'Redes', 'Atención al cliente'],
    },
  ];
}

export const EDUCATION: readonly Education[] = [
  {
    id: 'ug',
    institution: 'Universidad de Guayaquil',
    degree: 'Ingeniería de Software',
    status: 'Título obtenido: Ingeniero de Software',
    inProgress: false,
  },
  {
    id: 'unemi',
    institution: 'Universidad Estatal de Milagro (UNEMI)',
    degree:
      'Maestría en Ingeniería en Software con mención en Sistemas Inteligentes e Intensivos en Datos',
    status: 'En curso',
    inProgress: true,
    detail: '5 de 15 módulos aprobados',
  },
];

export const COURSE_FILTERS: readonly { id: Course['area'] | 'all'; label: string }[] = [
  { id: 'all', label: '$ todos' },
  { id: 'frontend', label: '$ frontend' },
  { id: 'backend', label: '$ backend' },
  { id: 'ai', label: '$ ia' },
  { id: 'tools', label: '$ herramientas' },
];

export const COURSES: readonly Course[] = [
  {
    id: 'n8n-automation',
    name: 'Automatización de flujos con n8n',
    provider: 'Udemy',
    date: '2026',
    area: 'ai',
    topics: ['n8n', 'Automatización', 'Agentes de IA'],
  },
  {
    id: 'csharp-dotnet',
    name: 'Desarrollo con C# y .NET',
    provider: 'Udemy',
    date: '2026',
    area: 'backend',
    topics: ['C#', '.NET'],
  },
  {
    id: 'angular-pro-2025',
    name: 'Angular Profesional 2025: Signals, Autenticación',
    provider: null,
    date: 'Marzo 2025',
    area: 'frontend',
    topics: ['Angular', 'Signals', 'Autenticación'],
  },
  {
    id: 'nodejs',
    name: 'Node.js: Formación en Node.js',
    provider: 'Udemy',
    date: 'Noviembre 2024',
    area: 'backend',
    topics: ['Node.js', 'APIs'],
  },
  {
    id: 'angular-zoneless',
    name: 'Curso Completo de Angular: Componentes, Servicios, Zoneless y Buenas Prácticas',
    provider: 'Udemy',
    date: 'Julio 2023',
    area: 'frontend',
    topics: ['Angular', 'Zoneless', 'Buenas prácticas'],
  },
  {
    id: 'git-fundamentals',
    name: 'Fundamentos de Git: Control de Versiones desde Cero',
    provider: null,
    date: 'Abril 2023',
    area: 'tools',
    topics: ['Git', 'Control de versiones'],
  },
  {
    id: 'react',
    name: 'React: Especialización en React',
    provider: 'Udemy',
    date: 'Febrero 2023',
    area: 'frontend',
    topics: ['React'],
  },
  {
    id: 'typescript-intro',
    name: 'Introducción a TypeScript desde Cero',
    provider: null,
    date: 'Noviembre 2022',
    area: 'frontend',
    topics: ['TypeScript'],
  },
];
