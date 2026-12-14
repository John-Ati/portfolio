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
  about: [
    'Soy Ingeniero de Software por la Universidad de Guayaquil y trabajo como desarrollador en Viamatica. Desde septiembre de 2025 formo parte del equipo de Citytech que desarrolla la plataforma de integración omnicanal, ventas y vinculación de Aseguradora del Sur.',
    'Construyo servicios backend en C# (.NET) y NestJS con arquitectura hexagonal y CQRS, microfrontends en Angular con Native Federation y flujos de automatización con n8n y modelos de OpenAI. Trabajo sobre Oracle y PostgreSQL, con integraciones hacia Zoho CRM, Genesys Cloud y Apache Kafka.',
    'Parto de la especificación: defino criterios de aceptación y pruebas antes de implementar, y uso herramientas de IA como Claude Code bajo revisión. Actualmente curso la Maestría en Ingeniería en Software con mención en Sistemas Inteligentes e Intensivos en Datos en la UNEMI.',
  ],
  pillars: [
    {
      code: '01 // BACKEND',
      title: 'Servicios backend e integraciones',
      description:
        'APIs y microservicios con .NET y Node.js, arquitectura limpia, mensajería por eventos y bases de datos relacionales y NoSQL.',
    },
    {
      code: '02 // FRONTEND',
      title: 'Aplicaciones web',
      description:
        'Interfaces modernas y accesibles con Angular y TypeScript, arquitecturas de microfrontends, componentes reutilizables y pruebas automatizadas.',
    },
    {
      code: '03 // IA',
      title: 'Automatización con IA',
      description:
        'Flujos y agentes conversacionales que integran modelos de lenguaje con los sistemas del negocio y sus bases de conocimiento.',
    },
  ],
};
