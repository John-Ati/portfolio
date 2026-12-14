import type { SkillCategory } from '../models/portfolio.models';

/**
 * Technologies backed by the CV and the work repositories.
 * `professional`: used in client projects. `academic`: university or personal projects only.
 */
export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    command: '$ frontend',
    description: 'Interfaces y microfrontends para portales y sistemas empresariales.',
    skills: [
      { name: 'Angular (17 a 22)', icon: 'angular', evidence: 'professional', sphere: true },
      { name: 'TypeScript', icon: 'typescript', evidence: 'professional', sphere: true },
      { name: 'JavaScript', icon: 'javascript', evidence: 'professional', sphere: true },
      { name: 'HTML5', icon: 'html5', evidence: 'professional', sphere: true },
      { name: 'CSS3', icon: 'css', evidence: 'professional', sphere: true },
      { name: 'Native Federation', icon: 'concept-federation', evidence: 'professional' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', evidence: 'professional', sphere: true },
      { name: 'Bootstrap', icon: 'bootstrap', evidence: 'professional' },
      { name: 'Leaflet', icon: 'leaflet', evidence: 'professional' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    command: '$ backend',
    description: 'APIs REST, microservicios e integraciones con plataformas externas.',
    skills: [
      { name: '.NET 8 / ASP.NET Core', icon: 'dotnet', evidence: 'professional', sphere: true },
      { name: '.NET Framework (Web API)', icon: 'dotnet', evidence: 'professional' },
      { name: 'NestJS', icon: 'nestjs', evidence: 'professional', sphere: true },
      { name: 'Node.js', icon: 'nodedotjs', evidence: 'professional', sphere: true },
      { name: 'FastAPI', icon: 'fastapi', evidence: 'professional' },
      { name: 'Apache Kafka', icon: 'apachekafka', evidence: 'professional', sphere: true },
      { name: 'Zoho CRM (API)', icon: 'zoho', evidence: 'professional' },
      { name: 'Genesys Cloud (API)', icon: 'concept-contact-center', evidence: 'professional' },
      { name: 'JWT / OAuth2', icon: 'jsonwebtokens', evidence: 'professional' },
    ],
  },
  {
    id: 'languages',
    label: 'Lenguajes',
    command: '$ lenguajes',
    description: 'Lenguajes que uso en proyectos de cliente.',
    skills: [
      { name: 'TypeScript', icon: 'typescript', evidence: 'professional' },
      { name: 'C#', icon: 'concept-csharp', evidence: 'professional' },
      { name: 'JavaScript', icon: 'javascript', evidence: 'professional' },
      { name: 'Python', icon: 'python', evidence: 'professional', sphere: true },
      { name: 'SQL', icon: 'concept-sql', evidence: 'professional' },
    ],
  },
  {
    id: 'databases',
    label: 'Bases de datos',
    command: '$ datos',
    description: 'Consultas, repositorios y modelos de datos.',
    skills: [
      { name: 'Oracle', icon: 'concept-oracle', evidence: 'professional' },
      { name: 'PostgreSQL', icon: 'postgresql', evidence: 'professional', sphere: true },
      { name: 'pgvector', icon: 'postgresql', evidence: 'professional' },
      { name: 'MongoDB', icon: 'mongodb', evidence: 'professional', sphere: true },
      { name: 'SQL Server', icon: 'concept-sqlserver', evidence: 'academic' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    command: '$ devops',
    description: 'Control de versiones, pipelines y contenedores.',
    skills: [
      { name: 'Git', icon: 'git', evidence: 'professional', sphere: true },
      { name: 'GitLab', icon: 'gitlab', evidence: 'professional', sphere: true },
      { name: 'GitLab CI/CD', icon: 'gitlab', evidence: 'professional' },
      { name: 'Docker', icon: 'docker', evidence: 'professional', sphere: true },
      { name: 'Bun', icon: 'bun', evidence: 'professional' },
    ],
  },
  {
    id: 'architecture',
    label: 'Arquitectura',
    command: '$ arquitectura',
    description: 'Patrones y prácticas con los que diseño y entrego software.',
    skills: [
      { name: 'Arquitectura hexagonal', icon: 'concept-hexagonal', evidence: 'professional' },
      { name: 'Clean Architecture', icon: 'concept-clean', evidence: 'professional' },
      { name: 'CQRS (MediatR)', icon: 'concept-cqrs', evidence: 'professional' },
      { name: 'Microfrontends', icon: 'concept-modules', evidence: 'professional' },
      {
        name: 'Desarrollo guiado por especificaciones (SDD)',
        icon: 'concept-spec',
        evidence: 'professional',
      },
      { name: 'Scrum', icon: 'concept-scrum', evidence: 'professional' },
    ],
  },
  {
    id: 'ai',
    label: 'IA y automatización',
    command: '$ ia',
    description: 'Agentes, flujos automatizados y desarrollo asistido por IA.',
    skills: [
      { name: 'n8n', icon: 'n8n', evidence: 'professional', sphere: true },
      { name: 'OpenAI (GPT-4.1 mini)', icon: 'concept-openai', evidence: 'professional' },
      {
        name: 'Agentes de IA y salida estructurada',
        icon: 'concept-agent',
        evidence: 'professional',
      },
      { name: 'RAG con pgvector', icon: 'postgresql', evidence: 'professional' },
      { name: 'Claude Code', icon: 'claude', evidence: 'professional', sphere: true },
      { name: 'Graphify y CodeGraph', icon: 'concept-graph', evidence: 'professional' },
    ],
  },
  {
    id: 'tools',
    label: 'Herramientas',
    command: '$ herramientas',
    description: 'Pruebas, calidad de código y documentación de APIs.',
    skills: [
      { name: 'Vitest', icon: 'vitest', evidence: 'professional', sphere: true },
      { name: 'xUnit y Moq', icon: 'concept-tests', evidence: 'professional' },
      { name: 'Postman', icon: 'postman', evidence: 'professional', sphere: true },
      { name: 'Swagger / apiDoc', icon: 'swagger', evidence: 'professional' },
      { name: 'SonarQube', icon: 'sonarqubeserver', evidence: 'professional' },
      { name: 'ESLint', icon: 'eslint', evidence: 'professional' },
      { name: 'Prettier', icon: 'prettier', evidence: 'professional' },
      { name: 'Biome', icon: 'biome', evidence: 'professional' },
      { name: 'DBeaver', icon: 'dbeaver', evidence: 'professional' },
    ],
  },
];
