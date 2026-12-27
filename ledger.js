// 物历 · 金额统一用分，展示时才换算为元并四舍五入。
(() => {
  'use strict';

  const MAX_ITEMS = 2000;
  const MAX_PRICE = 99_999_999_999;
  const MAX_JSON_LENGTH = 4 * 1024 * 1024;
  const categories = new Set(['数码', '家居', '出行', '兴趣', '其他']);
  const icons = new Set([
    'laptop',
    'phone',
    'camera',
    'headphones',
    'watch',
    'bike',
    'coffee',
    'chair',
    'gamepad',
    'box',
    'tablet',
    'speaker',
  ]);

  function today() {
    const d = new Date();
    return [
      String(d.getFullYear()).padStart(4, '0'),
      String(d.getMonth() + 1).padStart(2, '0'),
      String(d.getDate()).padStart(2, '0'),
    ].join('-');
  }

  // 以当地年月日为准，用 UTC 零点做差，避免夏令时产生 23 或 25 小时的日子。
  function dayNumber(value, label) {
    if (typeof value !== 'string' || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value)) {
      throw new Error(label + '应为 YYYY-MM-DD 格式');
    }
    const stamp = Date.parse(value + 'T00:00:00Z');
    if (!Number.isFinite(stamp) || new Date(stamp).toISOString().slice(0, 10) !== value) {
      throw new Error(label + '不是有效的日期');
    }
    return stamp / 86400000;
  }

  function compute(item, now) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new Error('物品格式不正确');
    }
    if (!Number.isSafeInteger(item.price) || item.price < 0 || item.price > MAX_PRICE) {
      throw new Error('购入金额应为 0 至 999,999,999.99 元，最多两位小数');
    }
    const start = dayNumber(item.date, '购买日期');
    if (start > now) throw new Error('购买日期不能晚于今天');
    const days = now - start + 1;
    let warrantyDays = null;
    if (item.warranty != null && item.warranty !== '') {
      const end = dayNumber(item.warranty, '保修截止日');
      if (end < start) throw new Error('保修截止日不能早于购买日期');
      warrantyDays = end - now;
    }
    return { days, daily: item.price / days, warrantyDays };
  }

  function metrics(item, asOf = today()) {
    return compute(item, dayNumber(asOf, '统计日期'));
  }

  function cleanText(value, label, max, multiline = false) {
    if (
      typeof value !== 'string' ||
      /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(value) ||
      (!multiline && /[\t\n\r\u2028\u2029]/.test(value))
    ) {
      throw new Error(label + '包含无效字符');
    }
    const text = value.trim();
    if (text.length > 2 * max || Array.from(text).length > max) {
      throw new Error(label + '最多 ' + max + ' 个字');
    }
    return text;
  }

  function normalize(item, now) {
    compute(item, now);
    const { id, category, icon, price, date } = item;
    if (
      typeof id !== 'string' ||
      !/^[A-Za-z0-9_-]{1,64}$/.test(id) ||
      id === 'prototype' ||
      Object.prototype.hasOwnProperty.call(Object.prototype, id)
    ) {
      throw new Error('物品编号无效');
    }
    const name = cleanText(item.name, '物品名称', 48);
    if (!name) throw new Error('请填写物品名称');
    if (!categories.has(category)) throw new Error('物品分类无效');
    if (!icons.has(icon)) throw new Error('物品图标无效');
    const note = cleanText(item.note ?? '', '备注', 300, true);
    return { id, name, category, price, date, warranty: item.warranty ?? '', note, icon };
  }

  function validate(item, asOf = today()) {
    return normalize(item, dayNumber(asOf, '统计日期'));
  }

  function checkSize(items) {
    if (!Array.isArray(items)) throw new Error('物品列表格式不正确');
    // 两个上限的乘积小于 Number.MAX_SAFE_INTEGER，全部条目相加仍是精确的整数。
    if (items.length > MAX_ITEMS) throw new Error('最多可记录 ' + MAX_ITEMS + ' 件物品');
  }

  function summary(items, asOf = today()) {
    checkSize(items);
    const now = dayNumber(asOf, '统计日期');
    let total = 0,
      daily = 0,
      expiring = 0;
    for (const item of items) {
      const m = compute(item, now);
      total += item.price;
      daily += m.daily;
      if (m.warrantyDays !== null && m.warrantyDays >= 0 && m.warrantyDays <= 30) expiring++;
    }
    return { total, daily, count: items.length, expiring };
  }

  function normalizeAll(items, asOf) {
    checkSize(items);
    const now = dayNumber(asOf, '统计日期');
    const ids = new Set();
    const result = [];
    for (const item of items) {
      try {
        const entry = normalize(item, now);
        if (ids.has(entry.id)) throw new Error('物品编号重复');
        ids.add(entry.id);
        result.push(entry);
      } catch (error) {
        throw new Error('第 ' + (result.length + 1) + ' 件物品有误，' + error.message);
      }
    }
    return result;
  }

  function encode(items, asOf = today()) {
    return JSON.stringify({ format: 'wuli', version: 1, items: normalizeAll(items, asOf) });
  }

  function decode(text, asOf = today()) {
    if (typeof text !== 'string') throw new Error('请提供 JSON 文本');
    if (text.length > MAX_JSON_LENGTH) throw new Error('备份文件过大');
    let data;
    try {
      data = JSON.parse(text.replace(/^\uFEFF/, ''));
    } catch {
      throw new Error('备份内容不是有效的 JSON');
    }
    if (data?.format !== 'wuli' || data.version !== 1) {
      throw new Error('仅支持物历第 1 版备份');
    }
    return normalizeAll(data.items, asOf);
  }

  const api = Object.freeze({
    today,
    validate,
    metrics,
    summary,
    encode,
    decode,
    MAX_ITEMS,
    MAX_PRICE,
    MAX_JSON_LENGTH,
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.Ledger = api;
})();
