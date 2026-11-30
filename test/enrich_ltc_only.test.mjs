// node --test — /api/enrich (요양원 상세 보강 예약) 가 요양병원 행을 처리하지 않는지.
//  · 실제 API·DB 호출 없음: globalThis.fetch 를 가짜로 바꿔 요청만 기록한다.
//  · 혼합 데이터: DB 가 필터를 무시하고 요양원·요양병원을 섞어 돌려준 경우까지 확인.
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import handler, { isLtcTarget } from '../api/enrich.js';

const ENV_KEYS = ['SUPABASE_URL', 'SUPABASE_SECRET_KEY', 'SUPABASE_SERVICE_ROLE_KEY', 'DATA_GO_KR_KEY', 'CRON_SECRET'];
let savedEnv;
let savedFetch;

beforeEach(() => {
  savedEnv = Object.fromEntries(ENV_KEYS.map((k) => [k, process.env[k]]));
  savedFetch = globalThis.fetch;
  process.env.SUPABASE_URL = 'https://db.example.test';
  process.env.SUPABASE_SECRET_KEY = 'sb_secret_ThisIsAFakeSecretValue000';
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  process.env.DATA_GO_KR_KEY = 'fake-data-go-kr-key';
  delete process.env.CRON_SECRET;
});

afterEach(() => {
  for (const [k, v] of Object.entries(savedEnv)) {
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
  globalThis.fetch = savedFetch;
});

const LTC_GENERAL = JSON.stringify({
  response: { header: { resultCode: '00' }, body: { item: { locTelNo_1: '02', locTelNo_2: '123', locTelNo_3: '4567', hmPostNo: '01234' } } },
});
const LTC_CAPACITY = JSON.stringify({
  response: { header: { resultCode: '00' }, body: { item: { totPer: '30', maNowPer: '10', fmNowPer: '12' } } },
});

// DB 목록 응답(rows)을 정해 두고, 모든 요청을 기록하는 가짜 fetch
function installFakeFetch(rows) {
  const calls = [];
  globalThis.fetch = async (url, init = {}) => {
    const u = String(url);
    calls.push({ url: u, method: init.method || 'GET', body: init.body });
    let text = '[]';
    if (u.includes('apis.data.go.kr')) {
      text = u.includes('getAceptncNmprDetailInfoItem02') ? LTC_CAPACITY : LTC_GENERAL;
    } else if (u.includes('/rest/v1/facilities?') && (init.method || 'GET') === 'GET') {
      text = JSON.stringify(rows);
    }
    return { ok: true, status: 200, text: async () => text, headers: { get: () => null } };
  };
  return calls;
}

function fakeRes() {
  const r = { statusCode: 0, body: null };
  r.status = (c) => { r.statusCode = c; return r; };
  r.json = (b) => { r.body = b; return r; };
  return r;
}

const MIXED_ROWS = [
  { id: '11111111111', type_code: 'A03', sido: '서울특별시', domain: 'LTC' },
  { id: 'H-FAKEHOSPITAL1', type_code: '28', sido: '부산광역시', domain: 'HOSPITAL' },
  { id: '22222222222', type_code: 'A01', sido: '경기도', domain: 'LTC' },
  { id: 'H-FAKEHOSPITAL2', type_code: '28', sido: '전남광주', domain: 'HOSPITAL' },
  { id: '33333333333', type_code: 'A03', sido: '서울특별시' }, // domain 없음 → 처리하지 않음
];

test('isLtcTarget: 요양원만 true, 요양병원·domain 없음·H- id 는 false', () => {
  assert.equal(isLtcTarget({ id: '11111111111', domain: 'LTC' }), true);
  assert.equal(isLtcTarget({ id: 'H-FAKE', domain: 'HOSPITAL' }), false);
  assert.equal(isLtcTarget({ id: '11111111111', domain: 'HOSPITAL' }), false);
  assert.equal(isLtcTarget({ id: 'H-FAKE', domain: 'LTC' }), false);
  assert.equal(isLtcTarget({ id: '11111111111' }), false);
  assert.equal(isLtcTarget(null), false);
});

test('후보 조회에 domain=eq.LTC 조건이 들어간다', async () => {
  const calls = installFakeFetch([]);
  const res = fakeRes();
  await handler({ headers: {}, query: { limit: '10' } }, res);
  assert.equal(res.statusCode, 200);
  const list = calls.filter((c) => c.url.includes('/rest/v1/facilities?') && c.method === 'GET');
  assert.equal(list.length, 1);
  const qs = new URL(list[0].url).searchParams;
  assert.equal(qs.get('domain'), 'eq.LTC');
  assert.equal(qs.get('detail_synced_at'), 'is.null');
  assert.match(qs.get('select'), /domain/);
});

test('혼합 데이터: 요양병원은 API 호출·보강 표시 없이 건너뛰고, 요양원은 기존대로 처리', async () => {
  const calls = installFakeFetch(MIXED_ROWS);
  const res = fakeRes();
  await handler({ headers: {}, query: { limit: '10' } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.ok, true);
  assert.equal(res.body.picked, 5);
  assert.equal(res.body.processed, 2);
  assert.equal(res.body.skippedNonLtc, 3);
  assert.equal(res.body.updated, 2);
  assert.equal(res.body.errors, 0);

  // 공공 API 는 요양원 2곳만 호출(병원 id 로는 한 번도 호출 안 함)
  const apiCalls = calls.filter((c) => c.url.includes('apis.data.go.kr'));
  assert.ok(apiCalls.length > 0);
  for (const c of apiCalls) {
    const sym = new URL(c.url).searchParams.get('longTermAdminSym');
    assert.ok(['11111111111', '22222222222'].includes(sym), `unexpected API target ${sym}`);
  }

  // PATCH 는 요양원 2곳에만, 그리고 domain=eq.LTC 조건 포함
  const patches = calls.filter((c) => c.method === 'PATCH');
  assert.equal(patches.length, 2);
  const patchedIds = patches.map((c) => new URL(c.url).searchParams.get('id')).sort();
  assert.deepEqual(patchedIds, ['eq.11111111111', 'eq.22222222222']);
  for (const c of patches) {
    assert.equal(new URL(c.url).searchParams.get('domain'), 'eq.LTC');
    const body = JSON.parse(c.body);
    assert.ok(body.detail_synced_at);
    assert.equal(body.phone, '02-123-4567');
  }
  assert.equal(calls.some((c) => c.url.includes('H-FAKEHOSPITAL')), false);
});

test('요양병원만 있으면 아무것도 호출·수정하지 않는다', async () => {
  const calls = installFakeFetch(MIXED_ROWS.filter((r) => r.domain === 'HOSPITAL'));
  const res = fakeRes();
  await handler({ headers: {}, query: {} }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.processed, 0);
  assert.equal(res.body.skippedNonLtc, 2);
  assert.equal(calls.filter((c) => c.url.includes('apis.data.go.kr')).length, 0);
  assert.equal(calls.filter((c) => c.method === 'PATCH').length, 0);
});
