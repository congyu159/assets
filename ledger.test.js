'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const L = require('./ledger.js');

const now = '2024-03-01';
const entry = Object.freeze({
  id: 'desk-1',
  name: '耳机',
  category: '数码',
  icon: 'headphones',
  price: 100,
  date: '2024-02-28',
  warranty: '',
  note: '',
});
const backup = (items) => JSON.stringify({ format: 'wuli', version: 1, items });

test('经典脚本和 CommonJS 提供相同接口，今天用本地日历', () => {
  const window = {};
  class LocalClock extends Date {
    constructor(...args) {
      super(...(args.length ? args : [2024, 0, 3, 0, 1]));
    }
  }
  runInNewContext(readFileSync(require.resolve('./ledger.js'), 'utf8'), { window, Date: LocalClock });
  assert.deepEqual(Object.keys(window.Ledger), Object.keys(L));
  assert.equal(window.Ledger.today(), '2024-01-03');
  assert.equal(window.Ledger.metrics({ price: 99, date: '2024-01-03' }).days, 1);
  assert.match(L.today(), /^\d{4}-\d\d-\d\d$/);
});

test('当天按 1 天计算，跨闰日和夏令时不丢天数', () => {
  assert.deepEqual(L.metrics(entry, entry.date), { days: 1, daily: 100, warrantyDays: null });
  assert.deepEqual(L.metrics(entry, now), { days: 3, daily: 100 / 3, warrantyDays: null });
  const days = (date, end) => L.metrics({ ...entry, date }, end).days;
  assert.equal(days('2024-03-09', '2024-03-11'), 3);
  assert.equal(days('2024-11-02', '2024-11-04'), 3);
  assert.equal(days('2024-12-31', '2025-01-01'), 2);
  assert.equal(days('0099-12-31', '0100-01-01'), 2);
});

test('仅计入今天至 30 天内到期的保修，日均按每件分别计算后求和', () => {
  const list = ['', '2024-02-29', now, '2024-03-31', '2024-04-01'].map((warranty, i) => ({
    ...entry,
    warranty,
    id: String(i),
    price: i === 0 ? 0 : 100,
  }));
  list.push({ ...entry, id: 'new', price: 42, date: now });
  assert.deepEqual(
    list.map((item) => L.metrics(item, now).warrantyDays),
    [null, -1, 0, 30, 31, null],
  );
  assert.deepEqual(L.summary(list, now), { total: 442, daily: 400 / 3 + 42, count: 6, expiring: 2 });
  assert.deepEqual(L.summary([], now), { total: 0, daily: 0, count: 0, expiring: 0 });
});

test('校验日历真伪、日期顺序和金额分值', () => {
  for (const date of [
    '2024-03-02',
    '2024-02-30',
    '2023-02-29',
    '1900-02-29',
    '0000-01-01',
    '2024-2-1',
    '2024-01-32',
    '2024-13-01',
    '2024-02-21T00:00:00Z',
    null,
  ]) {
    assert.throws(() => L.validate({ ...entry, date }, now), /购买日期/);
  }
  for (const warranty of ['2024-02-27', '2024-02-31', ' ', false]) {
    assert.throws(() => L.validate({ ...entry, warranty }, now), /保修截止日/);
  }
  for (const price of [-1, 0.3, '100', Infinity, NaN, L.MAX_PRICE + 1, null]) {
    assert.throws(() => L.validate({ ...entry, price }, now), /购入金额/);
  }
  assert.equal(L.validate({ ...entry, price: 0 }, now).price, 0);
});

test('导入按白名单规范字段，去除额外属性，不改变原始对象', () => {
  const input = { ...entry, name: ' 耳机 ', note: '  旅行\n通勤  ', unknown: 'x' };
  const json = L.encode([input], now);
  assert.equal(JSON.parse(json).format, 'wuli');
  assert.deepEqual(L.decode('\uFEFF' + json, now), [{ ...entry, note: '旅行\n通勤' }]);
  assert.equal(input.name, ' 耳机 ');
  const plain = { ...entry, warranty: undefined, note: null };
  assert.deepEqual(L.validate(plain, now), entry);
  const extra = backup([entry]).replace('"name"', '"__proto__":{"polluted":true},"name"');
  assert.deepEqual(L.decode(extra, now), [entry]);
  assert.equal({}.polluted, undefined);
});

test('限制编号、名称、分类、图标、备注和隐藏字符，允许表情符号', () => {
  const bad = [
    { id: '' },
    { id: '__proto__' },
    { id: 'constructor' },
    { id: 'prototype' },
    { id: 'a/b' },
    { id: 'x'.repeat(65) },
    { category: '电脑' },
    { icon: 'laptop.png' },
    { name: '   ' },
    { name: '电脑\n手机' },
    { name: 'x'.repeat(49) },
    { note: 'x'.repeat(301) },
    { note: '\u202E' },
    { note: '\udc00' },
    { note: {} },
  ];
  for (const patch of bad) assert.throws(() => L.validate({ ...entry, ...patch }, now));
  const valid = { ...entry, name: '🎧'.repeat(48), note: '😀'.repeat(300), id: 'a'.repeat(64) };
  assert.deepEqual(L.validate(valid, now), valid);
});

test('整批拒绝错误版本、重复编号、损坏内容和超量备份', () => {
  for (const invalid of [
    'xx',
    'null',
    '[]',
    '{}',
    '{"format":"wuli","version":2,"items":[]}',
    backup(null),
    backup([null]),
    backup([{ ...entry, price: '100' }]),
  ]) {
    assert.throws(() => L.decode(invalid, now));
  }
  assert.throws(() => L.encode([entry, entry], now), /第 2 件物品.*重复/);
  assert.throws(() => L.decode(backup([entry, entry]), now), /重复/);
  assert.throws(() => L.decode(' '.repeat(L.MAX_JSON_LENGTH + 1), now), /过大/);
  assert.throws(() => L.decode(backup(Array(L.MAX_ITEMS + 1).fill(entry)), now), /最多/);
  assert.throws(() => L.encode(Array(1), now), /物品格式/);
});

test('上限数量与金额仍可精确求和，并且最大长度备份可重新读入', () => {
  const items = Array.from({ length: L.MAX_ITEMS }, (_, i) => ({
    ...entry,
    id: String(i).padStart(64, 'x'),
    name: '📷'.repeat(48),
    note: '🎧'.repeat(300),
    price: L.MAX_PRICE,
    warranty: '9999-12-31',
  }));
  const encoded = L.encode(items, now);
  assert.ok(encoded.length < L.MAX_JSON_LENGTH);
  const result = L.summary(L.decode(encoded, now), now);
  assert.ok(Number.isSafeInteger(result.total));
  assert.equal(result.total, L.MAX_ITEMS * L.MAX_PRICE);
});
