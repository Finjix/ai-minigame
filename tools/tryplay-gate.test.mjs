import assert from 'node:assert/strict';
import test from 'node:test';
import { assertAllOffline } from './tryplay-gate.mjs';

const appid = 'wx-test';
const version = (version_id, state) => ({ appid, version_id, state });
const page = (total_count, ...version_list) => ({ total_count, version_list });
const check = (...pages) => assertAllOffline(appid, index => pages[index]);

test('明确无历史或所有页均已下线时放行', async () => {
  assert.equal(await check(page(0)), 0);
  assert.equal(await check(page(2, version(2, 3)), page(2, version(1, 3))), 2);
});

test('最新版本已下线，后页仍有旧版在线时拦截并提示 ID', async () => {
  await assert.rejects(check(page(2, version(2, 3)), page(2, version(1, 2))), /ID 1 .*须先下线/);
});

test('发布中、未知或缺失的状态均拦截', async () => {
  await assert.rejects(check(page(1, version(1, 1))), /发布中/);
  for (const state of [0, 4, undefined, '3']) {
    await assert.rejects(check(page(1, version(1, state))), /状态未知/);
  }
});

test('禁止把缺页、重复记录、AppID 不符或请求失败当作无旧版', async () => {
  const old = version(1, 3);
  for (const pages of [
    [{ total_count: 0 }], [{ version_list: [] }], [page(0, old)],
    [page(2, old), page(2)], [page(2, old), page(1, old)], [page(2, old), page(2, old)],
    [page(1, { ...old, appid: 'other' })], [page(1, { ...old, version_id: null })],
  ]) {
    await assert.rejects(check(...pages), /禁止上线/);
  }
  await assert.rejects(assertAllOffline(appid, async () => { throw new Error('查询失败'); }), /查询失败/);
});
