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
} from 'simple-icons';

export interface TechIcon {
  readonly title: string;
  /** SVG path for a 24x24 viewBox. */
  readonly path: string;
  /** Brand color without '#'. */
  readonly hex: string;
}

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
