import type { Profile } from '../models/portfolio.models';

export const PROFILE: Profile = {
  fullName: 'John Gerson Ati Heras',
  firstNames: 'John Gerson',
  lastNames: 'Ati Heras',
  title: 'Ingeniero de Software',
  location: 'Ecuador',
  headline:
    'Desarrollo servicios backend en .NET y NestJS, microfrontends en Angular y automatizaciones con IA para integrar CRM, contact center y sistemas internos.',
  /** Typed after the title and the current role (from .env). */
  heroRoles: ['Angular · .NET · NestJS', 'Automatización con n8n e IA'],
  about: [
    'Soy Ingeniero de Software por la Universidad de Guayaquil y trabajo como desarrollador en Viamatica. Desde septiembre de 2025 formo parte del equipo de Citytech que desarrolla la plataforma de integración omnicanal, ventas y vinculación de Aseguradora del Sur.',
    'Construyo servicios backend en C# (.NET) y NestJS con arquitectura hexagonal y CQRS, microfrontends en Angular con Native Federation y flujos de automatización con n8n y modelos de OpenAI. Trabajo sobre Oracle y PostgreSQL, con integraciones hacia Zoho CRM, Genesys Cloud y Apache Kafka.',
    'Parto de la especificación: defino criterios de aceptación y pruebas antes de implementar, y uso herramientas de IA como Claude Code bajo revisión. Actualmente curso la Maestría en Ingeniería en Software con mención en Sistemas Inteligentes e Intensivos en Datos en la UNEMI.',
  ],
  pillars: [
    {
      code: '01 // BACKEND',
      title: 'Servicios e integraciones',
      description:
        'APIs en .NET 8 y NestJS con puertos, adaptadores y CQRS; mensajería con Kafka; Oracle y PostgreSQL.',
    },
    {
      code: '02 // FRONTEND',
      title: 'Microfrontends Angular',
      description:
        'Aplicaciones Angular con Native Federation, librerías de componentes compartidos y pruebas con Vitest.',
    },
    {
      code: '03 // IA',
      title: 'Automatización con IA',
      description:
        'Flujos en n8n con agentes de OpenAI, memoria en PostgreSQL y bases de conocimiento con pgvector.',
    },
  ],
};
