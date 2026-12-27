(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const L = window.Ledger;
  const paths = {
    items: 'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
    insights: 'M10 3a9 9 0 1 0 11 11H10zM14 2v8h8a9 9 0 0 0-8-8Z',
    warranty: 'M12 2l8 3v6c0 6-5 9-8 11-3-2-8-5-8-11V5z M8 11l3 3 5-5',
    save: 'M5 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5z M3 9h18M9 13h6',
    eye: 'M2 12q10-16 20 0-10 16-20 0Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    hidden: 'M3 3l18 18M6 6q-3 2-4 6 6 10 14 7M10 5q7-2 12 7l-2 3M9 10q-2 6 5 5',
    plus: 'M12 5v14M5 12h14',
    search: 'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0M16 16l5 5',
    sort: 'M7 4v16l-4-4M12 6h10M12 11h7M12 16h4',
    down: 'M6 9l6 6 6-6',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    list: 'M3 5h2m5 0h11M3 12h2m5 0h11M3 19h2m5 0h11',
    back: 'M14 6l-6 6 6 6',
    close: 'M5 5l14 14M19 5 5 19',
    right: 'M9 6l6 6-6 6',
    coin: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 7l4 5 4-5m-8 5h8m-8 3h8m-4-3v6',
    lock: 'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',
    out: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    upload: 'M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5',
    calendar: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-12 5h3',
    check: 'M4 12l5 5L20 6',
  };
  const ico = (name) =>
    `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
  const art = { ...window.artA, ...window.artB };
  const names = {
    camera: '相机',
    headphones: '耳机',
    laptop: '电脑',
    phone: '手机',
    bike: '自行车',
    coffee: '咖啡机',
    chair: '座椅',
    speaker: '音箱',
    watch: '手表',
    tablet: '平板',
    gamepad: '游戏手柄',
    box: '收纳箱',
  };
  const palette = {
    camera: '#f9ecd8',
    headphones: '#e2ebf9',
    laptop: '#ebe8f7',
    phone: '#fbe5dd',
    bike: '#e2eef3',
    coffee: '#f8e8dd',
    chair: '#e8eedc',
    speaker: '#e0f0ed',
    watch: '#e5eddb',
    tablet: '#f2e4f2',
    gamepad: '#e7e6f7',
    box: '#f5e9d2',
  };
  const groups = { 数码: '#849fd5', 家居: '#98b088', 出行: '#f4bd53', 兴趣: '#ec9070', 其他: '#b3a4cc' };
  const artTag = (key) =>
    `<svg class="art" viewBox="0 0 200 140" aria-hidden="true" fill="none" stroke="#292821" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${art[key]}</svg>`;
  const escape = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const int = (n) => n.toLocaleString('en-US');
  const cash = (n, precise = false) =>
    masked
      ? '••••'
      : (n / 100).toLocaleString('en-US', {
          minimumFractionDigits: precise || n % 100 ? 2 : 0,
          maximumFractionDigits: 2,
        });
  const priceTag = (n) => `¥${cash(n)}`;
  const dailyTag = (n) => (!masked && n > 0 && n < 1 ? '不足 ¥0.01' : '¥' + cash(n, true));
  function cents(input) {
    const m = /^(\d{1,9})(?:\.(\d{0,2}))?$/.exec(input.trim());
    if (!m) throw new Error('请输入有效金额，最多 9 位整数、2 位小数');
    return Number(m[1]) * 100 + Number((m[2] || '').padEnd(2, '0'));
  }
  const offset = (iso, n) =>
    new Date(Date.parse(iso + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
  const dataKey = 'wuli.v1';
  const prefKey = 'wuli.ui.v1';
  let date = L.today(),
    mine = [],
    demo = true,
    masked = false,
    layout = 'grid';
  let original = null,
    storageOK = true,
    category = '全部',
    currentTab = 'items',
    limit = 24;
  let pending = null,
    toastTimer;
  const dialog = $('modal');
  function samples() {
    return [
      ['camera', '富士 X-T5', '兴趣', 9299, 426, 16, '周末带着它去街头散步。'],
      ['headphones', '索尼 WH-1000XM5', '数码', 1999, 617, -252, '通勤和剪辑时使用。'],
      ['coffee', '意式咖啡机', '家居', 1699, 205, 160, '每天一杯拿铁。'],
      ['bike', '城市通勤车', '出行', 2499, 747, null, '骑车去看日落。'],
      ['laptop', 'MacBook Air 13″', '数码', 7299, 963, -598, '出门工作用的轻薄本。'],
      ['chair', '单人阅读椅', '家居', 1299, 388, null, '靠近窗户的阅读角。'],
      ['watch', '运动手表', '数码', 1799, 341, 24, '记录每一次跑步。'],
      ['gamepad', '无线游戏手柄', '兴趣', 399, 108, 257, '周末和朋友一起玩。'],
    ].map(([icon, name, category, price, days, left, note]) => ({
      id: 'demo-' + icon,
      name,
      category,
      price: price * 100,
      date: offset(date, 1 - days),
      warranty: left == null ? '' : offset(date, left),
      note,
      icon,
    }));
  }
  function warn(message) {
    storageOK = false;
    $('warning').textContent = message;
    $('warning').hidden = false;
  }
  function read() {
    try {
      original = localStorage.getItem(dataKey);
    } catch {
      warn('浏览器禁止了本地存储。本次记录会在关闭后丢失，请及时导出备份。');
      return;
    }
    try {
      if (original !== null) {
        mine = L.decode(original);
        demo = false;
      }
    } catch {
      warn('本机记录无法读取，已保留原始数据并暂停写入。请从备份菜单下载原始数据。');
    }
    try {
      const pref = JSON.parse(localStorage.getItem(prefKey) || '{}');
      masked = pref.masked === true;
      layout = pref.layout === 'list' ? 'list' : 'grid';
      if (typeof pref.demo === 'boolean' && storageOK) demo = pref.demo;
    } catch {
      /* 界面偏好损坏时沿用默认值 */
    }
  }
  function remember() {
    try {
      localStorage.setItem(prefKey, JSON.stringify({ demo, layout, masked }));
    } catch {}
  }
  function persist(next) {
    const encoded = L.encode(next);
    if (!storageOK && original !== null) throw new Error('当前账本处于只读状态，请先下载原始数据');
    if (storageOK) {
      let last;
      try {
        last = localStorage.getItem(dataKey);
      } catch {
        throw new Error('无法访问本地存储，未保存');
      }
      if (last !== original) throw new Error('其他窗口已更新账本。请刷新页面后再操作');
      try {
        localStorage.setItem(dataKey, encoded);
      } catch {
        throw new Error('本地空间不足或无法写入，未保存');
      }
      original = encoded;
    }
    mine = next;
    demo = false;
    remember();
  }
  const rows = () => (demo ? samples() : mine).map((x) => ({ ...x, ...L.metrics(x, date) }));
  const find = (id) => rows().find((x) => x.id === id);
  const by = {
    default: () => 0,
    latest: (a, b) => a.days - b.days,
    old: (a, b) => b.days - a.days,
    price: (a, b) => b.price - a.price,
    daily: (a, b) => b.daily - a.daily,
  };
  function toast(message) {
    $('toast').textContent = message;
    $('toast').classList.add('shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('toast').classList.remove('shown'), 3000);
  }
  function showError(err) {
    if (dialog.open && $('error')) {
      $('error').textContent = err.message;
      $('error').hidden = false;
      $('error').scrollIntoView({ block: 'nearest' });
    } else toast(err.message);
  }
  function reset() {
    category = '全部';
    $('query').value = '';
    $('sort').value = 'default';
    limit = 24;
  }
  function draw() {
    const all = rows(),
      totals = L.summary(all, date);
    $('tabs').innerHTML = [
      ['items', '物品库'],
      ['insights', '数据统计'],
      ['warranty', '保修日历'],
    ]
      .map(
        ([id, title]) =>
          `<button data-act="page" data-id="${id}" aria-pressed="${currentTab === id}">${ico(id)}${title}</button>`,
      )
      .join('');
    $('book').innerHTML = (demo ? '示例账本' : '我的账本') + ico('down');
    $('footnote').textContent = demo
      ? '当前展示的是示例，添加物品即可开始自己的账本。'
      : '数据仅存在当前浏览器，请定期备份。';
    $('eye').innerHTML = ico(masked ? 'hidden' : 'eye');
    $('eye').setAttribute('aria-label', masked ? '显示金额' : '隐藏金额');
    const amount = cash(totals.total, true);
    $('total').innerHTML = masked
      ? '••••••'
      : `<span>¥</span>${amount.split('.')[0]}<small>.${amount.split('.')[1]}</small>`;
    $('total').className = amount.length > 14 ? 'compact' : amount.length > 10 ? 'medium' : '';
    $('stats').innerHTML = [
      ['items', '物品数量', int(totals.count) + '<small> 件</small>', 'items'],
      ['coin', '日均成本', dailyTag(totals.daily), 'insights'],
      ['warranty', '30 天内过保', totals.expiring + '<small> 件</small>', 'warranty'],
    ]
      .map(
        ([icon, label, v, id]) =>
          `<button data-act="page" data-id="${id}"><span>${ico(icon)}${label}</span><strong>${v}</strong></button>`,
      )
      .join('');
    for (const id of ['items', 'insights', 'warranty']) {
      $(id).hidden = currentTab !== id;
      if (id !== currentTab && id !== 'items') $(id).replaceChildren();
    }
    if (currentTab === 'items') drawItems(all);
    else {
      $('cards').replaceChildren();
      if (currentTab === 'insights') drawInsights(all, totals);
      else drawWarranty(all);
    }
  }
  function empty(filtered) {
    return `<div class="empty">${artTag(filtered ? 'camera' : 'box')}<h2>${filtered ? '没找到匹配的物品' : '从第一件物品开始'}</h2>
    <p>${filtered ? '换一个关键词，或清除分类与搜索条件。' : '记下买入价和日期，看看它每天花了多少钱。'}</p>
    <button class="primary" data-act="${filtered ? 'reset' : 'add'}">${filtered ? '清除筛选' : '添加物品'}</button></div>`;
  }
  function drawItems(all = rows()) {
    const q = $('query').value.trim().toLowerCase();
    const visible = all
      .filter(
        (x) =>
          (category === '全部' || x.category === category) &&
          (x.name + ' ' + x.note + ' ' + names[x.icon]).toLowerCase().includes(q),
      )
      .sort(by[$('sort').value]);
    $('filters').innerHTML = ['全部', ...Object.keys(groups)]
      .map(
        (c) =>
          `<button data-act="category" data-id="${c}" aria-pressed="${category === c}">${c}</button>`,
      )
      .join('');
    document
      .querySelectorAll('.layouts button')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.act === layout));
    $('cards').className = layout;
    $('cards').innerHTML = visible.length
      ? visible
          .slice(0, limit)
          .map(
            (x) => `
    <button class="card" data-act="open" data-id="${x.id}">
      <div class="picture" style="background:${palette[x.icon]}">${artTag(x.icon)}
        <span class="tag">${x.category}</span>
      </div>
      <div class="card-info"><strong class="item-name">${escape(x.name)}</strong><b>${priceTag(x.price)}</b>
        <span>已陪伴 ${int(x.days)} 天</span><span>日均 ${dailyTag(x.daily)}</span></div>
    </button>`,
          )
          .join('')
      : empty(all.length > 0);
    $('more').innerHTML =
      limit < visible.length
        ? `<button class="soft" data-act="more">再显示 ${Math.min(24, visible.length - limit)} 件</button>`
        : '';
  }
  function drawInsights(all, t) {
    if (!all.length) {
      $('insights').innerHTML = empty(false);
      return;
    }
    const data = Object.keys(groups)
      .map((c) => {
        const items = all.filter((x) => x.category === c);
        return { c, n: items.length, value: items.reduce((s, x) => s + x.price, 0) };
      })
      .filter((d) => d.n)
      .sort((a, b) => b.value - a.value);
    let end = 0;
    const gradient = data
      .map((d) => {
        const start = end;
        end += t.total ? (100 * d.value) / t.total : 0;
        return `${groups[d.c]} ${start}% ${end}%`;
      })
      .join(',');
    const high = all.slice().sort(by.daily).slice(0, 5);
    $('insights').innerHTML = `<div class="panels"><article>
    <h2>购入金额分布</h2><div class="chart">
    <div class="ring" style="background:${t.total ? 'conic-gradient(' + gradient + ')' : '#eee'}"><div><b>${data.length}</b>个分类</div></div>
    <div class="legend">${data.map((d) => `<div><i style="background:${groups[d.c]}"></i>${d.c} <small>${t.total ? ((100 * d.value) / t.total).toFixed(1) : 0}%</small><b>${priceTag(d.value)}</b></div>`).join('')}</div></div>
    </article><article><h2>日均成本排行</h2>
    ${high
      .map(
        (
          x,
        ) => `<button class="rank" data-act="open" data-id="${x.id}">${artTag(x.icon)}<div><div class="item-name">${escape(x.name)}</div>
      <div class="line"><div style="width:${high[0].daily ? (100 * x.daily) / high[0].daily : 0}%;background:${groups[x.category]}"></div></div></div><b>${dailyTag(x.daily)}</b></button>`,
      )
      .join('')}
    </article></div><p class="info">单件日均成本 = 购入价 ÷ 持有天数（含购买当天）。总日均成本是各件日均成本之和，按原始数值相加后取两位小数。购入总额不代表当前市值。</p>`;
  }
  const status = (d) =>
    d === null ? '未填写' : d < 0 ? '已过保' : d === 0 ? '今天到期' : '剩余 ' + int(d) + ' 天';
  function drawWarranty(all) {
    if (!all.length) {
      $('warranty').innerHTML = empty(false);
      return;
    }
    const sets = [
      ['30 天内到期', (d) => d != null && d >= 0 && d <= 30],
      ['保修中（超过 30 天）', (d) => d > 30],
      ['已过保', (d) => d < 0],
      ['未填写保修期', (d) => d === null],
    ];
    $('warranty').innerHTML =
      sets
        .map(([title, test], index) => {
          const entries = all
            .filter((x) => test(x.warrantyDays))
            .sort((a, b) => (a.warrantyDays - b.warrantyDays) * (index === 2 ? -1 : 1));
          if (!entries.length && index) return '';
          return `<article><h2>${title} <small>${entries.length} 件</small></h2>
      ${
        entries
          .map(
            (x) => `<button class="event" data-act="open" data-id="${x.id}">${artTag(x.icon)}
       <span class="item-name">${escape(x.name)}</span><span>${x.warranty || '—'}</span>
       <b class="${index === 0 ? 'soon' : ''}">${status(x.warrantyDays)}</b>${ico('right')}</button>`,
          )
          .join('') || '<p>近期没有即将过保的物品。</p>'
      }</article>`;
        })
        .join('') + '<p class="info">保修日期根据你的记录计算。打开物历时更新，不会发送系统通知。</p>';
  }

  // Each action that replaces or deletes saved data gets its own review step.
  function modal(title, body) {
    dialog.innerHTML = `<div class="modal-top"><h2 id="modalTitle">${title}</h2>
    <button class="iconBtn" aria-label="关闭" data-act="close">${ico('close')}</button></div>
    <div class="modal-body">${body}<p class="error" id="error" hidden role="alert"></p></div>`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector('[autofocus]')?.focus();
  }
  function switcher() {
    modal(
      '切换账本',
      `<div class="choices">
    <button data-act="mine">${ico('items')}<span>我的账本<small>本机记录 · ${mine.length} 件物品</small></span>${!demo ? ico('check') : ''}</button>
    <button data-act="demo">${ico('grid')}<span>示例账本<small>8 件虚构物品，供体验功能</small></span>${demo ? ico('check') : ''}</button>
    </div><p class="info">两个账本完全独立，可以随时切换。新增的物品只会保存到「我的账本」。</p>`,
    );
  }
  function detail(x) {
    modal(
      '物品详情',
      `<div class="detail-art" style="background:${palette[x.icon]}">${artTag(x.icon)}</div>
    <h2 class="detail-title">${escape(x.name)}</h2>
    <p class="subtitle">${x.category} · ${x.date} 购入</p>
    <div class="summary"><div>购入价<b>${priceTag(x.price)}</b></div><div>已陪伴<b>${int(x.days)} 天</b></div><div>日均成本<b>${dailyTag(x.daily)}</b></div></div>
    <p class="note">${ico('warranty')}<span>${x.warranty ? x.warranty + ' 到期 · ' + status(x.warrantyDays) : '未填写保修截止日'}</span></p>
    ${x.note ? `<p class="memo">${escape(x.note)}</p>` : ''}
    ${
      !masked && x.price
        ? `<div class="goal"><label for="target">想把日均成本降到多少？</label>
      <div><span>¥</span><input id="target" inputmode="decimal" maxlength="12" value="${Math.max(0.01, Math.floor(x.daily / 2) / 100)}"><span>/ 天</span></div>
      <output id="goalText" for="target"></output></div>`
        : ''
    }
    <div class="buttons">${
      demo
        ? `<button class="primary" data-act="copy" data-id="${x.id}">用作添加模板</button>`
        : `<button class="danger-text" data-act="delete" data-id="${x.id}">删除</button>
    <button class="primary" data-act="edit" data-id="${x.id}">编辑物品</button>`
    }</div>`,
    );
    if ($('target')) {
      function calc() {
        try {
          const value = cents($('target').value);
          if (!value) throw new Error('请输入大于 0 的日均金额');
          const more = Math.ceil(x.price / value) - x.days;
          $('goalText').textContent =
            more <= 0
              ? '已达到目标。'
              : more > 365000
                ? '还需 ' + int(more) + ' 天'
                : `再用 ${int(more)} 天，预计 ${offset(date, more)} 达到目标。`;
        } catch (e) {
          $('goalText').textContent = e.message;
        }
      }
      $('target').oninput = calc;
      calc();
    }
  }
  function edit(x, copy = false) {
    const editing = !!x && !copy;
    const blank = { name: '', category: '数码', icon: 'laptop', date, price: 0, warranty: '', note: '' };
    const item = copy ? { ...blank, icon: x.icon, name: x.name, category: x.category } : x || blank;
    modal(
      editing ? '编辑物品' : '添加物品',
      `<form id="editor">
    ${demo ? '<p class="notice">保存到「我的账本」，不混入示例数据。</p>' : ''}
    <fieldset><legend>选择插图</legend><div class="picker">${Object.entries(names)
      .map(
        ([key, n]) => `
      <label title="${n}"><input type="radio" name="icon" value="${key}" aria-label="${n}" ${item.icon === key ? 'checked' : ''}>
      ${artTag(key)}</label>`,
      )
      .join('')}</div></fieldset>
    <label>物品名称<input name="name" required autofocus placeholder="例如，降噪耳机" maxlength="48" value="${escape(item.name)}"></label>
    <div class="two">
      <label>分类<select name="category">${Object.keys(groups)
        .map((c) => `<option ${c === item.category ? 'selected' : ''}>${c}</option>`)
        .join('')}</select></label>
      <label>购入价（元）<input name="price" inputmode="decimal" placeholder="0.00" maxlength="12" required value="${editing ? (item.price / 100).toFixed(2) : ''}"></label>
      <label>购入日期<input type="date" name="date" required max="${date}" value="${item.date}"></label>
      <label>保修截止日 <small>选填</small><input type="date" name="warranty" min="${item.date}" value="${item.warranty}"></label>
    </div>
    <label>备注 <small>选填</small><textarea name="note" rows="2" maxlength="300" placeholder="记录购买渠道、使用感受…">${escape(item.note)}</textarea></label>
    <div class="buttons"><button type="button" data-act="close" class="soft">取消</button>
      <button type="submit" class="primary">${editing ? '保存修改' : '保存物品'}</button></div>
  </form>`,
    );
    const form = $('editor');
    form.elements.date.onchange = () => (form.elements.warranty.min = form.elements.date.value);
    form.onsubmit = (e) => {
      e.preventDefault();
      try {
        const fields = Object.fromEntries(new FormData(form));
        const id = editing
          ? item.id
          : 'i' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
        const row = L.validate({ ...fields, id, price: cents(fields.price) });
        persist(editing ? mine.map((v) => (v.id === id ? row : v)) : [row, ...mine]);
        if (!editing) {
          reset();
          currentTab = 'items';
          window.scrollTo(0, 0);
        }
        dialog.close();
        draw();
        toast(
          storageOK ? (editing ? '修改已保存' : '已添加到我的账本') : '仅保存在当前页面，请导出备份',
        );
      } catch (err) {
        showError(err);
      }
    };
  }
  function confirmDelete(x) {
    modal(
      '删除物品',
      `<p>确定从我的账本中删除「${escape(x.name)}」？删除后无法撤销。</p>
    <div class="buttons"><button class="soft" data-act="open" data-id="${x.id}">取消</button>
    <button class="danger" data-act="remove" data-id="${x.id}">确认删除</button></div>`,
    );
  }
  function backup() {
    const raw = !storageOK && original !== null;
    modal(
      '备份与恢复',
      `<p class="info">物历只在当前浏览器保存记录。清理浏览器数据、移动离线文件或更换设备前，请先导出备份。</p>
    <div class="choices">
      <button data-act="export">${ico('out')}<span>${raw ? '下载原始数据' : '导出我的账本'}<small>${raw ? '保留未能正常读取的记录' : mine.length + ' 件物品 · JSON 文件，不含示例'}</small></span>${ico('right')}</button>
      ${
        raw
          ? ''
          : `<button data-act="import">${ico('upload')}<span>从备份恢复<small>先核对件数与金额，再确认替换</small></span>${ico('right')}</button>
      <input type="file" id="file" accept=".json,application/json" hidden>`
      }</div>
    <p class="notice">备份包含未加密的金额和备注，请保存在私人位置。</p>`,
    );
    if (!$('file')) return;
    $('file').onchange = async (e) => {
      const f = e.target.files[0];
      e.target.value = '';
      if (!f) return;
      try {
        if (f.size > 3 * L.MAX_JSON_LENGTH) throw new Error('备份文件过大');
        const bytes = await f.arrayBuffer();
        let json;
        try {
          json = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
        } catch {
          throw new Error('备份编码已损坏，请选择有效的 UTF-8 文件');
        }
        const items = L.decode(json);
        if (!dialog.open || !e.target.isConnected) return;
        pending = items;
        const t = L.summary(items);
        modal(
          '确认恢复',
          `<p>备份中有 <b>${t.count} 件</b>物品，购入总额为 <b>${priceTag(t.total)}</b>。</p>
        <p class="notice">确认后将替换「我的账本」中的 ${mine.length} 件物品，原记录无法撤销。${mine.length ? '建议先导出当前账本。' : ''}</p>
        <div class="buttons"><button class="soft" data-act="backup">返回</button><button class="primary" data-act="restore">确认替换</button></div>`,
        );
      } catch (err) {
        if (e.target.isConnected) showError(err);
      }
    };
  }
  function download() {
    const raw = !storageOK && original !== null;
    const blob = new Blob([raw ? original : L.encode(mine)], { type: 'application/json' });
    const a = document.createElement('a');
    a.download = `物历-${raw ? '原始数据' : '我的账本'}-${date}.json`;
    a.href = URL.createObjectURL(blob);
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }
  function switchBook(isDemo) {
    demo = isDemo;
    currentTab = 'items';
    reset();
    remember();
    dialog.close();
    draw();
  }
  const actions = {
    add: () => edit(),
    open: (id) => detail(find(id)),
    edit: (id) => edit(find(id)),
    copy: (id) => edit(find(id), true),
    delete: (id) => confirmDelete(find(id)),
    remove: (id) => {
      persist(mine.filter((x) => x.id !== id));
      dialog.close();
      draw();
      toast('物品已删除');
    },
    close: () => dialog.close(),
    book: switcher,
    mine: () => switchBook(false),
    demo: () => switchBook(true),
    privacy: () => {
      masked = !masked;
      remember();
      draw();
    },
    page: (id) => {
      currentTab = id;
      reset();
      draw();
      window.scrollTo(0, 0);
    },
    category: (id) => {
      category = id;
      limit = 24;
      drawItems();
    },
    grid: () => {
      layout = 'grid';
      remember();
      drawItems();
    },
    list: () => {
      layout = 'list';
      remember();
      drawItems();
    },
    more: () => {
      limit += 24;
      drawItems();
    },
    reset: () => {
      reset();
      drawItems();
    },
    backup,
    export: download,
    import: () => $('file').click(),
    restore: () => {
      if (!pending) return;
      persist(pending);
      switchBook(false);
      toast(storageOK ? '已恢复我的账本' : '仅恢复到当前页面，请保留原备份');
    },
  };
  document.addEventListener('click', (e) => {
    const control = e.target.closest('[data-act]');
    if (!control) return;
    try {
      actions[control.dataset.act](control.dataset.id);
    } catch (err) {
      showError(err);
    }
  });
  dialog.addEventListener('close', () => {
    pending = null;
    dialog.replaceChildren();
  });
  dialog.addEventListener('click', (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close();
  });
  $('query').oninput = () => {
    limit = 24;
    drawItems();
  };
  $('sort').onchange = () => {
    limit = 24;
    drawItems();
  };
  document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = ico(el.dataset.icon)));
  document.querySelector('.brand').onclick = (e) => {
    e.preventDefault();
    actions.page('items');
  };
  function newDay() {
    const next = L.today();
    if (date !== next && !dialog.open && mine.every((x) => x.date <= next)) {
      date = next;
      draw();
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) newDay();
  });
  window.addEventListener('storage', (e) => {
    if (storageOK && (e.key === dataKey || e.key === null)) {
      $('warning').textContent = '其他窗口改动了账本，请刷新页面查看最新内容。';
      $('warning').hidden = false;
    }
  });
  setInterval(newDay, 60000);
  read();
  draw();
})();
