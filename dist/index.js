/**
 * 金手指悬浮球 · 入口
 *
 * 原作者：络络（@lolodesu_）· lolo-desu/lolocard
 * 悬浮球外壳与主题：azoth8010
 * 协议：MIT
 *
 * 做的事只有三件：搬进浮层、套主题、加一个球。
 * 功能一行没改——原版是打包产物，重写不如搬节点。
 */

/* 原版路径已失效（404），改为随仓库分发；文件见 dist/core/ */
const CORE_PATH = 'core/variable-manager.js';

const HOST_ID = 'mz-jsz-host';
const MOUNT_WAIT_MS = 8000;
const STORE_KEY = 'mz-jsz-open';

/* 酒馆助手脚本跑在 iframe 里：document 是脚本自己的，界面在父窗口 */
const HOST_DOC = (function () {
  try { return window.parent.document; } catch (e) { return document; }
})();

const here = import.meta.url;
let params = new URLSearchParams();
let base = null;
try { params = new URL(here).searchParams; } catch (e) {}
try { base = new URL('./', here); } catch (e) {}
const inlined = (typeof window !== 'undefined' && window.__MZ_JSZ_INLINED__) ? window.__MZ_JSZ_INLINED__ : null;
if (inlined && typeof window !== 'undefined') {
  try { delete window.__MZ_JSZ_INLINED__; } catch (e) {}
}
const theme = ((inlined && inlined.theme) || params.get('theme') || 'manfan').replace(/[^\w-]/g, '');
/* fields=manfan → dist/fields/manfan.json；也可以是完整 URL */
const fieldsParam = (inlined && inlined.fields) ? String(inlined.fields) : (params.get('fields') || '').trim();

let destroyed = false;
let hidden = false;
let shellCleanup = null;
let chatUnbind = null;
let chatRetryTimer = null;
let chatRetryCount = 0;
let initialCharKey;
const createdStyleIds = [];

/* ---------- 角色标识（用于 CHAT_CHANGED 判断是否为本卡） ---------- */
function readCharKey(hostWin) {
  try {
    const st = (hostWin && hostWin.SillyTavern && typeof hostWin.SillyTavern.getContext === 'function')
      ? hostWin.SillyTavern
      : ((window.SillyTavern && typeof window.SillyTavern.getContext === 'function') ? window.SillyTavern : null);
    if (!st) return undefined;
    const ctx = st.getContext();
    if (!ctx) return undefined;
    if (ctx.groupId) return 'g:' + String(ctx.groupId);
    if (ctx.characterId !== undefined && ctx.characterId !== null && ctx.characterId !== '') {
      const ch = ctx.characters && ctx.characters[ctx.characterId];
      return 'c:' + String((ch && ch.avatar) || ctx.characterId);
    }
    return '';
  } catch (e) {
    return undefined;
  }
}

/* ---------- 主题 ---------- */
function loadTheme(name) {
  const head = HOST_DOC.head || HOST_DOC.documentElement;
  if (inlined && inlined.css) {
    const id = 'mz-jsz-css-inlined-' + (name || 'manfan');
    if (HOST_DOC.getElementById(id)) return;
    const style = HOST_DOC.createElement('style');
    style.id = id;
    style.textContent = inlined.css;
    head.appendChild(style);
    createdStyleIds.push(id);
    return;
  }
  if (!base) {
    console.warn('[金手指] 当前以 Blob/非路径 URL 启动且未内联 CSS，跳过主题 <link> 注入');
    return;
  }
  ['_base', name].forEach((n) => {
    if (!n) return;
    const id = 'mz-jsz-css-' + n;
    if (HOST_DOC.getElementById(id)) return;
    const link = HOST_DOC.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = new URL(`themes/${n}.css`, base).href;
    link.onerror = () => console.warn('[金手指] 主题加载失败：', n);
    head.appendChild(link);
    createdStyleIds.push(id);
  });
}

/* ---------- 找原版挂载出来的节点 ---------- */
function findCoreNode() {
  // 核心用 TH 的 $，可能落在父文档，也可能落在脚本自己的 iframe 里，两处都看
  const docs = [HOST_DOC];
  if (document !== HOST_DOC) docs.push(document);
  for (const d of docs) {
    const found = findInDoc(d);
    if (found) return found;
  }
  return null;
}

