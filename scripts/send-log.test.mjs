// Tests of send-log.mjs. Run with `npm run test:scripts` (node:test, no extra dependency).
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import { buildEntry, sendLog } from './send-log.mjs';

const TOKEN = 'test-token-not-a-secret-123';
const RUN = {
  GITHUB_SERVER_URL: 'https://github.com',
  GITHUB_REPOSITORY: 'owner/portfolio',
  GITHUB_RUN_ID: '4242',
  GITHUB_RUN_ATTEMPT: '1',
  GITHUB_SHA: '0123456789abcdef0123',
  DEPLOY_STARTED_AT: '1000',
};
const NOW = 61_000;

/** A fetch that records its calls and answers with `status`. */
function fakeFetch(status = 204) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, init, body: JSON.parse(init.body) });
    return { status };
  };
  return { calls, fetchImpl };
}

/** A console that keeps every line. */
function fakeLog() {
  const lines = [];
  return { lines, log: { log: (line) => lines.push(line), error: (line) => lines.push(line) } };
}

describe('sendLog', () => {
  it('sends nothing without the panel variables', async () => {
    const { calls, fetchImpl } = fakeFetch();
    for (const env of [
      {},
      { PANEL_LOG_URL: 'http://localhost:8790/ingest/logs' },
      { PANEL_LOG_TOKEN: TOKEN },
    ]) {
      assert.equal(await sendLog({ env: { ...RUN, ...env }, fetchImpl }), 'off');
    }
    assert.equal(calls.length, 0);
  });

  it('sends a published entry with the token in the header only', async () => {
    const { calls, fetchImpl } = fakeFetch(204);
    const env = {
      ...RUN,
      PANEL_LOG_URL: 'http://panel/ingest/logs',
      PANEL_LOG_TOKEN: TOKEN,
      JOB_STATUS: 'success',
    };
    assert.equal(await sendLog({ env, fetchImpl, now: NOW, log: fakeLog().log }), 'sent');

    assert.equal(calls.length, 1);
    const [{ url, init, body }] = calls;
    assert.equal(url, 'http://panel/ingest/logs');
    assert.equal(init.method, 'POST');
    assert.equal(init.headers.Authorization, `Bearer ${TOKEN}`);
    assert.ok(!init.body.includes(TOKEN));
    assert.deepEqual(body, {
      entries: [
        {
          at: new Date(NOW).toISOString(),
          level: 'info',
          message: 'Publicado',
          url: 'https://github.com/owner/portfolio/actions/runs/4242',
          requestId: '4242',
          durationMs: 60_000,
          detail: 'commit 0123456789ab',
        },
      ],
    });
  });

  it('names the failed step', async () => {
    const entry = buildEntry(
      {
        ...RUN,
        JOB_STATUS: 'failure',
        STEPS_JSON: JSON.stringify({
          install: { outcome: 'success' },
          test: { outcome: 'success' },
          build: { outcome: 'failure' },
          deploy: { outcome: 'skipped' },
        }),
      },
      NOW,
    );
    assert.equal(entry.level, 'error');
    assert.equal(entry.message, 'Falló Build');
    assert.equal(entry.detail, 'commit 0123456789ab\nfailed step: Build');
  });

  it('marks a cancelled run as a warning', () => {
    const entry = buildEntry({ ...RUN, JOB_STATUS: 'cancelled' }, NOW);
    assert.equal(entry.level, 'warn');
    assert.equal(entry.message, 'Cancelado');
  });

  it('swallows a refused, unreachable or silent panel', async () => {
    const env = { ...RUN, PANEL_LOG_URL: 'http://panel/ingest/logs', PANEL_LOG_TOKEN: TOKEN };
    const { lines, log } = fakeLog();

    assert.equal(await sendLog({ env, fetchImpl: fakeFetch(500).fetchImpl, log }), 'refused');
    const down = async () => {
      throw new TypeError(`fetch failed for ${TOKEN}`);
    };
    assert.equal(await sendLog({ env, fetchImpl: down, log }), 'failed');
    const silent = (_url, init) =>
      new Promise((_resolve, reject) =>
        init.signal.addEventListener('abort', () => reject(init.signal.reason)),
      );
    assert.equal(await sendLog({ env, fetchImpl: silent, timeoutMs: 50, log }), 'failed');

    assert.equal(lines.length, 3);
    assert.ok(lines.every((line) => !line.includes(TOKEN)));
  });
});

describe('send-log.mjs as a workflow step', () => {
  const script = fileURLToPath(new URL('./send-log.mjs', import.meta.url));

  /** Runs the script with `env` and returns its exit code and output. */
  function run(env) {
    return new Promise((resolve) => {
      const child = spawn(process.execPath, [script], {
        env: { PATH: process.env.PATH, ...RUN, ...env },
      });
      let output = '';
      child.stdout.on('data', (chunk) => (output += chunk));
      child.stderr.on('data', (chunk) => (output += chunk));
      child.on('close', (code) => resolve({ code, output }));
    });
  }

  /** A local panel that answers `status` and counts requests. */
  async function panel(status) {
    const seen = [];
    const server = createServer((request, response) => {
      seen.push(request.headers.authorization);
      request.resume();
      request.on('end', () => response.writeHead(status).end());
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const url = `http://127.0.0.1:${server.address().port}/ingest/logs`;
    return { seen, url, close: () => new Promise((resolve) => server.close(resolve)) };
  }

  it('exits 0 and prints nothing without variables', async () => {
    assert.deepEqual(await run({}), { code: 0, output: '' });
  });

  it('exits 0 when the panel answers 500, without printing the token', async () => {
    const server = await panel(500);
    try {
      const { code, output } = await run({
        PANEL_LOG_URL: server.url,
        PANEL_LOG_TOKEN: TOKEN,
        JOB_STATUS: 'success',
      });
      assert.equal(code, 0);
      assert.equal(server.seen.length, 1);
      assert.equal(server.seen[0], `Bearer ${TOKEN}`);
      assert.match(output, /answered 500/);
      assert.ok(!output.includes(TOKEN));
    } finally {
      await server.close();
    }
  });

  it('exits 0 when the panel is down', async () => {
    const server = await panel(204);
    const { url } = server;
    await server.close();
    const { code, output } = await run({ PANEL_LOG_URL: url, PANEL_LOG_TOKEN: TOKEN });
    assert.equal(code, 0);
    assert.match(output, /unreachable/);
    assert.ok(!output.includes(TOKEN));
  });
});
