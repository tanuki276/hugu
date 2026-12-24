import { answers } from './answers.js';
import { problems, problemsById } from './catalog.js';
import { judgeWithClef } from './clef.js';
import {
  RequestError, failure, json, messages, methodNotAllowed, parseSubmission, requireSameOrigin, respondToError
} from './http.js';

function getClientKey(request) {
  const address = request.headers.get('cf-connecting-ip');
  return address && /^[\da-f:.]{3,45}$/i.test(address) ? address : 'default';
}

async function checkRate(env, client) {
  const checks = [
    [env.JUDGE_BURST, client, 10],
    [env.JUDGE_SUSTAINED, client, 60],
    [env.JUDGE_SITE, 'hugu-global', 60]
  ];
  for (const [limiter, key, retryAfter] of checks) {
    if (!limiter || typeof limiter.limit !== 'function') throw new RequestError(503, messages.unavailable);
    const { success } = await limiter.limit({ key });
    if (success !== true) throw new RequestError(429, messages.rate, { 'retry-after': String(retryAfter) });
  }
}

export default {
  async fetch(request, env) {
    try {
      const path = new URL(request.url).pathname;
      if (path === '/api/problems') {
        if (request.method !== 'GET') return methodNotAllowed('GET');
        return json({ problems }, 200, { 'cache-control': 'public, max-age=300' });
      }
      if (path === '/api/judge') {
        if (request.method !== 'POST') return methodNotAllowed('POST');
        requireSameOrigin(request);
        const key = getClientKey(request);
        const submission = await parseSubmission(request);
        if (!env.AI || typeof env.AI.run !== 'function') throw new RequestError(503, messages.unconfigured);
        await checkRate(env, key);
        return json(await judgeWithClef(env, problemsById.get(submission.id), answers.get(submission.id), submission));
      }
      if (path === '/api' || path.startsWith('/api/')) return failure(messages.notFound, 404);
      if (env.ASSETS && ['GET','HEAD'].includes(request.method)) return env.ASSETS.fetch(request);
      return failure(messages.notFound, 404);
    } catch (error) {
      return respondToError(error);
    }
  }
};
