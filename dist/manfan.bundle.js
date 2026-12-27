var ke=(c,o,t)=>()=>{if(t)throw t[0];try{return c&&(o=c(c=0)),o}catch(s){throw t=[s],s}};var qe={};function he(c){try{let o=c&&c.SillyTavern&&typeof c.SillyTavern.getContext=="function"?c.SillyTavern:window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!o)return;let t=o.getContext();if(!t)return;if(t.groupId)return"g:"+String(t.groupId);if(t.characterId!==void 0&&t.characterId!==null&&t.characterId!==""){let s=t.characters&&t.characters[t.characterId];return"c:"+String(s&&s.avatar||t.characterId)}return""}catch{return}}function Ne(c){let o=z.head||z.documentElement;if(C&&C.css){let t="mz-jsz-css-inlined-"+(c||"manfan");if(z.getElementById(t))return;let s=z.createElement("style");s.id=t,s.textContent=C.css,o.appendChild(s),me.push(t);return}["_base",c].forEach(t=>{if(!t)return;let s="mz-jsz-css-"+t;if(z.getElementById(s))return;let p=z.createElement("link");p.id=s,p.rel="stylesheet",p.href=new URL(`themes/${t}.css`,ae).href,p.onerror=()=>console.warn("[金手指] 主题加载失败：",t),o.appendChild(p),me.push(s)})}function Le(){let c=[z];document!==z&&c.push(document);for(let o of c){let t=Te(o);if(t)return t}return null}function Te(c){let o=c.getElementById&&c.getElementById("extensions_settings2");if(!o)return null;let t=o.querySelectorAll(":scope > div[script_id]");for(let p=t.length-1;p>=0;p--){let j=t[p];if(j.dataset.mzMoved!=="1"&&j.querySelector(".th-variable-manager"))return j}let s=o.querySelector(".th-variable-manager");return s?s.closest("div[script_id]")||s.parentElement:null}function Ie(){return new Promise(c=>{let o=Date.now();(function t(){let s=Le();if(s)return c(s);if(Date.now()-o>8e3)return c(null);requestAnimationFrame(t)})()})}function Ae(){let c=z.getElementById(b);c&&c.parentNode&&c.parentNode.removeChild(c);let o=z.createElement("div");o.id=b,o.innerHTML=`
    <style>
      #${b}{position:fixed;inset:0;z-index:2147483000;pointer-events:none;
        font-family:var(--mz-jsz-font,-apple-system,"Noto Sans SC",sans-serif)}
      #${b} *{box-sizing:border-box}
      #${b} .mz-jsz-ball{position:absolute;width:${Y}px;height:${Y}px;
        border:2px solid var(--mz-jsz-ball-ring,#1b1d20);cursor:grab;padding:0;touch-action:none;
        clip-path:polygon(14% 0,100% 0,100% 86%,86% 100%,0 100%,0 14%);
        pointer-events:auto;display:flex;align-items:center;justify-content:center;
        background:var(--mz-jsz-ball,#fafaf8);color:var(--mz-jsz-ball-ink,#1b1d20);
        box-shadow:0 8px 20px -8px rgba(0,0,0,.45);transition:box-shadow .16s ease,background .12s ease,color .12s ease;
        -webkit-tap-highlight-color:transparent;user-select:none}
      #${b} .mz-jsz-ball:hover{background:var(--mz-jsz-accent,#cf1f3c);border-color:var(--mz-jsz-accent,#cf1f3c);color:#fff}
      #${b} .mz-jsz-ball:active{cursor:grabbing}
      #${b} .mz-jsz-ball:focus-visible{outline:2px solid var(--mz-jsz-line,#ba8e4a);outline-offset:3px}
      #${b} .mz-jsz-ball svg{width:20px;height:20px;display:block;pointer-events:none}
      #${b}[data-drag="1"] .mz-jsz-ball{box-shadow:0 10px 26px -8px rgba(0,0,0,.6)}
      #${b} .mz-jsz-scrim{position:fixed;inset:0;display:none;pointer-events:auto;
        background:rgba(18,14,10,.32)}
      #${b}[data-open="1"] .mz-jsz-scrim{display:block}
      #${b} .mz-jsz-panel{position:absolute;pointer-events:auto;display:none;
        width:min(420px,calc(100vw - 16px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));
        max-height:min(70vh,640px);max-height:min(70dvh,640px);overflow:auto;overscroll-behavior:contain;
        -webkit-overflow-scrolling:touch;
        background:var(--mz-jsz-surface,#fafaf8);color:var(--mz-jsz-ink,#1b1d20);
        border:1px solid var(--mz-jsz-line,rgba(27,29,32,.3));border-top:4px solid var(--mz-jsz-accent,#cf1f3c);
        border-radius:0;padding:10px 12px;
        box-shadow:0 18px 40px -18px rgba(0,0,0,.55)}
      #${b} .mz-jsz-panel-hd{display:flex;align-items:center;justify-content:space-between;
        gap:8px;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid var(--mz-jsz-line,rgba(27,29,32,.25))}
      #${b} .mz-jsz-panel-hd span{font-size:13.5px;font-weight:700;letter-spacing:.1em;color:var(--mz-jsz-ink,#1b1d20)}
      #${b} .mz-jsz-close{width:36px;height:36px;flex:0 0 auto;border:1px solid var(--mz-jsz-line,rgba(27,29,32,.35));
        background:transparent;color:var(--mz-jsz-ink,#1b1d20);font-size:18px;line-height:1;
        cursor:pointer;display:inline-flex;align-items:center;justify-content:center;
        -webkit-tap-highlight-color:transparent}
      #${b} .mz-jsz-close:hover{background:var(--mz-jsz-accent,#cf1f3c);border-color:var(--mz-jsz-accent,#cf1f3c);color:#fff}
      #${b}[data-open="1"] .mz-jsz-panel{display:block}
      @media (max-width:480px){
        #${b} .mz-jsz-panel{width:calc(100vw - 12px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px));
          max-height:calc(74vh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
          max-height:calc(74dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
          padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px))}
        #${b} .mz-jsz-close{width:44px;height:44px}
      }
      @media (prefers-reduced-motion:reduce){
        #${b} .mz-jsz-ball{transition:none}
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
  `,(z.body||z.documentElement).appendChild(o);let t=o.querySelector(".mz-jsz-ball"),s=o.querySelector(".mz-jsz-panel"),p=o.querySelector(".mz-jsz-panel-body"),j=o.querySelector(".mz-jsz-scrim"),x=o.querySelector(".mz-jsz-close"),h=z.defaultView||window,K=()=>z.documentElement.clientWidth||window.innerWidth,B=()=>z.documentElement.clientHeight||window.innerHeight;function V(m,g){let k=K(),W=B();return{x:Math.max(6,Math.min(m,k-Y-6)),y:Math.max(6,Math.min(g,W-Y-6))}}function w(m,g){let k=V(m,g);return t.style.left=k.x+"px",t.style.top=k.y+"px",k}let u=null;try{u=JSON.parse(localStorage.getItem(ce)||"null")}catch{}let J=u&&typeof u.x=="number"?u:{x:K()-Y-16,y:B()-Y-76};w(J.x,J.y);function M(m){if(!(H||X&&m)){if(o.dataset.open=m?"1":"0",t.setAttribute("aria-expanded",m?"true":"false"),m){try{h.dispatchEvent(new(h.Event||Event)("mz-shell-close"))}catch{}T()}try{localStorage.setItem(ze,m?"1":"0")}catch{}}}j.addEventListener("click",()=>M(!1)),x.addEventListener("click",()=>M(!1));function E(){try{let m=(h.localStorage&&h.localStorage.getItem("dmk:theme"))==="dark"?"dark":"light";o.setAttribute("data-theme",m)}catch{o.setAttribute("data-theme","light")}}let $=()=>{o.dataset.open==="1"&&M(!1)};E(),h.addEventListener("mz-theme-change",E),h.addEventListener("mz-jsz-close",$);function T(){let m=t.getBoundingClientRect(),g=s.offsetWidth||320,k=s.offsetHeight||300,W=K(),n=B(),a=m.right-g;a=Math.max(8,Math.min(a,W-g-8));let r=m.top-k-10;r<8&&(r=m.bottom+10),r+k>n-8&&(r=Math.max(8,n-k-8)),s.style.left=a+"px",s.style.top=r+"px"}let I=!1,L=!1,R=0,U=0,F=0,S=0;t.addEventListener("pointerdown",m=>{if(!(m.button!==void 0&&m.button!==0)){I=!0,L=!1,R=m.clientX,U=m.clientY,F=parseFloat(t.style.left)||0,S=parseFloat(t.style.top)||0;try{t.setPointerCapture(m.pointerId)}catch{}o.dataset.drag="1",m.preventDefault()}}),t.addEventListener("pointermove",m=>{if(!I)return;let g=m.clientX-R,k=m.clientY-U;!L&&Math.abs(g)+Math.abs(k)>4&&(L=!0),L&&(w(F+g,S+k),o.dataset.open==="1"&&T())});function O(m){if(I){I=!1,o.dataset.drag="0";try{t.releasePointerCapture(m.pointerId)}catch{}if(L){let g=w(parseFloat(t.style.left)||0,parseFloat(t.style.top)||0);try{localStorage.setItem(ce,JSON.stringify(g))}catch{}o.dataset.open==="1"&&T()}else M(o.dataset.open!=="1")}}t.addEventListener("pointerup",O),t.addEventListener("pointercancel",O),t.addEventListener("keydown",m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),M(o.dataset.open!=="1"))});let P=m=>{!X&&m.key==="Escape"&&o.dataset.open==="1"&&M(!1)};z.addEventListener("keydown",P);let D=null,ne=()=>{X||H||(clearTimeout(D),D=setTimeout(()=>{if(X||H)return;let m=w(parseFloat(t.style.left)||0,parseFloat(t.style.top)||0);try{localStorage.setItem(ce,JSON.stringify(m))}catch{}o.dataset.open==="1"&&T()},120))};h.addEventListener("resize",ne);let se=m=>{H||(X=!m,o.style.display=m?"":"none",m?(w(parseFloat(t.style.left)||0,parseFloat(t.style.top)||0),o.dataset.open==="1"&&T()):o.dataset.open==="1"&&M(!1))};re=()=>{clearTimeout(D),D=null;try{h.removeEventListener("mz-theme-change",E)}catch{}try{h.removeEventListener("mz-jsz-close",$)}catch{}try{z.removeEventListener("keydown",P)}catch{}try{h.removeEventListener("resize",ne)}catch{}o.parentNode&&o.parentNode.removeChild(o)};let G=(function(){try{return localStorage.getItem(ze)||"0"}catch{return"0"}})();return M(G==="1"),{host:o,panel:p,setVisible:se}}function xe(){try{if(typeof getVariables!="function")return"latest";let c=window.SillyTavern&&window.SillyTavern.getContext?window.SillyTavern.getContext():null,o=c&&Array.isArray(c.chat)?c.chat.length:0;for(let t=o-1;t>=0;t--){let s=getVariables({type:"message",message_id:t});if(s&&s.stat_data)return t}}catch{}return"latest"}function He(){if(window.__mzJszScoped)return;let c=window.getVariables,o=window.updateVariablesWith;if(typeof c!="function"||typeof o!="function")return;let t=s=>!!s&&s.type==="message"&&(s.message_id==="latest"||s.message_id===void 0||s.message_id===null);try{window.getVariables=function(s){return t(s)?c(Object.assign({},s,{message_id:xe()})):c(s)},window.updateVariablesWith=function(s,p){return t(p)?o(s,Object.assign({},p,{message_id:xe()})):o(s,p)},window.__mzJszScoped=1}catch(s){console.warn("[金手指] 变量作用域接管失败，退回原版 latest：",s&&s.message)}}function De(c){let o=z.defaultView||window;Q=he(o);function t(){if(H||ee)return;let s=typeof tavern_events<"u"&&tavern_events||o.tavern_events;if(typeof eventOn!="function"||!s||!s.CHAT_CHANGED){be<20&&(be+=1,le=setTimeout(t,500));return}try{let p=eventOn(s.CHAT_CHANGED,()=>{if(H)return;let j=he(o);if(j!==void 0){if(!Q&&j){Q=j,c.setVisible(!0);return}Q&&c.setVisible(j===Q)}});ee=()=>{p&&typeof p.stop=="function"&&p.stop()}}catch{}}t()}function ie(){if(H)return;H=!0,clearTimeout(le),le=null;try{ee&&(ee(),ee=null)}catch{}try{re&&(re(),re=null)}catch{}try{window.removeEventListener("pagehide",oe)}catch{}try{window.removeEventListener("unload",oe)}catch{}me.concat(["mz-jsz-form-css"]).forEach(o=>{let t=z.getElementById(o);t&&t.parentNode&&t.parentNode.removeChild(t)});try{window.__mzJinshouzhi&&window.__mzJinshouzhi.destroy===ie&&delete window.__mzJinshouzhi}catch{window.__mzJinshouzhi=void 0}}function oe(){ie()}async function Pe(){console.log("[金手指] v0.7.3 · theme="+te+(Z?" · fields="+Z:" · 树模式")),He(),Ne(te);let c=Ae();De(c);try{window.addEventListener("pagehide",oe,{once:!0})}catch{}try{window.addEventListener("unload",oe,{once:!0})}catch{}let o=s=>{c.panel.innerHTML='<div style="padding:14px 8px;font-size:12px;line-height:1.9;color:#625349">'+s+"</div>"};if(C&&C.config&&typeof C.mountForm=="function"){c.panel.innerHTML="",C.mountForm({panel:c.panel,hostDoc:z,config:C.config});return}if(Z){o("正在加载字段配置…");let s=/^https?:/i.test(Z)?Z:new URL("fields/"+Z.replace(/[^\w-]/g,"")+".json",ae).href;try{let p=await fetch(s);if(!p.ok)throw new Error("HTTP "+p.status);let j=await p.json(),x=await import(new URL("form.js",ae).href);if(H)return;c.panel.innerHTML="",x.mountForm({panel:c.panel,hostDoc:z,config:j});return}catch(p){console.error("[金手指] 表单模式失败",p),o('字段配置没加载起来。<br><span style="opacity:.7">'+String(p&&p.message||p)+"</span><br>检查 fields 参数，或改用不带 fields 的地址走变量树。");return}}o("正在加载变量管理器…");try{await import(new URL(Me,ae).href)}catch(s){console.error("[金手指] 原版核心加载失败",s),o('变量管理器加载失败。<br>多半是网络拿不到 jsdelivr，或原版改了路径。<br><span style="opacity:.7">'+String(s&&s.message||s)+"</span>");return}let t=await Ie();if(!H){if(!t){console.warn("[金手指] 没找到原版挂载节点，降级为「只套主题」。"),o("原版加载了，但没找到它的挂载点。<br>它挂在「扩展设置」面板里，可能是面板还没打开过。<br>打开一次「扩展」，再刷新页面。"),ge(z);return}t.dataset.mzMoved="1",c.panel.innerHTML="",c.panel.appendChild(t),ge(t),console.log("[金手指] 已搬进浮层")}}function ge(c){if(!c)return;c.classList&&c.classList.contains("th-variable-manager")&&c.setAttribute("data-mz-theme",te),(c.querySelectorAll?c.querySelectorAll(".th-variable-manager"):[]).forEach(t=>t.setAttribute("data-mz-theme",te))}var Me,b,ze,z,ve,ye,C,te,Z,ae,H,X,re,ee,le,be,Q,me,Y,ce,je=ke(()=>{Me="core/variable-manager.js",b="mz-jsz-host",ze="mz-jsz-open",z=(function(){try{return window.parent.document}catch{return document}})(),ve=import.meta.url,ye=new URL(ve).searchParams,C=typeof window<"u"&&window.__MZ_JSZ_INLINED__?window.__MZ_JSZ_INLINED__:null;if(C&&typeof window<"u")try{delete window.__MZ_JSZ_INLINED__}catch{}te=(C&&C.theme||ye.get("theme")||"manfan").replace(/[^\w-]/g,""),Z=C&&C.fields?String(C.fields):(ye.get("fields")||"").trim(),ae=new URL("./",ve),H=!1,X=!1,re=null,ee=null,le=null,be=0,me=[];Y=44,ce="mz-jsz-pos";window.__mzJinshouzhi?console.info("[金手指] 已经跑过了，跳过。"):(window.__mzJinshouzhi={theme:te,at:Date.now(),destroy:ie,销毁:ie},queueMicrotask(Pe))});var de=`/* 主题骨架 —— 新主题先 import 它，再改自己那一组变量。
   悬浮球外壳读 --mz-jsz-*；原版组件读 --SmartTheme*。
   两套都只改变量，不碰类名。 */

:root {
  --mz-jsz-surface: #f9f1df;
  --mz-jsz-ink: #352722;
  --mz-jsz-line: #c8c3b1;
  --mz-jsz-ball: #8c5a2b;
  --mz-jsz-ball-ink: #f9f1df;
  --mz-jsz-font: -apple-system, "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif;
}

.th-variable-manager[data-mz-theme] {
  border-radius: 4px;
  font-family: var(--mz-jsz-font);
}

/* 原版部分按钮写死了圆角与字号，这里统一一次 */
.th-variable-manager[data-mz-theme] .th-toolbar-btn,
.th-variable-manager[data-mz-theme] .search-field {
  border-radius: 3px !important;
}
`;var pe=`@import url('./_base.css');

/* 迷宫饭 · 冷素白日间 / 深石青蓝夜间（与 st-frontend tokens.css 同步） */

#mz-jsz-host {
  --mz-jsz-surface: #f4f6f5;
  --mz-jsz-surface-sub: #dde2e1;
  --mz-jsz-ink: #181c20;
  --mz-jsz-ink-2: #343b42;
  --mz-jsz-ink-3: #4c565e;
  --mz-jsz-line: rgba(24, 28, 32, .24);
  --mz-jsz-accent: #b81a35;
  --mz-jsz-accent-ink: #fff9f5;
  --mz-jsz-ok: #316645;
  --mz-jsz-ball: #f4f6f5;
  --mz-jsz-ball-ink: #181c20;
  --mz-jsz-ball-ring: #181c20;
  --mz-jsz-font: "Noto Serif SC", "Source Han Serif SC", "Songti SC", -apple-system, sans-serif;
}

#mz-jsz-host[data-theme="dark"] {
  --mz-jsz-surface: #1b2830;
  --mz-jsz-surface-sub: #142026;
  --mz-jsz-ink: #f2ece0;
  --mz-jsz-ink-2: #c7d0cf;
  --mz-jsz-ink-3: #9ab0b0;
  --mz-jsz-line: rgba(242, 236, 224, .28);
  --mz-jsz-accent: #cf1f3c;
  --mz-jsz-accent-ink: #fff7f5;
  --mz-jsz-ok: #76bf87;
  --mz-jsz-ball: #1c2c34;
  --mz-jsz-ball-ink: #f2ece0;
  --mz-jsz-ball-ring: #e2ae52;
}

.th-variable-manager[data-mz-theme="manfan"] {
  --SmartThemeBorderColor: var(--mz-jsz-line);
  --SmartThemeBodyColor: var(--mz-jsz-ink);
  --SmartThemeEmColor: var(--mz-jsz-accent);
  --SmartThemeQuoteColor: var(--mz-jsz-ink-3);
  --SmartThemeBlurTintColor: var(--mz-jsz-surface-sub);
  --ui-color-sec: var(--mz-jsz-surface-sub);

  background: transparent;
  color: var(--mz-jsz-ink);
}

.th-variable-manager[data-mz-theme="manfan"] .th-toolbar-root {
  border: 1px solid var(--mz-jsz-line) !important;
  background: var(--mz-jsz-surface-sub) !important;
  border-radius: 2px !important;
}

.th-variable-manager[data-mz-theme="manfan"] .th-toolbar-btn {
  border: 1px solid var(--mz-jsz-line) !important;
  background: var(--mz-jsz-surface) !important;
  color: var(--mz-jsz-ink-2) !important;
}

.th-variable-manager[data-mz-theme="manfan"] .th-toolbar-btn:hover:not(:disabled) {
  border-color: var(--mz-jsz-accent) !important;
  background: var(--mz-jsz-accent) !important;
  color: var(--mz-jsz-accent-ink) !important;
}

.th-variable-manager[data-mz-theme="manfan"] .search-field {
  border: 1px solid var(--mz-jsz-line) !important;
  background: var(--mz-jsz-surface) !important;
}

.th-variable-manager[data-mz-theme="manfan"] .search-field input {
  color: var(--mz-jsz-ink) !important;
}

.th-variable-manager[data-mz-theme="manfan"] .tree-node,
.th-variable-manager[data-mz-theme="manfan"] .tree-node__row {
  border-color: var(--mz-jsz-line) !important;
}

.th-variable-manager[data-mz-theme="manfan"] input,
.th-variable-manager[data-mz-theme="manfan"] textarea,
.th-variable-manager[data-mz-theme="manfan"] select {
  background: var(--mz-jsz-surface-sub) !important;
  border: 1px solid var(--mz-jsz-line) !important;
  color: var(--mz-jsz-ink) !important;
  border-radius: 2px !important;
}

.th-variable-manager[data-mz-theme="manfan"] {
  --string: #3a734f;
  --object: #215b66;
  --editing: #b58126;
  --changed: #cf1f3c;
  --adding: #3a734f;
  --placeholder: #8a949c;
}

#mz-jsz-host[data-theme="dark"] .th-variable-manager[data-mz-theme="manfan"] {
  --string: #76bf87;
  --object: #5bb8c4;
  --editing: #e2ae52;
  --changed: #e0435b;
  --adding: #76bf87;
  --placeholder: #7b9094;
}

.th-variable-manager[data-mz-theme="manfan"] hr {
  border: 0;
  border-top: 1px dashed var(--mz-jsz-line) !important;
}

.th-variable-manager[data-mz-theme="manfan"] ::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}

.th-variable-manager[data-mz-theme="manfan"] ::-webkit-scrollbar-thumb {
  background: var(--mz-jsz-accent);
  border-radius: 2px;
}

.th-variable-manager[data-mz-theme="manfan"] ::-webkit-scrollbar-track {
  background: transparent;
}
`;var fe={版本:2,卡:"迷宫饭金手指",派生:[{目标:"玩家.生命.最大HP",常数:20,项:[{路径:"玩家.属性.体魄",系数:.5,缺省:50}],min:1},{目标:"玩家.生命.最大MP",常数:0,项:[{路径:"玩家.属性.学识",系数:.5,缺省:50},{路径:"玩家.属性.意志",系数:.25,缺省:50}],min:0}],页:[{名:"概览",分组:[{名:"时间与地点",字段:[{路径:"世界.时刻.年",标签:"年",类型:"number",min:1,max:9999},{路径:"世界.时刻.月",标签:"月",类型:"number",min:1,max:12},{路径:"世界.时刻.日",标签:"日",类型:"number",min:1,max:31},{路径:"世界.时刻.时间",标签:"时刻",类型:"text",提示:"写成 09:00 这样"},{路径:"世界.位置.大区域",标签:"大区域",类型:"text",提示:"岛 / 东方大陆 / 海洋…"},{路径:"世界.位置.小区域",标签:"小区域",类型:"text",提示:"迷宫第 N 层 / 梅里尼村…"},{路径:"世界.位置.小地点",标签:"小地点",类型:"text",提示:"新手广场 / 旧墓室回廊…"},{路径:"世界.深度",标签:"深度",类型:"number",min:0,max:8,提示:"0 是地面；黄金之乡单独处理"},{路径:"世界.天气",标签:"天气",类型:"text",提示:"地下也写，写的是体感"},{路径:"世界.营地",标签:"营地",类型:"text"}]},{名:"玩家",字段:[{路径:"玩家.身份.种族",标签:"种族",类型:"select",选项:["长身人","半身人","精灵","矮人","地精","半兽人","狗头人","食人魔","兽人","半精灵"]},{路径:"玩家.身份.年龄",标签:"年龄",类型:"number",min:1,max:500},{路径:"玩家.身份.战斗职业",标签:"战斗职业",类型:"text"},{路径:"玩家.身份.生活职业",标签:"生活职业",类型:"text",提示:"没有就留空"},{路径:"玩家.身份.副业",标签:"副业",类型:"text",提示:"没有就留空（存 null）",空为null:!0},{路径:"玩家.生命.当前HP",标签:"当前 HP",类型:"number",min:0,max:999},{路径:"玩家.生命.最大HP",标签:"最大 HP",类型:"number",min:1,max:999,提示:"随体魄自动重算：20 + 体魄÷2（当前 HP 允许超上限）。",只读:!0},{路径:"玩家.生命.当前MP",标签:"当前 MP",类型:"number",min:0,max:999},{路径:"玩家.生命.最大MP",标签:"最大 MP",类型:"number",min:0,max:999,提示:"随学识与意志自动重算：学识÷2 + 意志÷4（当前 MP 允许超上限）。",只读:!0},{路径:"玩家.金钱",标签:"金钱",类型:"number",min:0,max:999999}]},{名:"六属性",列:2,字段:[{路径:"玩家.属性.体魄",标签:"体魄",类型:"number",min:5,max:95},{路径:"玩家.属性.敏捷",标签:"敏捷",类型:"number",min:5,max:95},{路径:"玩家.属性.学识",标签:"学识",类型:"number",min:5,max:95},{路径:"玩家.属性.洞察",标签:"洞察",类型:"number",min:5,max:95},{路径:"玩家.属性.意志",标签:"意志",类型:"number",min:5,max:95},{路径:"玩家.属性.魅力",标签:"魅力",类型:"number",min:5,max:95}]},{名:"状态与资源",字段:[{路径:"玩家.状态.体虚",标签:"体虚",类型:"bool"},{路径:"玩家.状态.异常",标签:"异常（最多 8 条）",类型:"map",子字段:[{键:"级",类型:"number",min:1,max:3},{键:"部位",类型:"text"},{键:"剩余",类型:"text"}],可增:!0,可删:!0,增提示:"输入状态名：创伤/灼伤/感染/中毒/麻痹/腐蚀伤/失温/缺氧/石化/被魅惑/迷幻/灵魂混杂/恐惧/魔力枯竭/体虚/被寄生",空提示:"没有异常。"},{路径:"饱食度",标签:"饱食度",类型:"number",min:0,max:100,提示:"低于 35 会开始掉属性"},{路径:"士气",标签:"士气",类型:"number",min:0,max:100},{路径:"世界.成长度",标签:"迷宫成长度",类型:"number",min:1,max:5,提示:"按原著区间"}]}]},{名:"人物",分组:[{名:"在场的人",字段:[{路径:"在场",标签:"在场",类型:"map",子字段:[{键:"此刻状态",类型:"text"},{键:"心声",类型:"text"}],可增:!0,可删:!0,增提示:"输入名字，加一个在场的人",空提示:"此刻身边没人。"}]},{名:"人物关系",字段:[{路径:"人物",标签:"人物",类型:"map",子字段:[{键:"身份",类型:"text"},{键:"好感",类型:"number",min:0,max:100},{键:"关系",类型:"text"},{键:"欲念",类型:"text"},{键:"同行",类型:"bool"}],可增:!0,可删:!1,增提示:"输入名字，加一条人物记录",空提示:"还没有认识的人。"}]}]},{名:"背包",分组:[{名:"携带",字段:[{路径:"玩家.背包",标签:"背包",类型:"map",子字段:[{键:"type",类型:"text"},{键:"qty",类型:"number",min:0,max:999},{键:"品质",类型:"select",选项:["","劣质","普通","精良","传说","特殊"]},{键:"说明",类型:"text"}],可增:!0,可删:!0,增提示:"输入物品名后添加",空提示:"包里什么都没有。",清空:{键:"qty",小于等于:0}},{路径:"玩家.装备.武器",标签:"武器",类型:"text"},{路径:"玩家.装备.防具",标签:"防具",类型:"text"},{路径:"玩家.装备.饰品",标签:"饰品",类型:"text"}]}]},{名:"委托",分组:[{名:"手上的活",字段:[{路径:"委托",类型:"map",可增:!0,可删:!0,增提示:"输入委托名后添加",空提示:"目前没有接活。",子字段:[{键:"委托人",类型:"text"},{键:"目标",类型:"text"},{键:"报酬",类型:"text"},{键:"期限",类型:"text"},{键:"状态",类型:"select",选项:["进行中","已完成","失败","放弃"]}]}]}]},{名:"进度",分组:[{名:"里程碑",列:2,字段:[{路径:"世界.里程碑.M01",标签:"M01 首次独自解决一次遭遇",类型:"bool"},{路径:"世界.里程碑.M02",标签:"M02 首次做出绝品料理",类型:"bool"},{路径:"世界.里程碑.M03",标签:"M03 首次带全队活着回来",类型:"bool"},{路径:"世界.里程碑.M04",标签:"M04 首次识别魔物并记录",类型:"bool"},{路径:"世界.里程碑.M05",标签:"M05 首次复活他人",类型:"bool"},{路径:"世界.里程碑.M06",标签:"M06 死过一次并复活",类型:"bool"},{路径:"世界.里程碑.M07",标签:"M07 成为黄金之国国王",类型:"bool"}]},{名:"剧情节点",字段:[{路径:"世界.节点",标签:"节点",类型:"map",子字段:[{键:"状态",类型:"select",选项:[{标签:"未触及",值:"未触及"},{标签:"已发生",值:!0},{标签:"已排除",值:!1},{标签:"已改写",值:"changed"}]},{键:"路径",类型:"text"}],可增:!1,可删:!1,空提示:"还没有推进任何节点。",键名表:{E01:"莱欧斯与法琳有剥金团经历",E02:"莱欧斯队已组成",E03:"玛露希尔在队中",E04:"有人去讨伐红龙",E05:"法琳已死",E06:"娜玛莉离队",E07:"修洛离队",E08:"森西入队",E09:"伊津津美入队",E10:"红龙已死",E11:"黑魔术被使用",E12:"法琳复活",E13:"法琳发生异变",E14:"希斯路现身",E15:"希斯路退场",E16:"金丝雀抵达",E17:"迷宫之主易主",E18:"恶魔现身",E19:"恶魔夺舍某人",E20:"恶魔被击败或封印",E21:"迷宫浮上地面",E22:"黄金之国新王加冕",E23:"法琳完全复活"},固定键:["E01","E02","E03","E04","E05","E06","E07","E08","E09","E10","E11","E12","E13","E14","E15","E16","E17","E18","E19","E20","E21","E22","E23"]}]}]}]};function ue(c){let{panel:o,hostDoc:t,config:s}=c,p=n=>JSON.parse(JSON.stringify(n===void 0?null:n)),j="mz-jsz-form-css";if(!t.getElementById(j)){let n=t.createElement("style");n.id=j,n.textContent=`
      .mz-f{display:flex;flex-direction:column;gap:8px;font-size:12px;color:var(--mz-jsz-ink,#352722)}
      .mz-f-t{font:600 12.5px/1.6 inherit;letter-spacing:.06em;color:var(--mz-jsz-ink,#1b1d20)}
      .mz-f-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;
        padding-bottom:7px;border-bottom:1px dashed var(--mz-jsz-line,#c8c3b1)}
      .mz-f-bar label{font-size:11px;color:var(--mz-jsz-ink-3,#626a72)}
      .mz-f-bar input[type=number]{width:64px}
      .mz-tabs{display:flex;gap:4px;flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;
        scrollbar-width:none;padding:2px 0 6px;border-bottom:1px solid var(--mz-jsz-line,#c8c3b1)}
      .mz-tabs::-webkit-scrollbar{display:none}
      .mz-tab{flex:0 0 auto;white-space:nowrap;font:13px inherit;min-height:36px;padding:4px 11px;border-radius:2px;cursor:pointer;
        border:1px solid transparent;background:transparent;color:var(--mz-jsz-ink-3,#626a72);-webkit-tap-highlight-color:transparent}
      .mz-tab:hover{color:var(--mz-jsz-ink,#1b1d20)}
      .mz-tab[aria-selected="true"]{border-color:var(--mz-jsz-line,#c8c3b1);
        background:var(--mz-jsz-surface,#f9f1df);color:var(--mz-jsz-accent,#cf1f3c);font-weight:600;
        box-shadow:inset 0 -2px 0 var(--mz-jsz-accent,#cf1f3c)}
      .mz-page{display:none;flex-direction:column;gap:2px}
      .mz-page[data-on="1"]{display:flex}
      .mz-f input,.mz-f select,.mz-f textarea{
        font:12px/1.5 inherit;padding:4px 7px;border-radius:2px;
        border:1px solid var(--mz-jsz-line,#c8c3b1);
        background:var(--mz-jsz-surface,#f9f1df);color:var(--mz-jsz-ink,#352722)}
      .mz-f input:focus,.mz-f select:focus,.mz-f textarea:focus{outline:2px solid var(--mz-jsz-accent,#cf1f3c);outline-offset:1px}
      .mz-f-btn{font:12px inherit;padding:5px 12px;border-radius:2px;cursor:pointer;
        border:1px solid var(--mz-jsz-line,#c8c3b1);background:transparent;color:var(--mz-jsz-ink,#352722)}
      .mz-f-btn:hover{border-color:var(--mz-jsz-accent,#cf1f3c);color:var(--mz-jsz-ink,#1b1d20)}
      .mz-f-btn[data-main]{background:var(--mz-jsz-accent,#cf1f3c);border-color:var(--mz-jsz-ink,#1b1d20);color:var(--mz-jsz-accent-ink,#fff9f5);font-weight:600}
      .mz-f-btn[data-main]:hover{background:var(--mz-jsz-accent,#cf1f3c);color:#fff}
      .mz-f-btn:disabled{opacity:.45;cursor:not-allowed}
      .mz-f-btn[data-mini]{padding:2px 7px;font-size:11px}
      .mz-f-btn[data-del]{border-color:#ca754a;color:var(--mz-jsz-accent,#cf1f3c);background:#fff4eb}
      .mz-g>h3{font:600 12px/1.6 inherit;letter-spacing:.08em;color:var(--mz-jsz-ink,#1b1d20);
        margin:9px 0 5px;padding-bottom:3px;border-bottom:1px solid var(--mz-jsz-line,#c8c3b1)}
      .mz-r{display:grid;grid-template-columns:88px 1fr;gap:5px 10px;align-items:center;margin:5px 0}
      .mz-r>span{font-size:12px;color:var(--mz-jsz-ink-2,#40464c);line-height:1.4;word-break:break-word}
      .mz-r>div{display:flex;align-items:center;gap:6px;min-width:0}
      .mz-r input[type=text],.mz-r select{width:100%}
      .mz-r input[type=checkbox]{width:15px;height:15px;accent-color:var(--mz-jsz-accent,#cf1f3c)}
      .mz-hint{grid-column:2;font-size:10.5px;color:var(--mz-jsz-ink-3,#626a72);margin-top:-2px}
      .mz-ro{display:inline-block;min-width:44px;padding:3px 8px;border-radius:2px;
        border:1px dashed var(--mz-jsz-line,#c8c3b1);background:var(--paper-deep,rgba(0,0,0,.04));
        color:var(--mz-jsz-ink-3,#626a72);font-variant-numeric:tabular-nums;font-size:12px}

      .mz-c2{display:grid;grid-template-columns:1fr 1fr;gap:8px 10px;margin:6px 0}
      .mz-mini{display:flex;flex-direction:column;gap:3px;min-width:0}
      .mz-mini>label{font-size:11px;color:var(--mz-jsz-ink-2,#40464c)}
      .mz-mini input,.mz-mini select{width:100%}
      .mz-mini input[type=checkbox]{width:14px;height:14px;flex:0 0 auto}
      .mz-ck{display:flex;align-items:flex-start;gap:6px;font-size:11.5px;line-height:1.5;
        color:var(--mz-jsz-ink-3,#626a72);cursor:pointer;padding:2px 0}
      .mz-ck span{min-width:0;word-break:break-word}
      /* 自绘勾选框：系统默认框在深色主题下几乎看不出勾没勾 */
      .mz-cb{appearance:none;-webkit-appearance:none;width:15px;height:15px;flex:0 0 15px;
        margin:1px 0 0;border:1px solid var(--mz-jsz-line,rgba(27,29,32,.3));border-radius:2px;background:var(--mz-jsz-surface-sub,#f2f1ed);
        position:relative;cursor:pointer;transition:background .12s,border-color .12s}
      .mz-cb:hover{border-color:#8c5a2b}
      .mz-cb:checked{background:var(--mz-jsz-accent,#cf1f3c);border-color:var(--mz-jsz-ink,#1b1d20)}
      .mz-cb:checked::after{content:"";position:absolute;left:4px;top:1px;width:4px;height:8px;
        border:solid #f9f1df;border-width:0 2px 2px 0;transform:rotate(45deg)}
      .mz-cb:focus-visible{outline:2px solid var(--mz-jsz-accent,#cf1f3c);outline-offset:2px}
      .mz-ck:has(.mz-cb:checked){color:var(--mz-jsz-ink,#1b1d20)}
      .mz-ck:has(.mz-cb:checked) span{font-weight:600}
      .mz-g>h3 .mz-count{float:right;font-weight:400;color:var(--mz-jsz-ink-3,#626a72);letter-spacing:0}

      .mz-map{display:flex;flex-direction:column;gap:7px;margin:6px 0}
      .mz-item{border:1px solid var(--mz-jsz-line,#c8c3b1);border-left:2px solid var(--mz-jsz-accent,#cf1f3c);
        border-radius:2px;padding:7px 9px;background:var(--mz-jsz-surface-sub,#f2f1ed)}
      .mz-item-h{display:flex;align-items:center;gap:6px;margin-bottom:5px}
      .mz-item-h b{font:600 12px inherit;color:var(--mz-jsz-accent,#cf1f3c)}
      .mz-item-h .mz-sp{margin-left:auto}
      .mz-sub{display:grid;grid-template-columns:58px 1fr;gap:5px 8px;align-items:center;margin:3px 0}
      .mz-sub>span{font-size:11px;color:var(--mz-jsz-ink-3,#626a72)}
      .mz-add{display:flex;gap:6px;margin-top:2px}
      .mz-add input{flex:1;min-width:0}
      .mz-empty{font-size:11.5px;color:var(--mz-jsz-ink-3,#626a72);padding:6px 0}

      .mz-f-foot{display:flex;align-items:center;gap:8px;flex-wrap:wrap;
        padding-top:8px;border-top:1px dashed var(--mz-jsz-line,#c8c3b1)}
      .mz-msg{margin-left:auto;font-size:11px;color:var(--mz-jsz-ok,#3a734f)}
      .mz-msg[data-err]{color:var(--mz-jsz-accent,#cf1f3c)}
      @media (max-width:640px){
        .mz-f{font-size:14px}
        .mz-f input,.mz-f select,.mz-f textarea{font-size:16px;min-height:40px;padding:6px 9px}
        .mz-f-btn{min-height:40px;padding:6px 13px;font-size:14px}
        .mz-f-btn[data-mini]{min-height:36px;padding:5px 10px;font-size:13px}
        .mz-tab{min-height:40px;padding:6px 13px;font-size:14px}
        .mz-r{grid-template-columns:80px 1fr}
        .mz-r>span{font-size:13px}
        .mz-cb{width:20px;height:20px;flex:0 0 20px}
        .mz-cb:checked::after{left:6px;top:2px;width:5px;height:10px}
        .mz-ck{align-items:center;min-height:36px;font-size:13px}
        .mz-c2{grid-template-columns:1fr}
      }
    `,(t.head||t.documentElement).appendChild(n)}function x(n,a){return a.split(".").reduce((r,e)=>r?.[e],n)}function h(n,a,r){let e=a.split("."),l=n;for(let i=0;i<e.length-1;i++)(l[e[i]]==null||typeof l[e[i]]!="object")&&(l[e[i]]={}),l=l[e[i]];l[e[e.length-1]]=r}let K=()=>{try{if(typeof getLastMessageId=="function")return getLastMessageId()}catch{}return-1};function B(n){try{if(typeof Mvu<"u"&&Mvu.getMvuData){let a=Mvu.getMvuData({type:"message",message_id:n}),r=x(a,"stat_data");if(r)return{ok:!0,all:a,sd:r}}}catch{}try{if(typeof getVariables=="function"){let a=getVariables({type:"message",message_id:n}),r=a&&a.stat_data?a.stat_data:a;if(r)return{ok:!0,all:a,sd:r}}}catch{}return{ok:!1}}let V=s.页||[{名:"",分组:s.分组||[]}],w=K(),u=null,J=!1,M=0;o.innerHTML="";let E=t.createElement("div");E.className="mz-f",E.innerHTML='<div class="mz-f-bar"><span class="mz-f-t" data-f="title"></span><label>楼层</label><input type="number" data-f="floor" value="'+Number(w)+'"><button class="mz-f-btn" data-mini data-f="reload">重读</button><span class="mz-msg" data-f="msg"></span></div><div class="mz-tabs" role="tablist"></div><div data-f="pages"></div><div class="mz-f-foot"><button class="mz-f-btn" data-f="reset">还原</button><button class="mz-f-btn" data-main data-f="save" disabled>保存修改</button></div>',E.querySelector('[data-f="title"]').textContent=s.卡||"变量",o.appendChild(E);let $=E.querySelector(".mz-tabs"),T=E.querySelector('[data-f="pages"]'),I=E.querySelector('[data-f="msg"]'),L=E.querySelector('[data-f="save"]'),R=Array.isArray(s.派生)?s.派生:[],U=new Map;function F(n){!u||!R.length||R.forEach(a=>{if(!a||!a.目标||!Array.isArray(a.项)||n&&!a.项.some(i=>i&&i.路径===n))return;let r=Number(a.常数)||0;a.项.forEach(i=>{if(!i||!i.路径)return;let f=x(u,i.路径),d=f!=null&&f!==""&&isFinite(Number(f))?Number(f):Number(i.缺省)||0;r+=d*(Number(i.系数)||0)});let e=Math.round(r);a.min!=null&&(e=Math.max(Number(a.min),e)),a.max!=null&&(e=Math.min(Number(a.max),e)),h(u,a.目标,e);let l=U.get(a.目标);l&&(l.textContent=String(e))})}function S(n,a){I.textContent=n||"",a?I.setAttribute("data-err","1"):I.removeAttribute("data-err"),n&&setTimeout(()=>{I.textContent===n&&(I.textContent="")},3e3)}function O(){J=!0,L.disabled=!1,L.textContent="保存修改 ●"}function P(){J=!1,L.disabled=!0,L.textContent="保存修改"}function D(n,a,r){let e;if(n.只读)return e=t.createElement("span"),e.className="mz-ro",e.textContent=a==null||a===""?"—":String(a),e.setAttribute("aria-label",n.标签||n.路径),n.路径&&U.set(n.路径,e),e;if(n.类型==="select"){let l=(n.选项||[]).map(d=>d&&typeof d=="object"?{标签:String(d.标签),值:d.值}:{标签:String(d),值:d});e=t.createElement("select"),l.forEach((d,N)=>{let A=t.createElement("option");A.value=String(N),A.textContent=d.标签,e.appendChild(A)});let i=(d,N)=>typeof d=="boolean"||typeof N=="boolean"?d===N:String(d)===String(N),f=l.findIndex(d=>i(d.值,a));return f<0&&(f=0),e.selectedIndex=f,e.addEventListener("change",()=>{r(l[e.selectedIndex].值),O()}),e}else n.类型==="bool"?(e=t.createElement("input"),e.type="checkbox",e.className="mz-cb",e.checked=a===!0||a===1||a==="true"||a==="1"):n.类型==="number"?(e=t.createElement("input"),e.type="number",n.min!=null&&(e.min=n.min),n.max!=null&&(e.max=n.max),e.value=a??""):(e=t.createElement("input"),e.type="text",e.value=a==null?"":String(a));return e.setAttribute("aria-label",n.标签||n.路径),e.addEventListener("change",()=>{let l;if(n.类型==="bool")l=e.checked;else if(n.类型==="number"){let i=Number(e.value);isFinite(i)||(i=n.min!=null?n.min:0),n.min!=null&&(i=Math.max(n.min,i)),n.max!=null&&(i=Math.min(n.max,i)),e.value=i,l=i}else l=e.value,n.空为null&&String(l).trim()===""&&(l=null);r(l),O()}),e}function ne(n){let a=t.createElement("div");a.className="mz-map";let r=x(u,n.路径),l=(Array.isArray(n.固定键)?n.固定键:[]).slice();if(r&&typeof r=="object"&&Object.keys(r).forEach(function(i){l.indexOf(i)<0&&l.push(i)}),!l.length){let i=t.createElement("div");i.className="mz-empty",i.textContent=n.空提示||"这里还是空的。",a.appendChild(i)}if(l.forEach(i=>{let f=t.createElement("div");f.className="mz-item";let d=t.createElement("div");d.className="mz-item-h";let N=t.createElement("b"),A=n.键名表||{};if(N.textContent=A[i]?i+" "+A[i]:i,d.appendChild(N),n.可删){let _=t.createElement("span");_.className="mz-sp";let v=t.createElement("button");v.className="mz-f-btn",v.setAttribute("data-mini",""),v.setAttribute("data-del",""),v.textContent="移出",v.addEventListener("click",()=>{let y=x(u,n.路径);y&&y[i]!==void 0&&(delete y[i],O(),G())}),_.appendChild(v),d.appendChild(_)}f.appendChild(d),(n.子字段||[]).forEach(_=>{let v=t.createElement("div");v.className="mz-sub";let y=t.createElement("span");y.textContent=_.键,v.appendChild(y);let q=t.createElement("div"),we=x(u,n.路径+"."+i+"."+_.键);q.appendChild(D({..._,路径:n.路径+"."+i+"."+_.键,标签:_.键},we,Ee=>h(u,n.路径+"."+i+"."+_.键,Ee))),v.appendChild(q),f.appendChild(v)}),a.appendChild(f)}),n.可增){let i=t.createElement("div");i.className="mz-add";let f=t.createElement("input");f.type="text",f.placeholder=n.增提示||"输入名字后添加";let d=t.createElement("button");d.className="mz-f-btn",d.setAttribute("data-mini",""),d.textContent="＋ 添加",d.addEventListener("click",()=>{let N=f.value.trim();if(!N)return;let A=n.路径;x(u,A)||h(u,A,{});let _=x(u,A);if(_[N]===void 0){let v={};(n.子字段||[]).forEach(y=>{if(y.类型==="bool")v[y.键]=!1;else if(y.类型==="number")v[y.键]=y.min||0;else if(y.类型==="select"){let q=(y.选项||[])[0];v[y.键]=q&&typeof q=="object"?q.值:q??""}else v[y.键]=""}),_[N]=v,O(),G()}}),i.appendChild(f),i.appendChild(d),a.appendChild(i)}return a}function se(n){let a=t.createElement("section");if(a.className="mz-g",n.名){let r=t.createElement("h3");r.textContent=n.名;let e=n.字段||[];if(e.length>1&&e.every(l=>l.类型==="bool")){let l=e.filter(f=>{let d=x(u,f.路径);return d===!0||d===1||d==="true"||d==="1"}).length,i=t.createElement("span");i.className="mz-count",i.textContent="已达成 "+l+" / "+e.length,r.appendChild(i)}a.appendChild(r)}if(n.列===2){let r=t.createElement("div");return r.className="mz-c2",(n.字段||[]).forEach(e=>{let l=t.createElement("div");if(l.className="mz-mini",e.类型==="bool"){let i=t.createElement("label");i.className="mz-ck",i.appendChild(D(e,x(u,e.路径),d=>{h(u,e.路径,d),F(e.路径)}));let f=t.createElement("span");f.textContent=e.标签||e.路径,i.appendChild(f),l.appendChild(i)}else{let i=t.createElement("label");i.textContent=e.标签||e.路径,l.appendChild(i),l.appendChild(D(e,x(u,e.路径),f=>{h(u,e.路径,f),F(e.路径)}))}r.appendChild(l)}),a.appendChild(r),a}return(n.字段||[]).forEach(r=>{if(r.类型==="map"){a.appendChild(ne(r));return}let e=t.createElement("div");e.className="mz-r";let l=t.createElement("span");l.textContent=r.标签||r.路径,e.appendChild(l);let i=t.createElement("div");if(i.appendChild(D(r,x(u,r.路径),f=>{h(u,r.路径,f),F(r.路径)})),e.appendChild(i),r.提示){let f=t.createElement("div");f.className="mz-hint",f.textContent=r.提示,e.appendChild(f)}a.appendChild(e)}),a}function G(){U.clear(),$.innerHTML="",T.innerHTML="",V.forEach((n,a)=>{if(V.length>1){let e=t.createElement("button");e.className="mz-tab",e.setAttribute("role","tab"),e.setAttribute("aria-selected",a===M?"true":"false"),e.textContent=n.名||"页"+(a+1),e.addEventListener("click",()=>{M=a,$.querySelectorAll(".mz-tab").forEach((l,i)=>l.setAttribute("aria-selected",i===a?"true":"false")),T.querySelectorAll(".mz-page").forEach((l,i)=>l.setAttribute("data-on",i===a?"1":"0"))}),$.appendChild(e)}let r=t.createElement("div");r.className="mz-page",r.setAttribute("data-on",a===M?"1":"0"),(n.分组||[]).forEach(e=>r.appendChild(se(e))),T.appendChild(r)})}function m(){let n=B(w);if(!n.ok){u=null,T.innerHTML='<div style="padding:10px 0;color:var(--mz-jsz-accent,#cf1f3c)">这个楼层没有变量。换一个楼层号，或先让 AI 跑一轮。</div>',$.innerHTML="",P(),S("没读到变量",!0);return}u=p(n.sd),G(),P(),S("已读取楼层 #"+w)}function g(){V.forEach(n=>(n.分组||[]).forEach(a=>(a.字段||[]).forEach(r=>{if(r.类型!=="map"||!r.清空)return;let e=x(u,r.路径);if(!e||typeof e!="object")return;let l=r.清空.键,i=Number(r.清空.小于等于);Object.keys(e).forEach(f=>{let d=Number(x(e,f+"."+l));isFinite(d)&&d<=i&&delete e[f]})})))}function k(){let n=[],a=new Set,r=e=>{e&&!a.has(e)&&(a.add(e),n.push(e))};return V.forEach(e=>(e.分组||[]).forEach(l=>(l.字段||[]).forEach(i=>{i&&i.路径&&r(i.路径)}))),R.forEach(e=>{e&&e.目标&&r(e.目标)}),n}function W(n,a){let r=n&&typeof n=="object"?p(n):{};return k().forEach(e=>{let l=x(a,e);l!==void 0&&h(r,e,p(l))}),r}L.addEventListener("click",async()=>{if(!J||!u)return;g(),F();let n=B(w);if(!n.ok){S("这个楼层已经没有变量了",!0);return}let a=W(n.sd,u);u=p(a);let r=p(n.all);if(typeof Mvu<"u"&&Mvu.replaceMvuData){h(r,"stat_data",a);try{await Mvu.replaceMvuData(r,{type:"message",message_id:w}),P(),S("已保存到楼层 #"+w)}catch(e){console.error("[金手指] 保存失败",e),S("保存失败："+(e&&e.message||e),!0)}}else if(typeof setVariables=="function")try{r&&typeof r=="object"&&"stat_data"in r&&h(r,"stat_data",a),setVariables({type:"message",message_id:w},r&&typeof r=="object"&&"stat_data"in r?r:a,{refresh:"none"}),P(),S("已保存（getVariables 通道）")}catch{S("保存失败",!0)}else if(typeof updateVariablesWith=="function")try{await updateVariablesWith(e=>{let l=e&&e.stat_data?e.stat_data:{};return e.stat_data=W(l,a),e},{type:"message",message_id:w}),P(),S("已保存（updateVariablesWith 通道）")}catch(e){console.error("[金手指] 保存失败",e),S("保存失败："+(e&&e.message||e),!0)}else S("没有可用的写入接口",!0)}),E.querySelector('[data-f="reset"]').addEventListener("click",m),E.querySelector('[data-f="reload"]').addEventListener("click",()=>{let n=Number(E.querySelector('[data-f="floor"]').value);isFinite(n)&&n>=0&&(w=n),m()}),m()}var $e=de+`
`+String(pe).replace(/@import[^;]+;/g,"");window.__MZ_JSZ_INLINED__={theme:"manfan",css:$e,config:fe,mountForm:ue};Promise.resolve().then(()=>je());