function findInDoc(d) {
  const box = d.getElementById && d.getElementById('extensions_settings2');
  if (!box) return null;
  // 原版会 append 一个带 script_id 的 div；取最后一个没被搬走的就是它
  const nodes = box.querySelectorAll(':scope > div[script_id]');
  for (let i = nodes.length - 1; i >= 0; i--) {
    const n = nodes[i];
    if (n.dataset.mzMoved === '1') continue;
    if (n.querySelector('.th-variable-manager')) return n;
  }
  // 有些版本根节点自己就带 .th-variable-manager
  const inner = box.querySelector('.th-variable-manager');
  return inner ? inner.closest('div[script_id]') || inner.parentElement : null;
}

function waitForCore() {
  return new Promise((resolve) => {
    const t0 = Date.now();
    (function tick() {
      const node = findCoreNode();
      if (node) return resolve(node);
      if (Date.now() - t0 > MOUNT_WAIT_MS) return resolve(null);
      requestAnimationFrame(tick);
    })();
  });
}

/* ---------- 外壳 ---------- */
const BALL = 44;
const POS_KEY = 'mz-jsz-pos';

function buildShell() {
  const exist = HOST_DOC.getElementById(HOST_ID);
  if (exist && exist.parentNode) {
    exist.parentNode.removeChild(exist);
  }

  const host = HOST_DOC.createElement('div');
  host.id = HOST_ID;
  host.innerHTML = `
    <style>
      #${HOST_ID}{position:fixed;inset:0;z-index:2147483000;pointer-events:none;
        font-family:var(--mz-jsz-font,-apple-system,"Noto Sans SC",sans-serif)}
      #${HOST_ID} *{box-sizing:border-box}
      #${HOST_ID} .mz-jsz-ball{position:absolute;width:${BALL}px;height:${BALL}px;
        border:2px solid var(--mz-jsz-ball-ring,#1b1d20);cursor:grab;padding:0;touch-action:none;
        clip-path:polygon(14% 0,100% 0,100% 86%,86% 100%,0 100%,0 14%);
        pointer-events:auto;display:flex;align-items:center;justify-content:center;
        background:var(--mz-jsz-ball,#fafaf8);color:var(--mz-jsz-ball-ink,#1b1d20);
        box-shadow:0 8px 20px -8px rgba(0,0,0,.45);transition:box-shadow .16s ease,background .12s ease,color .12s ease;
        -webkit-tap-highlight-color:transparent;user-select:none}
      #${HOST_ID} .mz-jsz-ball:hover{background:var(--mz-jsz-accent,#cf1f3c);border-color:var(--mz-jsz-accent,#cf1f3c);color:#fff}
      #${HOST_ID} .mz-jsz-ball:active{cursor:grabbing}
      #${HOST_ID} .mz-jsz-ball:focus-visible{outline:2px solid var(--mz-jsz-line,#ba8e4a);outline-offset:3px}
      #${HOST_ID} .mz-jsz-ball svg{width:20px;height:20px;display:block;pointer-events:none}
      #${HOST_ID}[data-drag="1"] .mz-jsz-ball{box-shadow:0 10px 26px -8px rgba(0,0,0,.6)}
      #${HOST_ID} .mz-jsz-scrim{position:fixed;inset:0;display:none;pointer-events:auto;
        background:rgba(18,14,10,.32)}
      #${HOST_ID}[data-open="1"] .mz-jsz-scrim{display:block}
      #${HOST_ID} .mz-jsz-panel{position:absolute;pointer-events:auto;display:none;
        width:min(420px,calc(100vw - 16px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));
        max-height:min(70vh,640px);max-height:min(70dvh,640px);overflow:auto;overscroll-behavior:contain;
        -webkit-overflow-scrolling:touch;
        background:var(--mz-jsz-surface,#fafaf8);color:var(--mz-jsz-ink,#1b1d20);
        border:1px solid var(--mz-jsz-line,rgba(27,29,32,.3));border-top:4px solid var(--mz-jsz-accent,#cf1f3c);
        border-radius:0;padding:10px 12px;
        box-shadow:0 18px 40px -18px rgba(0,0,0,.55)}
      #${HOST_ID} .mz-jsz-panel-hd{display:flex;align-items:center;justify-content:space-between;
        gap:8px;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid var(--mz-jsz-line,rgba(27,29,32,.25))}
      #${HOST_ID} .mz-jsz-panel-hd span{font-size:13.5px;font-weight:700;letter-spacing:.1em;color:var(--mz-jsz-ink,#1b1d20)}
      #${HOST_ID} .mz-jsz-close{width:36px;height:36px;flex:0 0 auto;border:1px solid var(--mz-jsz-line,rgba(27,29,32,.35));
        background:transparent;color:var(--mz-jsz-ink,#1b1d20);font-size:18px;line-height:1;
        cursor:pointer;display:inline-flex;align-items:center;justify-content:center;
        -webkit-tap-highlight-color:transparent}
      #${HOST_ID} .mz-jsz-close:hover{background:var(--mz-jsz-accent,#cf1f3c);border-color:var(--mz-jsz-accent,#cf1f3c);color:#fff}
      #${HOST_ID}[data-open="1"] .mz-jsz-panel{display:block}
      @media (max-width:480px){
        #${HOST_ID} .mz-jsz-panel{width:calc(100vw - 12px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px));
          max-height:calc(74vh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
          max-height:calc(74dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
          padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px))}
        #${HOST_ID} .mz-jsz-close{width:44px;height:44px}
      }
      @media (prefers-reduced-motion:reduce){
        #${HOST_ID} .mz-jsz-ball{transition:none}
      }
    </style>
    <div class="mz-jsz-scrim" aria-hidden="true"></div>
    <div class="mz-jsz-panel" role="dialog" aria-modal="true" aria-label="变量管理器">
      <div class="mz-jsz-panel-hd">
        <span>变量管理器</span>
        <button class="mz-jsz-close" type="button" aria-label="关闭变量管理器">×</button>
      </div>
      <div class="mz-jsz-panel-body"></div>
    </div>
    <button class="mz-jsz-ball" type="button" aria-label="变量管理器（可拖动）" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 7h16M4 12h10M4 17h13"/>
        <circle cx="18" cy="16.5" r="3.2"/>
      </svg>
    </button>
  `;
  (HOST_DOC.body || HOST_DOC.documentElement).appendChild(host);

  const ball = host.querySelector('.mz-jsz-ball');
  const panel = host.querySelector('.mz-jsz-panel');
  const panelBody = host.querySelector('.mz-jsz-panel-body');
  const scrim = host.querySelector('.mz-jsz-scrim');
  const closeBtn = host.querySelector('.mz-jsz-close');
  const hostWin = HOST_DOC.defaultView || window;

  const vw = () => HOST_DOC.documentElement.clientWidth || window.innerWidth;
  const vh = () => HOST_DOC.documentElement.clientHeight || window.innerHeight;

  function clamp(x, y) {
    const w = vw(), h = vh();
    return {
      x: Math.max(6, Math.min(x, w - BALL - 6)),
      y: Math.max(6, Math.min(y, h - BALL - 6)),
    };
  }

  function place(x, y) {
    const p = clamp(x, y);
    ball.style.left = p.x + 'px';
    ball.style.top = p.y + 'px';
    return p;
  }

  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(POS_KEY) || 'null'); } catch (e) {}
  const init = saved && typeof saved.x === 'number'
    ? saved
    : { x: vw() - BALL - 16, y: vh() - BALL - 76 };
  place(init.x, init.y);

  /* ---- 开合 ---- */
  function setOpen(open) {
    if (destroyed || (hidden && open)) return;
    host.dataset.open = open ? '1' : '0';
    ball.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      try { hostWin.dispatchEvent(new (hostWin.Event || Event)('mz-shell-close')); } catch (e) {}
      placePanel();
    }
    try { localStorage.setItem(STORE_KEY, open ? '1' : '0'); } catch (e) {}
  }

  scrim.addEventListener('click', () => setOpen(false));
  closeBtn.addEventListener('click', () => setOpen(false));
  function syncTheme() {
    try {
      const t = (hostWin.localStorage && hostWin.localStorage.getItem('dmk:theme')) === 'dark' ? 'dark' : 'light';
      host.setAttribute('data-theme', t);
    } catch (e) { host.setAttribute('data-theme', 'light'); }
  }
  const onForceClose = () => {
    if (host.dataset.open === '1') setOpen(false);
  };
  syncTheme();
  hostWin.addEventListener('mz-theme-change', syncTheme);
  hostWin.addEventListener('mz-jsz-close', onForceClose);

  function placePanel() {
    const r = ball.getBoundingClientRect();
    const pw = panel.offsetWidth || 320;
    const ph = panel.offsetHeight || 300;
    const w = vw(), h = vh();
    let left = r.right - pw;
    left = Math.max(8, Math.min(left, w - pw - 8));
    let top = r.top - ph - 10;
    if (top < 8) top = r.bottom + 10;
    if (top + ph > h - 8) top = Math.max(8, h - ph - 8);
    panel.style.left = left + 'px';
    panel.style.top = top + 'px';
  }

  /* ---- 拖动 ---- */
  let dragging = false, moved = false, sx = 0, sy = 0, ox = 0, oy = 0;

  ball.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true; moved = false;
    sx = e.clientX; sy = e.clientY;
    ox = parseFloat(ball.style.left) || 0;
    oy = parseFloat(ball.style.top) || 0;
    try { ball.setPointerCapture(e.pointerId); } catch (err) {}
    host.dataset.drag = '1';
    e.preventDefault();
  });

  ball.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    if (!moved) return;
    place(ox + dx, oy + dy);
    if (host.dataset.open === '1') placePanel();
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    host.dataset.drag = '0';
    try { ball.releasePointerCapture(e.pointerId); } catch (err) {}
    if (moved) {
      // 不吸附：松手停在哪儿就是哪儿，只做视口内夹取
      const p = place(parseFloat(ball.style.left) || 0, parseFloat(ball.style.top) || 0);
      try { localStorage.setItem(POS_KEY, JSON.stringify(p)); } catch (err) {}
      if (host.dataset.open === '1') placePanel();
    } else {
      setOpen(host.dataset.open !== '1');
    }
  }
  ball.addEventListener('pointerup', endDrag);
  ball.addEventListener('pointercancel', endDrag);

  ball.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen(host.dataset.open !== '1');
    }
  });

  const onKeyDown = (e) => {
    if (!hidden && e.key === 'Escape' && host.dataset.open === '1') setOpen(false);
  };
  HOST_DOC.addEventListener('keydown', onKeyDown);

  let rt = null;
  const onResize = () => {
    if (hidden || destroyed) return;
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (hidden || destroyed) return;
      const p = place(parseFloat(ball.style.left) || 0, parseFloat(ball.style.top) || 0);
      try { localStorage.setItem(POS_KEY, JSON.stringify(p)); } catch (e) {}
      if (host.dataset.open === '1') placePanel();
    }, 120);
  };
  hostWin.addEventListener('resize', onResize);

  const setVisible = (visible) => {
    if (destroyed) return;
    hidden = !visible;
    host.style.display = visible ? '' : 'none';
    if (!visible) {
      if (host.dataset.open === '1') setOpen(false);
    } else {
      place(parseFloat(ball.style.left) || 0, parseFloat(ball.style.top) || 0);
      if (host.dataset.open === '1') placePanel();
    }
  };

  shellCleanup = () => {
    clearTimeout(rt);
    rt = null;
    try { hostWin.removeEventListener('mz-theme-change', syncTheme); } catch (e) {}
    try { hostWin.removeEventListener('mz-jsz-close', onForceClose); } catch (e) {}
    try { HOST_DOC.removeEventListener('keydown', onKeyDown); } catch (e) {}
    try { hostWin.removeEventListener('resize', onResize); } catch (e) {}
    if (host.parentNode) host.parentNode.removeChild(host);
  };

  const remembered = (function () {
    try { return localStorage.getItem(STORE_KEY) || '0'; } catch (e) { return '0'; }
  })();
  setOpen(remembered === '1');

  return { host, panel: panelBody, setVisible };
}

