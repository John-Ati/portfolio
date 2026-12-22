import type { Profile } from '../models/portfolio.models';

export const PROFILE: Profile = {
  fullName: 'John Gerson Ati Heras',
  firstNames: 'John Gerson',
  lastNames: 'Ati Heras',
  title: 'Ingeniero de Software',
  location: 'Ecuador',
  headline:
    'Diseño y desarrollo aplicaciones web de punta a punta: interfaces modernas, servicios backend escalables, integraciones entre sistemas y automatización con inteligencia artificial.',
  /** Typed after the title and the current role (from .env). */
  heroRoles: ['Frontend · Backend · Integraciones', 'Automatización con IA'],
  tagline: 'Full Stack · Integraciones · Automatización con IA',
  about: [
    'Soy Ingeniero de Software por la Universidad de Guayaquil y desarrollador en Viamatica. Construyo soluciones de punta a punta: interfaces web, servicios backend, integraciones entre sistemas y automatizaciones, guiado por especificaciones y pruebas.',
    'Hoy formo parte del equipo que desarrolla la plataforma de integración omnicanal y ventas de una empresa del sector asegurador, en una asignación en Citytech, y curso la Maestría en Ingeniería en Software con mención en Sistemas Inteligentes e Intensivos en Datos en la UNEMI.',
  ],
  pillars: [
    {
      code: '01 // FRONTEND',
      title: 'Aplicaciones web',
      description: 'Angular, TypeScript, microfrontends y componentes reutilizables.',
    },
    {
      code: '02 // BACKEND',
      title: 'APIs y microservicios',
      description: '.NET y NestJS con arquitectura limpia, CQRS y pruebas.',
    },
    {
      code: '03 // INTEGRACIÓN',
      title: 'Sistemas conectados',
      description: 'CRM, contact center y mensajería por eventos con Kafka.',
    },
    {
      code: '04 // IA',
      title: 'Automatización con IA',
      description: 'Flujos y agentes con n8n y modelos de lenguaje.',
    },
  ],
};
