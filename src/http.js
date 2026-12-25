import { problemsById } from './catalog.js';

export const QUESTION_RESULTS = Object.freeze(['yes', 'no', 'irrelevant', 'unknown']);
export const ANSWER_RESULTS = Object.freeze(['外れ', '部分一致', 'ほぼ正解', '正解']);
export const INPUT_LIMITS = Object.freeze({ question: 200, answer: 500 });
export const BODY_LIMIT = 8192;
export const MAX_PRIOR_QUESTIONS = 2;
// Keep in sync with the browser's context opt-in.
export const needsQuestionReference = input => /(?:[そこあ]の(?:こと|話|点|事実|理由|質問|推理|答え|内容)|[そあ]れ(?:は|を|が|で|に|なら|と|の|も)|さっき|先ほど|直前の|前の質問)/u.test(input);

export const messages = Object.freeze({
  unavailable: 'AI判定は現在利用できません。時間をおいて再試行してください。',
  unconfigured: 'AI判定サーバーはまだ接続されていません。問題文だけ閲覧できます。',
  uncertain: '判定できませんでした。内容を具体的にして、もう一度送ってください。',
  rate: '送信間隔が短すぎます。少し時間をおいて再試行してください。',
  invalid: '問題と入力形式を確認してください。',
  method: 'この操作は利用できません。',
  notFound: '指定された問題またはページが見つかりません。'
});

export class RequestError extends Error {
  constructor(status, message, headers) {
    super(message);
    this.status = status;
    this.headers = headers;
  }
}

export function json(value, status = 200, headers = {}) {
  return Response.json(value, {
    status,
    headers: {
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...headers
    }
  });
}

export function failure(error, status, headers) {
  return json({ error }, status, headers);
}

export function methodNotAllowed(allow) {
  return failure(messages.method, 405, { allow });
}

export function respondToError(error) {
  if (error instanceof RequestError) return failure(error.message, error.status, error.headers);
  return failure(messages.unavailable, 503);
}

export function requireSameOrigin(request) {
  const origin = request.headers.get('origin');
  if (origin !== null && origin !== new URL(request.url).origin) {
    throw new RequestError(403, messages.method);
  }
}

export async function readJsonBytes(request, max = BODY_LIMIT) {
  const type = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
  if (type !== 'application/json') throw new RequestError(415, 'JSON形式で送信してください。');
  const declared = request.headers.get('content-length');
  if (declared !== null && (!/^\d+$/.test(declared) || Number(declared) > max)) {
    throw new RequestError(413, '送信内容が長すぎます。');
  }
  if (!request.body) throw new RequestError(400, messages.invalid);
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let total = 0;
  let body = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > max) {
        void reader.cancel().catch(() => {});
        throw new RequestError(413, '送信内容が長すぎます。');
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
    return JSON.parse(body);
  } catch (error) {
    if (error instanceof RequestError) throw error;
    throw new RequestError(400, messages.invalid);
  } finally {
    reader.releaseLock();
  }
}

export async function parseSubmission(request) {
  const body = await readJsonBytes(request);
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    throw new RequestError(400, messages.invalid);
  }
  const { id, mode, input } = body;
  if (typeof id !== 'string' || !problemsById.has(id)) {
    throw new RequestError(404, messages.notFound);
  }
  if ((mode !== 'question' && mode !== 'answer') || typeof input !== 'string') {
    throw new RequestError(400, messages.invalid);
  }
  const clean = input.normalize('NFC').trim();
  if (!clean.length || /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/u.test(clean)) {
    throw new RequestError(400, '質問または推理を入力してください。');
  }
  if (input.length > INPUT_LIMITS[mode] || clean.length > INPUT_LIMITS[mode]) {
    throw new RequestError(413, `${INPUT_LIMITS[mode]}文字以内で入力してください。`);
  }
  const submission = { id, mode, input: clean };
  if (mode === 'question' && needsQuestionReference(clean)) {
    const prior = body.prior_questions;
    if (prior !== undefined && (!Array.isArray(prior) || prior.length > MAX_PRIOR_QUESTIONS ||
        prior.some(value => typeof value !== 'string' || !value.trim() || value.length > INPUT_LIMITS.question ||
          /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/u.test(value)))) {
      throw new RequestError(400, messages.invalid);
    }
    submission.prior_questions = (prior || []).map(value => value.normalize('NFC').trim());
    if (submission.prior_questions.some(value => value.length > INPUT_LIMITS.question)) {
      throw new RequestError(400, messages.invalid);
    }
  }
  return submission;
}