/* ---------- 变量作用域接管 ----------
   原版读写都用 { type:'message', message_id:'latest' }。最新一条若是玩家消息，
   它身上没有 stat_data：读出来是空的，写进去 MVU 也不认。改成定位「最近一条带
   stat_data 的消息」，读写都落在那一层。 */
function 定位变量楼层() {
  try {
    if (typeof getVariables !== 'function') return 'latest';
    const ctx = (window.SillyTavern && window.SillyTavern.getContext) ? window.SillyTavern.getContext() : null;
    const len = ctx && Array.isArray(ctx.chat) ? ctx.chat.length : 0;
    for (let i = len - 1; i >= 0; i--) {
      const v = getVariables({ type: 'message', message_id: i });
      if (v && v.stat_data) return i;
    }
  } catch (e) { /* 落到 latest */ }
  return 'latest';
}

function 接管变量作用域() {
  if (window.__mzJszScoped) return;
  const g = window.getVariables, u = window.updateVariablesWith;
  if (typeof g !== 'function' || typeof u !== 'function') return;
  const 是取最新 = (o) => !!o && o.type === 'message' &&
    (o.message_id === 'latest' || o.message_id === undefined || o.message_id === null);
  try {
    window.getVariables = function (o) {
      return 是取最新(o) ? g(Object.assign({}, o, { message_id: 定位变量楼层() })) : g(o);
    };
    window.updateVariablesWith = function (fn, o) {
      return 是取最新(o) ? u(fn, Object.assign({}, o, { message_id: 定位变量楼层() })) : u(fn, o);
    };
    window.__mzJszScoped = 1;
  } catch (e) {
    console.warn('[金手指] 变量作用域接管失败，退回原版 latest：', e && e.message);
  }
}

