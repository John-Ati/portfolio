import type { SiteConfig } from '../core/config/site-config.model';
import type { Course, Education, Experience } from '../models/portfolio.models';

/** The current role and its start date come from `.env` (CURRENT_ROLE, CURRENT_ROLE_START). */
export function buildExperience(
  config: Pick<SiteConfig, 'currentRole' | 'currentRoleStart'>,
): readonly Experience[] {
  return [
    {
      id: 'insurance-assignment',
      company: 'Empresa de desarrollo de software',
      context: 'Asignación a un cliente del sector asegurador',
      role: config.currentRole,
      start: 'Septiembre 2025',
      end: 'Actualidad',
      location: 'Ecuador',
      current: true,
      summary:
        'Desarrollo de la plataforma de integración omnicanal, ventas y vinculación de clientes para una empresa del sector asegurador.',
      highlights: [
        'Servicios backend en C# (.NET y .NET Framework) para contact center, campañas e integración con CRM.',
        'Microservicios en NestJS con arquitectura hexagonal, CQRS y validación de contratos.',
        'Modernización de microfrontends en Angular (Native Federation) y de su librería de componentes.',
        'Flujos de automatización e inteligencia artificial con n8n y modelos de OpenAI.',
        'Integraciones con Zoho CRM, Genesys Cloud y mensajería por eventos con Apache Kafka.',
        'Consultas y repositorios sobre Oracle y PostgreSQL.',
        'Pruebas unitarias y e2e, documentación de APIs y estándares de calidad (SonarQube, ESLint).',
        'Sprints Scrum, estimación de requerimientos y pases a producción con prácticas de seguridad ISO/IEC 27001.',
      ],
      tags: ['C#', '.NET', 'NestJS', 'Angular', 'Oracle', 'Kafka', 'n8n', 'OpenAI'],
    },
    {
      id: 'client-projects',
      company: 'Empresa de desarrollo de software',
      context: 'Proyectos para clientes de los sectores corporativo y público',
      role: config.currentRole,
      start: config.currentRoleStart,
      end: 'Agosto 2025',
      location: 'Ecuador',
      current: false,
      summary:
        'Desarrollo de portales, módulos web y microservicios para distintos clientes de la empresa.',
      highlights: [
        'Módulos web con arquitectura de microfrontends en Angular (Module Federation).',
        'Aplicativo con CMS y mapas interactivos con Leaflet sobre microservicios en Node.js.',
        'Portal de gestión de solicitudes con notificaciones por API y dashboards con ApexCharts.',
        'Frontend modular en Angular sobre APIs en NestJS documentadas con Swagger.',
        'Persistencia en PostgreSQL y MongoDB.',
      ],
      tags: [
        'Angular',
        'Module Federation',
        'Node.js',
        'NestJS',
        'PostgreSQL',
        'MongoDB',
        'Leaflet',
      ],
    },
    {
      id: 'technical-support',
      company: 'Proveedor de televisión e internet',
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
    level: 'Pregrado',
    acronym: 'UG',
  },
  {
    id: 'unemi',
    institution: 'Universidad Estatal de Milagro (UNEMI)',
    degree:
      'Maestría en Ingeniería en Software con mención en Sistemas Inteligentes e Intensivos en Datos',
    status: 'En curso',
    inProgress: true,
    level: 'Posgrado · Maestría',
    acronym: 'UNEMI',
    detail: '5 de 15 módulos aprobados',
    progress: { done: 5, total: 15 },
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
