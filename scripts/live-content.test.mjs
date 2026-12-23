// Tests of live-content.mjs. Run with `npm run test:scripts`.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { answerFile, answerPage } from './live-content.mjs';

const BUILT = { content: { profile: 'before' }, files: [] };
const html = () =>
  new Response('<html>', {
    headers: { 'Content-Type': 'text/html', ETag: '"1"', 'X-Frame-Options': 'DENY' },
  });
/** What Cloudflare's rewriter does, on a text. */
const inHead = (added) => ({
  transform: (page) => new Response(page.body?.pipeThrough(suffix(added)), page),
});
const suffix = (text) =>
  new TransformStream({ flush: (out) => out.enqueue(new TextEncoder().encode(text)) });

/** Opens a page with a panel that answers `answer`. */
async function open(answer, page = html, address = 'https://site.test/proyectos/') {
  const asked = [];
  const env = {
    PANEL: {
      fetch: async (request) => (
        asked.push(request),
        answer instanceof Error ? Promise.reject(answer) : answer
      ),
    },
  };
  let passed;
  const request = new Request(address, {
    headers: { 'If-None-Match': '"1"', Cookie: 'a=b', 'CF-Connecting-IP': '203.0.113.7' },
  });
  const next = async (sent) => ((passed = sent), page());
  const response = await answerPage({ request, env, next }, BUILT, inHead);
  return { response, text: await response.text(), asked: asked[0], passed };
}

describe('answerPage', () => {
  it('puts what was published after the build in the page, unable to close its script', async () => {
    const live = { version: 2, content: { profile: '</script><b>' }, files: [] };
    const { response, text, asked, passed } = await open(Response.json(live));
    const json = /type="application\/json">(.*)<\/script>$/.exec(text)[1];
    assert.ok(!json.includes('<'));
    assert.deepEqual(JSON.parse(json), live);
    assert.equal(response.headers.get('ETag'), null);
    assert.equal(response.headers.get('Cache-Control'), 'no-cache');
    assert.equal(response.headers.get('X-Frame-Options'), 'DENY');
    assert.equal(passed.headers.get('If-None-Match'), null);
    assert.equal(asked.headers.get('X-Page'), 'https://site.test/proyectos/');
    assert.equal(asked.headers.get('Cookie'), null);
  });

  it('leaves the page as it was built when there is nothing newer, or no panel', async () => {
    const answers = [
      Response.json({ version: 2, ...BUILT }),
      Response.json({ error: 'x' }, { status: 404 }),
      new Response('not json'),
      new Error('down'),
    ];
    for (const answer of answers) assert.equal((await open(answer)).text, '<html>');
  });

  it('does not touch what is not a page', async () => {
    const moved = () => new Response(null, { status: 308, headers: { Location: '/proyectos/' } });
    assert.equal(
      (await open(Response.json({ ...BUILT, content: {} }), moved)).response.status,
      308,
    );
  });
});

describe('answerFile', () => {
  const get = async (path) => {
    let asked = null;
    const panel = { fetch: async ({ url }) => ((asked = url), new Response('ok')) };
    const { status } = await answerFile(new Request(`https://site.test${path}`), panel);
    return { status, asked };
  };
  it('only asks for what is published', async () => {
    assert.equal((await get('/api/content')).asked, 'https://panel/public/portfolio');
    assert.equal(
      (await get('/api/files/photo-main-1.webp')).asked,
      'https://panel/public/portfolio/files/photo-main-1.webp',
    );
    for (const path of [
      '/api/cv',
      '/api/files/',
      '/api/files/a%2F..%2Fb',
      '/api/files/a/b',
      '/api/vault',
    ])
      assert.deepEqual(await get(path), { status: 404, asked: null });
  });
});
