// Brings what the admin panel published last into `content/`, so that the built pages (what search engines and
// a visitor without the panel see) are up to date. If it cannot be had, the build goes on with what there is.
//   npm run content
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { checkContent } from './content-shape.mjs';

const site = process.env.CONTENT_URL || 'https://john-ati.pages.dev/api/content';
try {
  const response = await fetch(site, { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`answered ${response.status}`);
  const { content, files } = await response.json();
  const problems = checkContent(content);
  if (problems.length > 0) throw new Error(problems.join('\n'));
  if (!Array.isArray(files)) throw new Error('without a list of files');
  const write = (name, value) =>
    writeFileSync(join(process.cwd(), 'content', name), `${JSON.stringify(value, null, 2)}\n`);
  write('portfolio.json', content);
  write('files.json', files);
  console.log('[content] Up to date with the panel.');
} catch (error) {
  console.warn(`[content] Kept what the repository has: ${error.message}`);
}
