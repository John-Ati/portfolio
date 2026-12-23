import {
  siAngular,
  siApachekafka,
  siBiome,
  siBootstrap,
  siBun,
  siClaude,
  siCss,
  siDbeaver,
  siDocker,
  siDotnet,
  siEslint,
  siFastapi,
  siGit,
  siGithub,
  siGitlab,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLeaflet,
  siMongodb,
  siN8n,
  siNestjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPrettier,
  siPython,
  siSonarqubeserver,
  siSwagger,
  siTailwindcss,
  siTypescript,
  siVitest,
  siZoho,
  type SimpleIcon,
  siUdemy,
} from 'simple-icons';

export interface TechIcon {
  readonly title: string;
  /** SVG path for a 24x24 viewBox. */
  readonly path: string;
  /** Brand color without '#'. */
  readonly hex: string;
  /** Line icon drawn with a stroke instead of a filled brand logo. */
  readonly stroke?: boolean;
}

function concept(title: string, hex: string, path: string): TechIcon {
  return { title, path, hex, stroke: true };
}

const DATABASE =
  'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3';

/**
 * Line icons for concepts and for technologies whose logo is not in Simple Icons.
 * Drawn for this project on a 24x24 grid; colors follow each technology.
 */
const CONCEPT_ICONS: Readonly<Record<string, TechIcon>> = {
  'concept-hexagonal': concept(
    'Arquitectura hexagonal',
    '38C7FF',
    'M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5z M12 8.5l3 1.75v3.5L12 15.5l-3-1.75v-3.5z',
  ),
  'concept-clean': concept(
    'Clean Architecture',
    '38C7FF',
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  ),
  'concept-cqrs': concept(
    'CQRS',
    '38C7FF',
    'M3 12h5 M8 12l4-5h8 M8 12l4 5h8 M17 4l3 3-3 3 M17 14l3 3-3 3',
  ),
  'concept-modules': concept(
    'Microfrontends',
    '38C7FF',
    'M3.5 3.5h7v7h-7z M13.5 3.5h7v7h-7z M3.5 13.5h7v7h-7z M13.5 13.5h7v7h-7z',
  ),
  'concept-federation': concept(
    'Native Federation',
    'DD0031',
    'M12 2.5l8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5z M12 12l8.5-4.75 M12 12v9.5 M12 12L3.5 7.25',
  ),
  'concept-spec': concept(
    'Desarrollo guiado por especificaciones',
    '38C7FF',
    'M6 2.5h8l4.5 4.5v14.5H6z M14 2.5V7h4.5 M9 14l2 2 4-4',
  ),
  'concept-scrum': concept(
    'Scrum',
    '009FDA',
    'M20 12a8 8 0 1 1-2.35-5.65 M20 4v4.5h-4.5 M12 8v4l2.5 1.5',
  ),
  'concept-contact-center': concept(
    'Genesys Cloud',
    'FF4F1F',
    'M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3v5H4z M17 14h3v5h-3z M20 19a3 3 0 0 1-3 3h-3',
  ),
  'concept-csharp': concept(
    'C#',
    'A179DC',
    'M7 6l-5 6 5 6 M17 6l5 6-5 6 M10 10h5 M9.5 14h5 M12 8l-1.2 8 M14.4 8l-1.2 8',
  ),
  'concept-oracle': concept('Oracle', 'F80000', DATABASE),
  'concept-sqlserver': concept('SQL Server', 'CC2927', DATABASE),
  'concept-sql': concept('SQL', '38C7FF', DATABASE),
  'concept-openai': concept(
    'OpenAI',
    '10A37F',
    'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z',
  ),
  'concept-agent': concept(
    'Agentes de IA',
    '10A37F',
    'M5 8h14v11H5z M12 4v4 M9 12.5v1.5 M15 12.5v1.5 M9 16.5h6 M2 12v3 M22 12v3',
  ),
  'concept-graph': concept(
    'Grafos de código',
    'A179DC',
    'M7 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M17 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M14 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M9 8l4 7.5 M9.4 6.3l5.6-.6 M16.6 8l-1.6 7',
  ),
  'concept-tests': concept(
    'Pruebas unitarias',
    '512BD4',
    'M9 3h6 M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3 M7.4 15h9.2',
  ),
};

function toIcon(icon: SimpleIcon): TechIcon {
  return { title: icon.title, path: icon.path, hex: icon.hex };
}

/**
 * Brand icons from Simple Icons (CC0-1.0). Only the imported icons are bundled.
 * Technologies without an icon render as a monogram.
 */
export const TECH_ICONS: Readonly<Record<string, TechIcon>> = {
  angular: toIcon(siAngular),
  apachekafka: toIcon(siApachekafka),
  biome: toIcon(siBiome),
  bootstrap: toIcon(siBootstrap),
  bun: toIcon(siBun),
  claude: toIcon(siClaude),
  css: toIcon(siCss),
  dbeaver: toIcon(siDbeaver),
  docker: toIcon(siDocker),
  dotnet: toIcon(siDotnet),
  eslint: toIcon(siEslint),
  fastapi: toIcon(siFastapi),
  git: toIcon(siGit),
  github: toIcon(siGithub),
  gitlab: toIcon(siGitlab),
  html5: toIcon(siHtml5),
  javascript: toIcon(siJavascript),
  jsonwebtokens: toIcon(siJsonwebtokens),
  leaflet: toIcon(siLeaflet),
  mongodb: toIcon(siMongodb),
  n8n: toIcon(siN8n),
  nestjs: toIcon(siNestjs),
  nodedotjs: toIcon(siNodedotjs),
  postgresql: toIcon(siPostgresql),
  postman: toIcon(siPostman),
  prettier: toIcon(siPrettier),
  python: toIcon(siPython),
  sonarqubeserver: toIcon(siSonarqubeserver),
  swagger: toIcon(siSwagger),
  tailwindcss: toIcon(siTailwindcss),
  typescript: toIcon(siTypescript),
  vitest: toIcon(siVitest),
  zoho: toIcon(siZoho),
  udemy: toIcon(siUdemy),
  ...CONCEPT_ICONS,
};

/** Two-letter monogram for technologies without a brand icon. */
export function monogram(name: string): string {
  const words = name
    .replace(/[^\p{L}\p{N}#+. ]/gu, ' ')
    .trim()
    .split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/** The color of its brand, or null when it has none or it is so dark that the dark background would hide it. */
export function brandColor(icon: TechIcon | null | undefined): string | null {
  return icon && !isTooDark(icon.hex) ? `#${icon.hex}` : null;
}

function isTooDark(hex: string): boolean {
  const value = Number.parseInt(hex, 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70;
}
