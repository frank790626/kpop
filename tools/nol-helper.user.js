// ==UserScript==
// @name         NOL 國際版預選小幫手
// @namespace    https://github.com/frank790626/kpop
// @version      1.1.1
// @description  在 NOL (world.nol.com，原 Interpark Global) 商品頁預先選好日期、場次，開賣時自動點「Buy Now / Book Now / 예매하기」；進入訂票視窗後依你輸入的座位等級／區域名稱自動點選。驗證碼、選位與付款仍由你自己操作。
// @match        https://world.nol.com/*
// @match        https://*.nol.com/*
// @match        https://*.interpark.com/*
// @match        https://*.globalinterpark.com/*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// ==/UserScript==

// 說明：
// - 只靠畫面上的「文字」找按鈕，不依賴網站內部 class，NOL 改版也比較不容易壞。
// - 訂票視窗常在 iframe 裡；Tampermonkey 預設會在 iframe 也執行，所以面板只在最上層顯示，
//   比對邏輯在每個 frame 都會跑。
// - 設定存在 GM storage，商品頁和訂票彈出視窗（不同網域）共用同一份。

(() => {
  'use strict';

  // ---------- 設定 ----------
  // 網址 hash 可覆寫：#date=20&time=19:00&zone=VIP,R&qty=2&refresh=15
  const DEFAULTS = { enabled: true, url: '', date: '', time: '', zones: '', qty: 1, refresh: false, interval: 10 };
  const load = () => ({ ...DEFAULTS, ...JSON.parse(GM_getValue('nol-cfg', '{}')) });
  const save = (c) => GM_setValue('nol-cfg', JSON.stringify(c));

  const cfg = load();
  const hash = new URLSearchParams(location.hash.slice(1));
  let fromHash = false;
  for (const k of ['date', 'time', 'zone', 'qty', 'refresh']) {
    if (!hash.has(k)) continue;
    fromHash = true;
    if (k === 'zone') cfg.zones = hash.get(k);
    else if (k === 'qty') cfg.qty = Math.max(1, parseInt(hash.get(k), 10) || 1);
    else if (k === 'refresh') {
      const sec = parseInt(hash.get(k), 10);
      cfg.refresh = sec > 0;
      if (sec > 0) cfg.interval = sec;
    }
    else cfg[k] = hash.get(k);
  }
  if (fromHash) save(cfg);
  // 其他 frame / 視窗改了設定時重新讀
  setInterval(() => Object.assign(cfg, load()), 1000);

  const zoneKeys = () => cfg.zones.split(/[,，\n]/).map((s) => s.trim()).filter(Boolean);

  // ---------- 工具 ----------
  const norm = (s) => (s || '').replace(/\s+/g, '').toUpperCase();
  const visible = (el) => !!(el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden');
  const isDisabled = (el) =>
    el.disabled ||
    el.getAttribute('aria-disabled') === 'true' ||
    /(^|[\s_-])(disabled?|soldout|sold-out|inactive)($|[\s_-])/i.test(el.className || '');
  const SOLD_OUT = /(SOLDOUT|매진|售完|已售罄|잔여0석|(^|[^\d])0SEATS?|剩餘0(?!\d))/;

  const CLICKABLE = 'button, a, [role="button"], [role="tab"], [role="option"], [role="gridcell"], li, td, label';
  const clickables = (root = document) =>
    [...root.querySelectorAll(CLICKABLE)].filter((el) => visible(el) && !isDisabled(el));

  // 文字完全相同的元素；同時命中父子時取最內層
  function findByText(test, root = document) {
    const hits = clickables(root).filter((el) => test(norm(el.textContent)));
    return hits.filter((el) => !hits.some((o) => o !== el && el.contains(o)));
  }

  const isSelected = (el) =>
    el.getAttribute('aria-selected') === 'true' ||
    el.getAttribute('aria-pressed') === 'true' ||
    /(^|[\s_-])(selected|active|on|checked)($|[\s_-])/i.test(el.className || '');

  const isTop = window.top === window;
  const setStatus = (s) => {
    if (isTop) {
      const el = document.getElementById('nolh-status');
      if (el) el.textContent = s;
    } else {
      try { window.top.postMessage({ nolhStatus: s }, '*'); } catch { /* 跨網域就算了 */ }
    }
  };

  // ---------- 商品頁：日期 → 場次 → Buy Now ----------
  const BOOK = /^(BUYNOW|BUY|BUYTICKETS?|BOOKNOW|BOOK|BOOKING|구매하기|바로구매|예매하기|예매|立即預訂|預訂|立即购买|立即購買|購票)$/;

  let step = { date: false, time: false, book: false };
  let lastUrl = '';

  function pickDate() {
    if (!cfg.date) return true;
    // 支援 "20" 或 "2026-12-20" / "12/20"：只取「日」去比對日曆格
    const day = String(parseInt(cfg.date.split(/[-/.]/).pop(), 10));
    const cells = findByText((t) => t === day);
    if (!cells.length) return false;
    const cell = cells[0];
    if (!isSelected(cell)) cell.click();
    setStatus('已選日期：' + cfg.date);
    return true;
  }

  function pickTime() {
    if (!cfg.time) return true;
    const key = norm(cfg.time);
    const opts = findByText((t) => t.includes(key) && !SOLD_OUT.test(t));
    if (!opts.length) return false;
    if (!isSelected(opts[0])) opts[0].click();
    setStatus('已選場次：' + cfg.time);
    return true;
  }

  function clickBook() {
    const btn = findByText((t) => BOOK.test(t))[0];
    if (!btn) return false;
    btn.click();
    alertFound(btn.textContent.trim() + ' 開放了！');
    setStatus('已點擊：' + btn.textContent.trim() + '（若被擋彈出視窗，請允許 nol.com 的彈出視窗）');
    return true;
  }

  // ---------- 訂票視窗：座位等級／區域 ----------
  let zonePicked = false;
  let sawSoldOutZone = false; // 看得到想要的區，但目前售完 → 值得重新整理

  function pickZone() {
    const keys = zoneKeys();
    if (!keys.length || zonePicked) return;
    const cands = clickables().filter((el) => el.textContent.trim().length <= 80);
    for (const key of keys) {
      const k = norm(key);
      const hits = cands.filter((el) => {
        const t = norm(el.textContent);
        if (!t.includes(k)) return false;
        if (SOLD_OUT.test(t)) { sawSoldOutZone = true; return false; }
        return true;
      });
      // 最內層、且開頭就是關鍵字的優先
      const inner = hits.filter((el) => !hits.some((o) => o !== el && el.contains(o)));
      inner.sort((a, b) => Number(!norm(a.textContent).startsWith(k)) - Number(!norm(b.textContent).startsWith(k)));
      if (inner.length) {
        const el = inner[0];
        el.scrollIntoView({ block: 'center' });
        el.click();
        el.style.outline = '3px solid #ff2d7a';
        zonePicked = true;
        setStatus('已選區域：' + key + '，請自己點座位、輸入驗證碼');
        alertFound('找到票了：' + key);
        return;
      }
    }
  }

  // 張數：<select> 或 +/- 按鈕
  let plusClicks = 0;
  function setQty() {
    const target = Math.max(1, cfg.qty | 0);
    const sel = [...document.querySelectorAll('select')].find(
      (s) => visible(s) && [...s.options].some((o) => o.value === String(target) || norm(o.text) === String(target)),
    );
    if (sel && sel.value !== String(target)) {
      const opt = [...sel.options].find((o) => o.value === String(target) || norm(o.text) === String(target));
      sel.value = opt.value;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }
    if (plusClicks >= target) return;
    const plus = clickables().find(
      (b) => norm(b.textContent) === '+' || /plus|increase|증가/i.test(b.getAttribute('aria-label') || ''),
    );
    if (plus) { plus.click(); plusClicks++; }
  }

  // ---------- 自動重新整理找票 ----------
  // 最短 5 秒，避免對售票網站造成負擔、也避免帳號被判定異常。
  const MIN_INTERVAL = 5;
  const interval = () => Math.max(MIN_INTERVAL, cfg.interval | 0) * 1000;
  const loadedAt = Date.now();
  let found = false;

  function alertFound(msg) {
    if (found) return;
    found = true;
    document.title = '🎫 ' + msg;
    try {
      const ctx = new AudioContext();
      [0, 0.25, 0.5].forEach((t) => {
        const o = ctx.createOscillator();
        o.frequency.value = 880;
        o.connect(ctx.destination);
        o.start(ctx.currentTime + t);
        o.stop(ctx.currentTime + t + 0.15);
      });
    } catch { /* 沒聲音就算了 */ }
    try {
      if (Notification.permission === 'granted') new Notification('NOL 預選小幫手', { body: msg });
    } catch { /* 不支援通知 */ }
  }

  const REFRESH_BTN = /^(새로고침|좌석새로고침|REFRESH|重新整理|刷新)$/;

  // 只在「確定還沒買到」的情況重新整理：
  // 商品頁 Buy Now 還不能按，或訂票視窗裡看得到想要的區但都售完。
  function maybeRefresh(waiting) {
    if (!cfg.refresh || found || !waiting) return;
    const left = Math.ceil((loadedAt + interval() - Date.now()) / 1000);
    if (left > 0) {
      setStatus(`沒有票，${left} 秒後重新整理…`);
      return;
    }
    // 訂票視窗通常有自己的「重新整理座位」按鈕，用它比整頁 reload 安全（不會掉出訂票流程）
    const btn = findByText((t) => REFRESH_BTN.test(t))[0];
    if (btn && !onProductPage()) {
      btn.click();
      refreshClickedAt = Date.now();
      sawSoldOutZone = false;
    } else {
      location.reload();
    }
  }
  let refreshClickedAt = 0;

  // ---------- 主迴圈 ----------
  const onProductPage = () => /\/ticket\/products\/\d+/.test(location.pathname);

  function tick() {
    if (!cfg.enabled) return;
    if (location.href.split('#')[0] !== lastUrl) {
      lastUrl = location.href.split('#')[0];
      step = { date: false, time: false, book: false };
      zonePicked = false;
      plusClicks = 0;
    }
    if (onProductPage()) {
      if (!step.date) step.date = pickDate();
      else if (!step.time) step.time = pickTime();
      else if (!step.book) {
        step.book = clickBook();
        if (!step.book) setStatus('等待「Buy Now」開放…');
      }
      maybeRefresh(!step.book);
    } else {
      pickZone();
      if (zonePicked) setQty();
      // 按了網站的重新整理按鈕後，等一個間隔再判斷
      if (Date.now() - refreshClickedAt > interval()) maybeRefresh(!zonePicked && sawSoldOutZone);
    }
  }
  setInterval(tick, 300);

  // ---------- 控制面板（只在最上層視窗） ----------
  if (!isTop) return;

  window.addEventListener('message', (e) => {
    if (e.data && typeof e.data.nolhStatus === 'string') setStatus(e.data.nolhStatus);
  });

  const box = document.createElement('div');
  box.id = 'nolh-panel';
  box.innerHTML = `
    <style>
      #nolh-panel{position:fixed;right:12px;bottom:12px;z-index:2147483647;width:270px;
        font:13px/1.4 system-ui,sans-serif;background:#16161d;color:#eee;border-radius:10px;
        box-shadow:0 6px 24px rgba(0,0,0,.4);padding:10px 12px}
      #nolh-panel label{display:block;margin:6px 0 2px;color:#aaa}
      #nolh-panel input,#nolh-panel textarea{width:100%;box-sizing:border-box;background:#24242e;
        color:#fff;border:1px solid #3a3a48;border-radius:6px;padding:5px 7px;font:inherit}
      #nolh-panel textarea{height:46px;resize:vertical}
      #nolh-panel .two{display:flex;gap:6px}#nolh-panel .two>div{flex:1}
      #nolh-panel .row{display:flex;gap:6px;margin-top:8px}
      #nolh-panel button{flex:1;border:0;border-radius:6px;padding:6px;cursor:pointer;
        background:#ff2d7a;color:#fff;font:inherit}
      #nolh-panel button.ghost{background:#33333f}
      #nolh-panel .hd{display:flex;justify-content:space-between;align-items:center;font-weight:600}
      #nolh-status{margin-top:8px;color:#ffd166;word-break:break-all}
    </style>
    <div class="hd"><span>🎫 NOL 預選小幫手</span>
      <label style="margin:0;color:#eee"><input type="checkbox" id="nolh-on" style="width:auto"> 啟用</label></div>
    <label>商品網址</label>
    <input id="nolh-url" placeholder="https://world.nol.com/en/ticket/products/...">
    <div class="two">
      <div><label>日期（日）</label><input id="nolh-date" placeholder="例：20"></div>
      <div><label>場次時間</label><input id="nolh-time" placeholder="例：19:00"></div>
    </div>
    <label>座位等級／區域（可多個，依序嘗試）</label>
    <textarea id="nolh-zones" placeholder="例：VIP, R, Floor A"></textarea>
    <label>張數</label>
    <input id="nolh-qty" type="number" min="1" max="4">
    <div class="two" style="align-items:flex-end">
      <div><label><input type="checkbox" id="nolh-refresh" style="width:auto"> 沒票自動重新整理</label></div>
      <div><label>每幾秒（最少 5）</label><input id="nolh-interval" type="number" min="5"></div>
    </div>
    <div class="row"><button id="nolh-save">儲存</button><button id="nolh-go" class="ghost">儲存並前往</button></div>
    <div id="nolh-status">待命中</div>`;
  document.body.appendChild(box);

  const $ = (id) => box.querySelector('#' + id);
  $('nolh-on').checked = cfg.enabled;
  $('nolh-url').value = cfg.url || (onProductPage() ? location.href.split('#')[0] : '');
  $('nolh-date').value = cfg.date;
  $('nolh-time').value = cfg.time;
  $('nolh-zones').value = cfg.zones;
  $('nolh-qty').value = cfg.qty;
  $('nolh-refresh').checked = cfg.refresh;
  $('nolh-interval').value = cfg.interval;

  const read = () => {
    cfg.enabled = $('nolh-on').checked;
    cfg.url = $('nolh-url').value.trim();
    cfg.date = $('nolh-date').value.trim();
    cfg.time = $('nolh-time').value.trim();
    cfg.zones = $('nolh-zones').value;
    cfg.qty = Math.max(1, parseInt($('nolh-qty').value, 10) || 1);
    cfg.refresh = $('nolh-refresh').checked;
    cfg.interval = Math.max(MIN_INTERVAL, parseInt($('nolh-interval').value, 10) || 10);
    $('nolh-interval').value = cfg.interval;
    if (cfg.refresh && window.Notification && Notification.permission === 'default') Notification.requestPermission();
    save(cfg);
    lastUrl = '';
  };
  $('nolh-on').onchange = () => { read(); setStatus(cfg.enabled ? '已啟用' : '已暫停'); };
  $('nolh-save').onclick = () => { read(); setStatus('已儲存'); };
  $('nolh-go').onclick = () => {
    read();
    if (!/^https:\/\/([a-z0-9-]+\.)*nol\.com\//.test(cfg.url)) return setStatus('請輸入 nol.com 的網址');
    location.href = cfg.url;
  };
})();