/* ---------- 生命周期（CHAT_CHANGED 隐藏/恢复 + pagehide/unload 彻底销毁） ---------- */
function bindChatChange(shell) {
  const hostWin = HOST_DOC.defaultView || window;
  initialCharKey = readCharKey(hostWin);

  function tryBind() {
    if (destroyed || chatUnbind) return;
    const ev = (typeof tavern_events !== 'undefined' && tavern_events) || hostWin.tavern_events;
    if (typeof eventOn !== 'function' || !ev || !ev.CHAT_CHANGED) {
      if (chatRetryCount < 20) {
        chatRetryCount += 1;
        chatRetryTimer = setTimeout(tryBind, 500);
      }
      return;
    }
    try {
      const r = eventOn(ev.CHAT_CHANGED, () => {
        if (destroyed) return;
        const cur = readCharKey(hostWin);
        if (cur === undefined) return;
        if (!initialCharKey && cur) {
          initialCharKey = cur;
          shell.setVisible(true);
          return;
        }
        if (initialCharKey) shell.setVisible(cur === initialCharKey);
      });
      chatUnbind = () => { if (r && typeof r.stop === 'function') r.stop(); };
    } catch (e) {}
  }
  tryBind();
}

function destroy() {
  if (destroyed) return;
  destroyed = true;
  clearTimeout(chatRetryTimer);
  chatRetryTimer = null;
  try { if (chatUnbind) { chatUnbind(); chatUnbind = null; } } catch (e) {}
  try { if (shellCleanup) { shellCleanup(); shellCleanup = null; } } catch (e) {}
  try { window.removeEventListener('pagehide', onUnload); } catch (e) {}
  try { window.removeEventListener('unload', onUnload); } catch (e) {}
  const styleIds = createdStyleIds.concat(['mz-jsz-form-css']);
  styleIds.forEach((id) => {
    const el = HOST_DOC.getElementById(id);
    if (el && el.parentNode) el.parentNode.removeChild(el);
  });
  try {
    if (window.__mzJinshouzhi && window.__mzJinshouzhi.destroy === destroy) {
      delete window.__mzJinshouzhi;
    }
  } catch (e) { window.__mzJinshouzhi = undefined; }
}

