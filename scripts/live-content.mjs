// What `functions/[[path]].js` does, apart from it so that it can be tested without Cloudflare.
const PUBLISHED = 'https://panel/public/portfolio';
/** The page does not wait longer than this for the panel. */
const PATIENCE_MS = 2500;

/** Only what the panel needs to know of a visit: never the cookies of the visitor. */
function ask(panel, path, request, page) {
  const headers = new Headers();
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) headers.set('CF-Connecting-IP', ip);
  if (page) headers.set('X-Page', request.url);
  return panel.fetch(
    new Request(`${PUBLISHED}${path}`, { headers, signal: AbortSignal.timeout(PATIENCE_MS) }),
  );
}

/** The last publication; null when it cannot be had. */
async function published(panel, request) {
  try {
    const response = await ask(panel, '', request, true);
    const found = response.ok ? await response.json() : null;
    return found?.content && Array.isArray(found.files) ? found : null;
  } catch (error) {
    console.error('The panel did not answer', error);
    return null;
  }
}

const same = (one, other) =>
  JSON.stringify([one.content, one.files]) === JSON.stringify([other.content, other.files]);

/** `/api/content` (what the build brings) and `/api/files/<name>` (photos, icons and PDFs). */
export async function answerFile(request, panel) {
  const { pathname } = new URL(request.url);
  const file = /^\/api\/files\/([\w.-]+)$/.exec(pathname)?.[1];
  if (!file && pathname !== '/api/content') return new Response('Not found', { status: 404 });
  try {
    return await ask(panel, file ? `/files/${file}` : '', request, false);
  } catch (error) {
    console.error('The panel did not answer', error);
    return new Response('Unavailable', { status: 503 });
  }
}

/** The built page, with what was published since in a `<script>` that `src/main.ts` reads. */
export async function answerPage({ request, env, next }, built, inHead) {
  // Without its last bar it is only sent to the address that has it.
  if (!new URL(request.url).pathname.endsWith('/')) return next();
  // Without them the browser would keep a page whose content already changed.
  const asked = new Request(request);
  asked.headers.delete('If-None-Match');
  asked.headers.delete('If-Modified-Since');
  const [page, live] = await Promise.all([next(asked), published(env.PANEL, request)]);
  if (page.status !== 200 || !page.headers.get('Content-Type')?.includes('text/html')) return page;
  const headers = new Headers(page.headers);
  headers.delete('ETag');
  headers.set('Cache-Control', 'no-cache');
  const fresh = new Response(page.body, { status: 200, headers });
  if (!live || same(live, built)) return fresh;
  // Escaped so that no text can close the script.
  const json = JSON.stringify(live).replace(/</g, '\\u003c');
  // `src/app/live-page.ts` presses again what is pressed before the page is ready.
  const early = `<script>addEventListener('click',(e)=>{window.pressedEarly=e.target},true)</script>`;
  return inHead(
    `${early}<script id="live-content" type="application/json">${json}</script>`,
  ).transform(fresh);
}
