// Sends one entry about this build and deploy to the admin panel (contract: LOGS.md of the panel).
// Off without PANEL_LOG_URL and PANEL_LOG_TOKEN. Never fails the workflow: every problem exits 0.
import { pathToFileURL } from 'node:url';

const TIMEOUT_MS = 5000;

/** Readable names of the workflow steps that carry an `id`. */
const STEP_NAMES = {
  install: 'npm ci',
  test: 'Test',
  build: 'Build',
  project: 'Create the Pages project',
  deploy: 'Deploy',
};

/** The entry for the run described by the GitHub Actions environment. */
export function buildEntry(env, now = Date.now()) {
  const runUrl = `${env.GITHUB_SERVER_URL}/${env.GITHUB_REPOSITORY}/actions/runs/${env.GITHUB_RUN_ID}`;
  const failed = failedStep(env.STEPS_JSON);
  const status = env.JOB_STATUS ?? 'success';
  const started = Number(env.DEPLOY_STARTED_AT);
  const detail = [`commit ${(env.GITHUB_SHA ?? '').slice(0, 12)}`];
  if (failed) detail.push(`failed step: ${failed}`);
  if (env.GITHUB_RUN_ATTEMPT && env.GITHUB_RUN_ATTEMPT !== '1') {
    detail.push(`attempt ${env.GITHUB_RUN_ATTEMPT}`);
  }

  return {
    at: new Date(now).toISOString(),
    level: status === 'success' ? 'info' : status === 'cancelled' ? 'warn' : 'error',
    message:
      status === 'success'
        ? 'Publicado'
        : status === 'cancelled'
          ? 'Cancelado'
          : `Falló ${failed ?? 'el workflow'}`,
    url: runUrl,
    requestId: String(env.GITHUB_RUN_ID ?? ''),
    ...(Number.isFinite(started) && started > 0 ? { durationMs: Math.max(0, now - started) } : {}),
    detail: detail.join('\n'),
  };
}

/** First step whose outcome is failure, from `toJSON(steps)`. */
function failedStep(stepsJson) {
  try {
    const steps = JSON.parse(stepsJson || '{}');
    const id = Object.keys(steps).find((key) => steps[key]?.outcome === 'failure');
    return id ? (STEP_NAMES[id] ?? id) : null;
  } catch {
    return null;
  }
}

/**
 * Sends the entry. Returns what happened, for the tests; never throws.
 * The token is only placed in the Authorization header and never printed.
 */
export async function sendLog({
  env = process.env,
  fetchImpl = fetch,
  now = Date.now(),
  timeoutMs = TIMEOUT_MS,
  log = console,
} = {}) {
  const url = (env.PANEL_LOG_URL ?? '').trim();
  const token = (env.PANEL_LOG_TOKEN ?? '').trim();
  if (!url || !token) return 'off';

  try {
    const response = await fetchImpl(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ entries: [buildEntry(env, now)] }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.status === 204) {
      log.log('[send-log] kept by the panel');
      return 'sent';
    }
    log.error(`[send-log] the panel answered ${response.status}; the deploy is not affected`);
    return 'refused';
  } catch (error) {
    const reason = error?.name === 'TimeoutError' ? `no answer in ${timeoutMs} ms` : 'unreachable';
    log.error(`[send-log] the panel is ${reason}; the deploy is not affected`);
    return 'failed';
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await sendLog();
  process.exitCode = 0;
}