function onUnload() {
  destroy();
}

/* ---------- 主流程 ---------- */
async function boot() {
  console.log('[金手指] v0.7.3 · theme=' + theme + (fieldsParam ? ' · fields=' + fieldsParam : ' · 树模式'));

  接管变量作用域();

  loadTheme(theme);
  const shell = buildShell();
  bindChatChange(shell);
  try { window.addEventListener('pagehide', onUnload, { once: true }); } catch (e) {}
  try { window.addEventListener('unload', onUnload, { once: true }); } catch (e) {}
  const note = (html) => {
    shell.panel.innerHTML =
      '<div style="padding:14px 8px;font-size:12px;line-height:1.9;color:#625349">' + html + '</div>';
  };

  /* ---- 表单模式 ---- */
  if (inlined && inlined.config && typeof inlined.mountForm === 'function') {
    shell.panel.innerHTML = '';
    inlined.mountForm({ panel: shell.panel, hostDoc: HOST_DOC, config: inlined.config });
    return;
  }
  if (fieldsParam) {
    note('正在加载字段配置…');
    if (!/^https?:/i.test(fieldsParam) && !base) {
      note('当前以 Blob 地址启动且缺少相对基准路径，无法加载外链字段配置。');
      return;
    }
    const cfgUrl = /^https?:/i.test(fieldsParam)
      ? fieldsParam
      : new URL('fields/' + fieldsParam.replace(/[^\w-]/g, '') + '.json', base).href;
    try {
      const res = await fetch(cfgUrl);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const cfg = await res.json();
      if (!base) throw new Error('缺少 relative base URL');
      const mod = await import(new URL('form.js', base).href);
      if (destroyed) return;
      shell.panel.innerHTML = '';
      mod.mountForm({ panel: shell.panel, hostDoc: HOST_DOC, config: cfg });
      return;
    } catch (e) {
      console.error('[金手指] 表单模式失败', e);
      note('字段配置没加载起来。<br><span style="opacity:.7">' + String(e && e.message || e)
        + '</span><br>检查 fields 参数，或改用不带 fields 的地址走变量树。');
      return;
    }
  }

  /* ---- 树模式（原版变量树） ---- */
  if (!base) {
    note('当前以 Blob 地址启动且未内联核心，无法加载相对路径变量树。');
    return;
  }
  note('正在加载变量管理器…');

  try {
    await import(new URL(CORE_PATH, base).href);
  } catch (e) {
    console.error('[金手指] 原版核心加载失败', e);
    note('变量管理器加载失败。<br>多半是网络拿不到 jsdelivr，或原版改了路径。<br>'
      + '<span style="opacity:.7">' + String(e && e.message || e) + '</span>');
    return;
  }

  const node = await waitForCore();
  if (destroyed) return;

  if (!node) {
    console.warn('[金手指] 没找到原版挂载节点，降级为「只套主题」。');
    note('原版加载了，但没找到它的挂载点。<br>它挂在「扩展设置」面板里，可能是面板还没打开过。<br>'
      + '打开一次「扩展」，再刷新页面。');
    paintTheme(HOST_DOC);
    return;
  }

  node.dataset.mzMoved = '1';
  shell.panel.innerHTML = '';
  shell.panel.appendChild(node);
  paintTheme(node);
  console.log('[金手指] 已搬进浮层');
}

function paintTheme(scope) {
  if (!scope) return;
  if (scope.classList && scope.classList.contains('th-variable-manager')) {
    scope.setAttribute('data-mz-theme', theme);
  }
  const roots = scope.querySelectorAll ? scope.querySelectorAll('.th-variable-manager') : [];
  roots.forEach((el) => el.setAttribute('data-mz-theme', theme));
}

/* ---------- 启动 ----------
   必须放在文件末尾：boot() 里会用到下面的 const（BALL / POS_KEY 等），
   提前调用会撞上暂时性死区（Cannot access 'BALL' before initialization）。
   再包一层 microtask，将来加 const 也不会再踩。 */
if (window.__mzJinshouzhi) {
  console.info('[金手指] 已经跑过了，跳过。');
} else {
  window.__mzJinshouzhi = { theme, at: Date.now(), destroy, 销毁: destroy };
  queueMicrotask(boot);
}
