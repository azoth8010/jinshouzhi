var Ee=(c,r,t)=>()=>{if(t)throw t[0];try{return c&&(r=c(c=0)),r}catch(s){throw t=[s],s}};var Be={};function xe(c){try{let r=c&&c.SillyTavern&&typeof c.SillyTavern.getContext=="function"?c.SillyTavern:window.SillyTavern&&typeof window.SillyTavern.getContext=="function"?window.SillyTavern:null;if(!r)return;let t=r.getContext();if(!t)return;if(t.groupId)return"g:"+String(t.groupId);if(t.characterId!==void 0&&t.characterId!==null&&t.characterId!==""){let s=t.characters&&t.characters[t.characterId];return"c:"+String(s&&s.avatar||t.characterId)}return""}catch{return}}function Ne(c){let r=z.head||z.documentElement;if(C&&C.css){let t="mz-jsz-css-inlined-"+(c||"manfan");if(z.getElementById(t))return;let s=z.createElement("style");s.id=t,s.textContent=C.css,r.appendChild(s),me.push(t);return}if(!q){console.warn("[金手指] 当前以 Blob/非路径 URL 启动且未内联 CSS，跳过主题 <link> 注入");return}["_base",c].forEach(t=>{if(!t)return;let s="mz-jsz-css-"+t;if(z.getElementById(s))return;let p=z.createElement("link");p.id=s,p.rel="stylesheet",p.href=new URL(`themes/${t}.css`,q).href,p.onerror=()=>console.warn("[金手指] 主题加载失败：",t),r.appendChild(p),me.push(s)})}function Le(){let c=[z];document!==z&&c.push(document);for(let r of c){let t=Te(r);if(t)return t}return null}function Te(c){let r=c.getElementById&&c.getElementById("extensions_settings2");if(!r)return null;let t=r.querySelectorAll(":scope > div[script_id]");for(let p=t.length-1;p>=0;p--){let w=t[p];if(w.dataset.mzMoved!=="1"&&w.querySelector(".th-variable-manager"))return w}let s=r.querySelector(".th-variable-manager");return s?s.closest("div[script_id]")||s.parentElement:null}function Ie(){return new Promise(c=>{let r=Date.now();(function t(){let s=Le();if(s)return c(s);if(Date.now()-r>8e3)return c(null);requestAnimationFrame(t)})()})}function Ae(){let c=z.getElementById(h);c&&c.parentNode&&c.parentNode.removeChild(c);let r=z.createElement("div");r.id=h,r.innerHTML=`
    <style>
      #${h}{position:fixed;inset:0;z-index:2147483000;pointer-events:none;
        font-family:var(--mz-jsz-font,-apple-system,"Noto Sans SC",sans-serif)}
      #${h} *{box-sizing:border-box}
      #${h} .mz-jsz-ball{position:absolute;width:${K}px;height:${K}px;
        border:2px solid var(--mz-jsz-ball-ring,#1b1d20);cursor:grab;padding:0;touch-action:none;
        clip-path:polygon(14% 0,100% 0,100% 86%,86% 100%,0 100%,0 14%);
        pointer-events:auto;display:flex;align-items:center;justify-content:center;
        background:var(--mz-jsz-ball,#fafaf8);color:var(--mz-jsz-ball-ink,#1b1d20);
        box-shadow:0 8px 20px -8px rgba(0,0,0,.45);transition:box-shadow .16s ease,background .12s ease,color .12s ease;
        -webkit-tap-highlight-color:transparent;user-select:none}
      #${h} .mz-jsz-ball:hover{background:var(--mz-jsz-accent,#cf1f3c);border-color:var(--mz-jsz-accent,#cf1f3c);color:#fff}
      #${h} .mz-jsz-ball:active{cursor:grabbing}
      #${h} .mz-jsz-ball:focus-visible{outline:2px solid var(--mz-jsz-line,#ba8e4a);outline-offset:3px}
      #${h} .mz-jsz-ball svg{width:20px;height:20px;display:block;pointer-events:none}
      #${h}[data-drag="1"] .mz-jsz-ball{box-shadow:0 10px 26px -8px rgba(0,0,0,.6)}
      #${h} .mz-jsz-scrim{position:fixed;inset:0;display:none;pointer-events:auto;
        background:rgba(18,14,10,.32)}
      #${h}[data-open="1"] .mz-jsz-scrim{display:block}
      #${h} .mz-jsz-panel{position:absolute;pointer-events:auto;display:none;
        width:min(420px,calc(100vw - 16px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));
        max-height:min(70vh,640px);max-height:min(70dvh,640px);overflow:auto;overscroll-behavior:contain;
        -webkit-overflow-scrolling:touch;
        background:var(--mz-jsz-surface,#fafaf8);color:var(--mz-jsz-ink,#1b1d20);
        border:1px solid var(--mz-jsz-line,rgba(27,29,32,.3));border-top:4px solid var(--mz-jsz-accent,#cf1f3c);
        border-radius:0;padding:10px 12px;
        box-shadow:0 18px 40px -18px rgba(0,0,0,.55)}
      #${h} .mz-jsz-panel-hd{display:flex;align-items:center;justify-content:space-between;
        gap:8px;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid var(--mz-jsz-line,rgba(27,29,32,.25))}
      #${h} .mz-jsz-panel-hd span{font-size:13.5px;font-weight:700;letter-spacing:.1em;color:var(--mz-jsz-ink,#1b1d20)}
      #${h} .mz-jsz-close{width:36px;height:36px;flex:0 0 auto;border:1px solid var(--mz-jsz-line,rgba(27,29,32,.35));
        background:transparent;color:var(--mz-jsz-ink,#1b1d20);font-size:18px;line-height:1;
        cursor:pointer;display:inline-flex;align-items:center;justify-content:center;
        -webkit-tap-highlight-color:transparent}
      #${h} .mz-jsz-close:hover{background:var(--mz-jsz-accent,#cf1f3c);border-color:var(--mz-jsz-accent,#cf1f3c);color:#fff}
      #${h}[data-open="1"] .mz-jsz-panel{display:block}
      @media (max-width:480px){
        #${h} .mz-jsz-panel{width:calc(100vw - 12px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px));
          max-height:calc(74vh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
          max-height:calc(74dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
          padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px))}
        #${h} .mz-jsz-close{width:44px;height:44px}
      }
      @media (prefers-reduced-motion:reduce){
        #${h} .mz-jsz-ball{transition:none}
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
  `,(z.body||z.documentElement).appendChild(r);let t=r.querySelector(".mz-jsz-ball"),s=r.querySelector(".mz-jsz-panel"),p=r.querySelector(".mz-jsz-panel-body"),w=r.querySelector(".mz-jsz-scrim"),x=r.querySelector(".mz-jsz-close"),b=z.defaultView||window,G=()=>z.documentElement.clientWidth||window.innerWidth,P=()=>z.documentElement.clientHeight||window.innerHeight;function R(m,g){let E=G(),Z=P();return{x:Math.max(6,Math.min(m,E-K-6)),y:Math.max(6,Math.min(g,Z-K-6))}}function j(m,g){let E=R(m,g);return t.style.left=E.x+"px",t.style.top=E.y+"px",E}let f=null;try{f=JSON.parse(localStorage.getItem(ce)||"null")}catch{}let U=f&&typeof f.x=="number"?f:{x:G()-K-16,y:P()-K-76};j(U.x,U.y);function M(m){if(!(D||Q&&m)){if(r.dataset.open=m?"1":"0",t.setAttribute("aria-expanded",m?"true":"false"),m){try{b.dispatchEvent(new(b.Event||Event)("mz-shell-close"))}catch{}T()}try{localStorage.setItem(he,m?"1":"0")}catch{}}}w.addEventListener("click",()=>M(!1)),x.addEventListener("click",()=>M(!1));function k(){try{let m=(b.localStorage&&b.localStorage.getItem("dmk:theme"))==="dark"?"dark":"light";r.setAttribute("data-theme",m)}catch{r.setAttribute("data-theme","light")}}let $=()=>{r.dataset.open==="1"&&M(!1)};k(),b.addEventListener("mz-theme-change",k),b.addEventListener("mz-jsz-close",$);function T(){let m=t.getBoundingClientRect(),g=s.offsetWidth||320,E=s.offsetHeight||300,Z=G(),n=P(),a=m.right-g;a=Math.max(8,Math.min(a,Z-g-8));let i=m.top-E-10;i<8&&(i=m.bottom+10),i+E>n-8&&(i=Math.max(8,n-E-8)),s.style.left=a+"px",s.style.top=i+"px"}let I=!1,L=!1,Y=0,W=0,O=0,S=0;t.addEventListener("pointerdown",m=>{if(!(m.button!==void 0&&m.button!==0)){I=!0,L=!1,Y=m.clientX,W=m.clientY,O=parseFloat(t.style.left)||0,S=parseFloat(t.style.top)||0;try{t.setPointerCapture(m.pointerId)}catch{}r.dataset.drag="1",m.preventDefault()}}),t.addEventListener("pointermove",m=>{if(!I)return;let g=m.clientX-Y,E=m.clientY-W;!L&&Math.abs(g)+Math.abs(E)>4&&(L=!0),L&&(j(O+g,S+E),r.dataset.open==="1"&&T())});function V(m){if(I){I=!1,r.dataset.drag="0";try{t.releasePointerCapture(m.pointerId)}catch{}if(L){let g=j(parseFloat(t.style.left)||0,parseFloat(t.style.top)||0);try{localStorage.setItem(ce,JSON.stringify(g))}catch{}r.dataset.open==="1"&&T()}else M(r.dataset.open!=="1")}}t.addEventListener("pointerup",V),t.addEventListener("pointercancel",V),t.addEventListener("keydown",m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),M(r.dataset.open!=="1"))});let B=m=>{!Q&&m.key==="Escape"&&r.dataset.open==="1"&&M(!1)};z.addEventListener("keydown",B);let H=null,ae=()=>{Q||D||(clearTimeout(H),H=setTimeout(()=>{if(Q||D)return;let m=j(parseFloat(t.style.left)||0,parseFloat(t.style.top)||0);try{localStorage.setItem(ce,JSON.stringify(m))}catch{}r.dataset.open==="1"&&T()},120))};b.addEventListener("resize",ae);let se=m=>{D||(Q=!m,r.style.display=m?"":"none",m?(j(parseFloat(t.style.left)||0,parseFloat(t.style.top)||0),r.dataset.open==="1"&&T()):r.dataset.open==="1"&&M(!1))};re=()=>{clearTimeout(H),H=null;try{b.removeEventListener("mz-theme-change",k)}catch{}try{b.removeEventListener("mz-jsz-close",$)}catch{}try{z.removeEventListener("keydown",B)}catch{}try{b.removeEventListener("resize",ae)}catch{}r.parentNode&&r.parentNode.removeChild(r)};let X=(function(){try{return localStorage.getItem(he)||"0"}catch{return"0"}})();return M(X==="1"),{host:r,panel:p,setVisible:se}}function ge(){try{if(typeof getVariables!="function")return"latest";let c=window.SillyTavern&&window.SillyTavern.getContext?window.SillyTavern.getContext():null,r=c&&Array.isArray(c.chat)?c.chat.length:0;for(let t=r-1;t>=0;t--){let s=getVariables({type:"message",message_id:t});if(s&&s.stat_data)return t}}catch{}return"latest"}function De(){if(window.__mzJszScoped)return;let c=window.getVariables,r=window.updateVariablesWith;if(typeof c!="function"||typeof r!="function")return;let t=s=>!!s&&s.type==="message"&&(s.message_id==="latest"||s.message_id===void 0||s.message_id===null);try{window.getVariables=function(s){return t(s)?c(Object.assign({},s,{message_id:ge()})):c(s)},window.updateVariablesWith=function(s,p){return t(p)?r(s,Object.assign({},p,{message_id:ge()})):r(s,p)},window.__mzJszScoped=1}catch(s){console.warn("[金手指] 变量作用域接管失败，退回原版 latest：",s&&s.message)}}function He(c){let r=z.defaultView||window;ee=xe(r);function t(){if(D||te)return;let s=typeof tavern_events<"u"&&tavern_events||r.tavern_events;if(typeof eventOn!="function"||!s||!s.CHAT_CHANGED){be<20&&(be+=1,le=setTimeout(t,500));return}try{let p=eventOn(s.CHAT_CHANGED,()=>{if(D)return;let w=xe(r);if(w!==void 0){if(!ee&&w){ee=w,c.setVisible(!0);return}ee&&c.setVisible(w===ee)}});te=()=>{p&&typeof p.stop=="function"&&p.stop()}}catch{}}t()}function ie(){if(D)return;D=!0,clearTimeout(le),le=null;try{te&&(te(),te=null)}catch{}try{re&&(re(),re=null)}catch{}try{window.removeEventListener("pagehide",oe)}catch{}try{window.removeEventListener("unload",oe)}catch{}me.concat(["mz-jsz-form-css"]).forEach(r=>{let t=z.getElementById(r);t&&t.parentNode&&t.parentNode.removeChild(t)});try{window.__mzJinshouzhi&&window.__mzJinshouzhi.destroy===ie&&delete window.__mzJinshouzhi}catch{window.__mzJinshouzhi=void 0}}function oe(){ie()}async function qe(){console.log("[金手指] v0.7.3 · theme="+ne+(J?" · fields="+J:" · 树模式")),De(),Ne(ne);let c=Ae();He(c);try{window.addEventListener("pagehide",oe,{once:!0})}catch{}try{window.addEventListener("unload",oe,{once:!0})}catch{}let r=s=>{c.panel.innerHTML='<div style="padding:14px 8px;font-size:12px;line-height:1.9;color:#625349">'+s+"</div>"};if(C&&C.config&&typeof C.mountForm=="function"){c.panel.innerHTML="",C.mountForm({panel:c.panel,hostDoc:z,config:C.config});return}if(J){if(r("正在加载字段配置…"),!/^https?:/i.test(J)&&!q){r("当前以 Blob 地址启动且缺少相对基准路径，无法加载外链字段配置。");return}let s=/^https?:/i.test(J)?J:new URL("fields/"+J.replace(/[^\w-]/g,"")+".json",q).href;try{let p=await fetch(s);if(!p.ok)throw new Error("HTTP "+p.status);let w=await p.json();if(!q)throw new Error("缺少 relative base URL");let x=await import(new URL("form.js",q).href);if(D)return;c.panel.innerHTML="",x.mountForm({panel:c.panel,hostDoc:z,config:w});return}catch(p){console.error("[金手指] 表单模式失败",p),r('字段配置没加载起来。<br><span style="opacity:.7">'+String(p&&p.message||p)+"</span><br>检查 fields 参数，或改用不带 fields 的地址走变量树。");return}}if(!q){r("当前以 Blob 地址启动且未内联核心，无法加载相对路径变量树。");return}r("正在加载变量管理器…");try{await import(new URL(Me,q).href)}catch(s){console.error("[金手指] 原版核心加载失败",s),r('变量管理器加载失败。<br>多半是网络拿不到 jsdelivr，或原版改了路径。<br><span style="opacity:.7">'+String(s&&s.message||s)+"</span>");return}let t=await Ie();if(!D){if(!t){console.warn("[金手指] 没找到原版挂载节点，降级为「只套主题」。"),r("原版加载了，但没找到它的挂载点。<br>它挂在「扩展设置」面板里，可能是面板还没打开过。<br>打开一次「扩展」，再刷新页面。"),ve(z);return}t.dataset.mzMoved="1",c.panel.innerHTML="",c.panel.appendChild(t),ve(t),console.log("[金手指] 已搬进浮层")}}function ve(c){if(!c)return;c.classList&&c.classList.contains("th-variable-manager")&&c.setAttribute("data-mz-theme",ne),(c.querySelectorAll?c.querySelectorAll(".th-variable-manager"):[]).forEach(t=>t.setAttribute("data-mz-theme",ne))}var Me,h,he,z,ye,de,q,C,ne,J,D,Q,re,te,le,be,ee,me,K,ce,we=Ee(()=>{Me="core/variable-manager.js",h="mz-jsz-host",he="mz-jsz-open",z=(function(){try{return window.parent.document}catch{return document}})(),ye=import.meta.url,de=new URLSearchParams,q=null;try{de=new URL(ye).searchParams}catch{}try{q=new URL("./",ye)}catch{}C=typeof window<"u"&&window.__MZ_JSZ_INLINED__?window.__MZ_JSZ_INLINED__:null;if(C&&typeof window<"u")try{delete window.__MZ_JSZ_INLINED__}catch{}ne=(C&&C.theme||de.get("theme")||"manfan").replace(/[^\w-]/g,""),J=C&&C.fields?String(C.fields):(de.get("fields")||"").trim(),D=!1,Q=!1,re=null,te=null,le=null,be=0,me=[];K=44,ce="mz-jsz-pos";window.__mzJinshouzhi?console.info("[金手指] 已经跑过了，跳过。"):(window.__mzJinshouzhi={theme:ne,at:Date.now(),destroy:ie,销毁:ie},queueMicrotask(qe))});var pe=`/* 主题骨架 —— 新主题先 import 它，再改自己那一组变量。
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
`;var ue=`@import url('./_base.css');

/* 赛博武侠 · v8 杂志画报风主题（素纸浅色 / 暗墨深色，与 st-frontend 同步） */

#mz-jsz-host {
  --mz-jsz-surface: #f5f3ed;
  --mz-jsz-surface-sub: #ebe8df;
  --mz-jsz-ink: #14171a;
  --mz-jsz-ink-2: #384046;
  --mz-jsz-ink-3: #616b72;
  --mz-jsz-line: rgba(20, 23, 26, .22);
  --mz-jsz-accent: #cf1f2a;
  --mz-jsz-accent-ink: #ffffff;
  --mz-jsz-ok: #007d7d;
  --mz-jsz-ball: #070a0d;
  --mz-jsz-ball-ink: #c6ff29;
  --mz-jsz-ball-ring: #cf1f2a;
  --mz-jsz-font: "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif;
}

#mz-jsz-host[data-theme="dark"] {
  color-scheme: dark;
  --mz-jsz-surface: #0b1014;
  --mz-jsz-surface-sub: #10171d;
  --mz-jsz-ink: #eef1ef;
  --mz-jsz-ink-2: #b6c2c7;
  --mz-jsz-ink-3: #7f9098;
  --mz-jsz-line: rgba(238, 241, 239, .22);
  --mz-jsz-accent: #c6ff29;
  --mz-jsz-accent-ink: #0b1014;
  --mz-jsz-ok: #00e5d1;
  --mz-jsz-ball: #070a0d;
  --mz-jsz-ball-ink: #c6ff29;
  --mz-jsz-ball-ring: #e5252a;
}

/* 盒模型修正：彻底根治输入框 padding + border 冲出右边框 */
#mz-jsz-host,
#mz-jsz-host *,
#mz-jsz-host *::before,
#mz-jsz-host *::after {
  box-sizing: border-box;
}

#mz-jsz-host .mz-f input,
#mz-jsz-host .mz-f select,
#mz-jsz-host .mz-f textarea {
  max-width: 100%;
  min-width: 0;
}

/* 防止移动端 min-height:40px 把勾选框拉成长条矩形 */
#mz-jsz-host .mz-f input[type="checkbox"],
#mz-jsz-host .mz-f input.mz-cb {
  width: 18px;
  height: 18px;
  min-height: 18px;
  padding: 0;
  flex: 0 0 18px;
}

@media (max-width: 640px) {
  #mz-jsz-host .mz-f input[type="checkbox"],
  #mz-jsz-host .mz-f input.mz-cb {
    width: 20px;
    height: 20px;
    min-height: 20px;
    flex: 0 0 20px;
  }
}

#mz-jsz-host .mz-mini > input,
#mz-jsz-host .mz-mini > select,
#mz-jsz-host .mz-r input[type="text"],
#mz-jsz-host .mz-r input[type="number"],
#mz-jsz-host .mz-r select {
  width: 100%;
}

#mz-jsz-host .mz-ro {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 29px;
}

/* 顶部页签自动换行，取消横滑隐藏 */
#mz-jsz-host .mz-tabs {
  display: flex;
  flex-wrap: wrap;
  overflow-x: visible;
  gap: 5px;
  padding: 4px 0 8px;
}

#mz-jsz-host .mz-tab {
  flex: 0 1 auto;
  min-height: 34px;
  padding: 4px 10px;
  border: 1px solid var(--mz-jsz-line);
  border-radius: 0;
}

/* 双列网格：宽屏与常见手机屏保持 2 列紧凑，极窄屏（<=340px）回退单列 */
#mz-jsz-host .mz-c2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 10px;
}

#mz-jsz-host .mz-mini {
  min-width: 0;
}

@media (min-width: 641px) {
  body #mz-jsz-host .mz-jsz-panel {
    width: min(560px, calc(100vw - 24px));
  }
}

@media (max-width: 640px) {
  #mz-jsz-host .mz-ro {
    min-height: 40px;
  }
  #mz-jsz-host .mz-tab {
    min-height: 36px;
    padding: 5px 10px;
    font-size: 13px;
  }
  #mz-jsz-host .mz-c2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
}

@media (max-width: 340px) {
  #mz-jsz-host .mz-c2 {
    grid-template-columns: 1fr;
  }
}

.th-variable-manager[data-mz-theme="cyberwuxia"] {
  --SmartThemeBorderColor: var(--mz-jsz-line);
  --SmartThemeBodyColor: var(--mz-jsz-ink);
  --SmartThemeEmColor: var(--mz-jsz-accent);
  --SmartThemeQuoteColor: var(--mz-jsz-ink-3);
  --SmartThemeBlurTintColor: var(--mz-jsz-surface-sub);
  --ui-color-sec: var(--mz-jsz-surface-sub);
  background: transparent;
  color: var(--mz-jsz-ink);
  border-radius: 0 !important;
}

.th-variable-manager[data-mz-theme="cyberwuxia"] .th-toolbar-root {
  border: 1px solid var(--mz-jsz-line) !important;
  background: var(--mz-jsz-surface-sub) !important;
  border-radius: 0 !important;
}

.th-variable-manager[data-mz-theme="cyberwuxia"] .th-toolbar-btn {
  border: 1px solid var(--mz-jsz-line) !important;
  background: var(--mz-jsz-surface) !important;
  color: var(--mz-jsz-ink-2) !important;
  border-radius: 0 !important;
}

.th-variable-manager[data-mz-theme="cyberwuxia"] .th-toolbar-btn:hover:not(:disabled) {
  border-color: var(--mz-jsz-accent) !important;
  background: var(--mz-jsz-accent) !important;
  color: var(--mz-jsz-accent-ink) !important;
}

.th-variable-manager[data-mz-theme="cyberwuxia"] .search-field,
.th-variable-manager[data-mz-theme="cyberwuxia"] input,
.th-variable-manager[data-mz-theme="cyberwuxia"] textarea,
.th-variable-manager[data-mz-theme="cyberwuxia"] select {
  background: var(--mz-jsz-surface-sub) !important;
  border: 1px solid var(--mz-jsz-line) !important;
  color: var(--mz-jsz-ink) !important;
  border-radius: 0 !important;
}

.th-variable-manager[data-mz-theme="cyberwuxia"] ::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}

.th-variable-manager[data-mz-theme="cyberwuxia"] ::-webkit-scrollbar-thumb {
  background: #e5252a;
  border-radius: 0;
}

.th-variable-manager[data-mz-theme="cyberwuxia"] ::-webkit-scrollbar-track {
  background: transparent;
}
`;var fe={版本:2,卡:"赛博武侠金手指",派生:[{目标:"玩家.派生.最大生命",常数:40,项:[{路径:"玩家.属性.体质",系数:3,缺省:60}],min:40,max:99999},{目标:"玩家.派生.最大内力",常数:40,项:[{路径:"玩家.属性.内力",系数:3,缺省:60}],min:40,max:99999},{目标:"玩家.派生.最大精神",常数:40,项:[{路径:"玩家.属性.精神",系数:3,缺省:60}],min:40,max:99999},{目标:"玩家.派生.最大体力",常数:40,项:[{路径:"玩家.属性.力量",系数:3,缺省:60}],min:40,max:99999},{目标:"玩家.派生.战力值",常数:0,项:[{路径:"玩家.属性.力量",系数:.2,缺省:60},{路径:"玩家.属性.敏捷",系数:.2,缺省:60},{路径:"玩家.属性.内力",系数:.2,缺省:60},{路径:"玩家.属性.体质",系数:.2,缺省:60},{路径:"玩家.属性.精神",系数:.2,缺省:60}],min:0,max:9999}],页:[{名:"世界",分组:[{名:"世界状态",列:2,字段:[{路径:"世界.日期",标签:"日期",类型:"text",提示:"格式 YYYY-MM-DD"},{路径:"世界.时段",标签:"时段",类型:"select",选项:["清晨","上午","午后","黄昏","深夜"]},{路径:"世界.时间",标签:"时间",类型:"text",提示:"格式 HH:MM"},{路径:"世界.天气",标签:"天气",类型:"text"},{路径:"世界.所在城市",标签:"所在城市",类型:"select",选项:["霓渊市","铁锋城","荒原镇","锈钉城","青鸾市","碎星渡","铬尖塔市","霜剑关","玄霄都","虚核"]},{路径:"世界.当前区域",标签:"当前区域",类型:"text"},{路径:"世界.治安态",标签:"治安态",类型:"select",选项:["常规","戒严","黑市活跃","暴乱"]}]}]},{名:"玩家",分组:[{名:"玩家档案",列:2,字段:[{路径:"玩家.档案.姓名",标签:"姓名",类型:"text"},{路径:"玩家.档案.性别",标签:"性别",类型:"text"},{路径:"玩家.档案.出身",标签:"出身",类型:"text"},{路径:"玩家.档案.所属势力",标签:"所属势力",类型:"text"},{路径:"玩家.档案.称号",标签:"称号",类型:"text"},{路径:"玩家.信用点",标签:"信用点",类型:"number",min:0,max:99999999},{路径:"玩家.江湖声望",标签:"江湖声望",类型:"number",min:-99999,max:99999}]},{名:"五维属性",列:2,字段:[{路径:"玩家.属性.力量",标签:"力量",类型:"number",min:0,max:9999},{路径:"玩家.属性.敏捷",标签:"敏捷",类型:"number",min:0,max:9999},{路径:"玩家.属性.内力",标签:"内力",类型:"number",min:0,max:9999},{路径:"玩家.属性.体质",标签:"体质",类型:"number",min:0,max:9999},{路径:"玩家.属性.精神",标签:"精神",类型:"number",min:0,max:9999}]},{名:"气血与派生",列:2,字段:[{路径:"玩家.状态.生命",标签:"当前生命",类型:"number",min:0,max:99999},{路径:"玩家.派生.最大生命",标签:"最大生命",类型:"number",只读:!0,提示:"40 + 体质 × 3"},{路径:"玩家.状态.内力",标签:"当前内力",类型:"number",min:0,max:99999},{路径:"玩家.派生.最大内力",标签:"最大内力",类型:"number",只读:!0,提示:"40 + 内力 × 3"},{路径:"玩家.状态.精神",标签:"当前精神",类型:"number",min:0,max:99999},{路径:"玩家.派生.最大精神",标签:"最大精神",类型:"number",只读:!0,提示:"40 + 精神 × 3"},{路径:"玩家.状态.体力",标签:"当前体力",类型:"number",min:0,max:99999},{路径:"玩家.派生.最大体力",标签:"最大体力",类型:"number",只读:!0,提示:"40 + 力量 × 3"},{路径:"玩家.派生.战力值",标签:"战力值",类型:"number",只读:!0,提示:"随五维均值自动重算"},{路径:"玩家.状态.义体负荷",标签:"义体负荷",类型:"number",min:0,max:100}]}]},{名:"武囊",分组:[{名:"四槽植入义体",列:2,字段:[{路径:"玩家.义体.神经",标签:"神经槽",类型:"text",空为null:!0},{路径:"玩家.义体.躯干",标签:"躯干槽",类型:"text",空为null:!0},{路径:"玩家.义体.四肢",标签:"四肢槽",类型:"text",空为null:!0},{路径:"玩家.义体.感官",标签:"感官槽",类型:"text",空为null:!0}]},{名:"外置装备",列:2,字段:[{路径:"玩家.装备.武器",标签:"武器",类型:"text",空为null:!0},{路径:"玩家.装备.防具",标签:"防具",类型:"text",空为null:!0},{路径:"玩家.装备.饰品",标签:"饰品",类型:"text",空为null:!0}]},{名:"功法",字段:[{路径:"玩家.功法",标签:"功法",类型:"map",可增:!0,可删:!0,增提示:"输入键名（如 sk_3）",空提示:"暂未修习功法。",子字段:[{键:"名称",类型:"text"},{键:"流派",类型:"select",选项:["武道","科技","混合"]},{键:"阶位",类型:"text"},{键:"熟练度",类型:"number",min:0,max:100},{键:"简介",类型:"text"}]}]},{名:"背包",字段:[{路径:"玩家.背包",标签:"背包",类型:"map",可增:!0,可删:!0,增提示:"输入物品名后添加",空提示:"行囊为空。",清空:{键:"数量",小于等于:0},子字段:[{键:"类型",类型:"text"},{键:"数量",类型:"number",min:0,max:99999},{键:"描述",类型:"text"}]}]}]},{名:"战斗",分组:[{名:"战斗状态",字段:[{路径:"战斗.交战中",标签:"交战中",类型:"bool"},{路径:"战斗.敌方简报",标签:"敌方简报",类型:"text"},{路径:"战斗.环境修正",标签:"环境修正",类型:"text"}]}]},{名:"人物",分组:[{名:"人物档案",字段:[{路径:"人物",标签:"人物",类型:"map",可增:!0,可删:!0,增提示:"输入人物名后添加",空提示:"暂未结识人物。",子字段:[{键:"性别",类型:"text"},{键:"阵营",类型:"text"},{键:"战力值",类型:"number",min:0,max:9999},{键:"境界",类型:"text"},{键:"所在城市",类型:"text"},{键:"关系",类型:"text"},{键:"好感度",类型:"number",min:-100,max:100},{键:"性欲值",类型:"number",min:0,max:100},{键:"性器官状态",类型:"text"},{键:"置顶",类型:"bool"},{键:"近期记忆",类型:"text"}]}]}]},{名:"势力",分组:[{名:"势力关系",字段:[{路径:"势力关系",标签:"势力关系",类型:"map",可增:!0,可删:!0,增提示:"输入势力名后添加",空提示:"暂无势力记录。",子字段:[{键:"声望",类型:"number",min:-100,max:100},{键:"立场",类型:"select",选项:["盟友","友善","中立","戒备","敌对","通缉"]},{键:"职务",类型:"text"}]}]}]},{名:"据点",分组:[{名:"名下据点",字段:[{路径:"据点",标签:"据点",类型:"map",可增:!0,可删:!0,增提示:"输入据点键名后添加",空提示:"暂未持有据点。",子字段:[{键:"名称",类型:"text"},{键:"城市",类型:"text"},{键:"类型",类型:"select",选项:["公寓","工坊","道场","商号","豪宅"]},{键:"规模",类型:"select",选项:["简陋","普通","精良","豪华"]},{键:"状态",类型:"text"},{键:"简介",类型:"text"}]}]}]},{名:"任务",分组:[{名:"任务卷宗",字段:[{路径:"任务",标签:"任务",类型:"map",可增:!0,可删:!0,增提示:"输入任务键名后添加",空提示:"当前无任务。",子字段:[{键:"名称",类型:"text"},{键:"类型",类型:"select",选项:["主线","支线","委托","悬赏"]},{键:"状态",类型:"select",选项:["进行中","已完成","已失败","已放弃"]},{键:"来源",类型:"text"},{键:"报酬",类型:"text"},{键:"进度",类型:"text"}]}]}]},{名:"演进",分组:[{名:"主线暗流",字段:[{路径:"世界演进.暗流阶段",标签:"暗流阶段",类型:"select",选项:[{标签:"0 潜流初现",值:0},{标签:"1 霓渊异动",值:1},{标签:"2 势力博弈",值:2},{标签:"3 江湖新纪",值:3}]}]},{名:"五大动态事件",列:2,字段:[{路径:"世界演进.动态事件.荒原变异潮",标签:"荒原变异潮",类型:"select",选项:["潜伏","发酵","爆发","已干预","已落幕"]},{路径:"世界演进.动态事件.天工秘研",标签:"天工秘研",类型:"select",选项:["潜伏","发酵","爆发","已干预","已落幕"]},{路径:"世界演进.动态事件.影杀契约",标签:"影杀契约",类型:"select",选项:["潜伏","发酵","爆发","已干预","已落幕"]},{路径:"世界演进.动态事件.古武遗迹",标签:"古武遗迹",类型:"select",选项:["潜伏","发酵","爆发","已干预","已落幕"]},{路径:"世界演进.动态事件.锈钉城暴动",标签:"锈钉城暴动",类型:"select",选项:["潜伏","发酵","爆发","已干预","已落幕"]}]}]}]};function ze(c){let{panel:r,hostDoc:t,config:s}=c,p=n=>JSON.parse(JSON.stringify(n===void 0?null:n)),w="mz-jsz-form-css";if(!t.getElementById(w)){let n=t.createElement("style");n.id=w,n.textContent=`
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
    `,(t.head||t.documentElement).appendChild(n)}function x(n,a){return a.split(".").reduce((i,e)=>i?.[e],n)}function b(n,a,i){let e=a.split("."),l=n;for(let o=0;o<e.length-1;o++)(l[e[o]]==null||typeof l[e[o]]!="object")&&(l[e[o]]={}),l=l[e[o]];l[e[e.length-1]]=i}let G=()=>{try{if(typeof getLastMessageId=="function")return getLastMessageId()}catch{}return-1};function P(n){try{if(typeof Mvu<"u"&&Mvu.getMvuData){let a=Mvu.getMvuData({type:"message",message_id:n}),i=x(a,"stat_data");if(i)return{ok:!0,all:a,sd:i}}}catch{}try{if(typeof getVariables=="function"){let a=getVariables({type:"message",message_id:n}),i=a&&a.stat_data?a.stat_data:a;if(i)return{ok:!0,all:a,sd:i}}}catch{}return{ok:!1}}let R=s.页||[{名:"",分组:s.分组||[]}],j=G(),f=null,U=!1,M=0;r.innerHTML="";let k=t.createElement("div");k.className="mz-f",k.innerHTML='<div class="mz-f-bar"><span class="mz-f-t" data-f="title"></span><label>楼层</label><input type="number" data-f="floor" value="'+Number(j)+'"><button class="mz-f-btn" data-mini data-f="reload">重读</button><span class="mz-msg" data-f="msg"></span></div><div class="mz-tabs" role="tablist"></div><div data-f="pages"></div><div class="mz-f-foot"><button class="mz-f-btn" data-f="reset">还原</button><button class="mz-f-btn" data-main data-f="save" disabled>保存修改</button></div>',k.querySelector('[data-f="title"]').textContent=s.卡||"变量",r.appendChild(k);let $=k.querySelector(".mz-tabs"),T=k.querySelector('[data-f="pages"]'),I=k.querySelector('[data-f="msg"]'),L=k.querySelector('[data-f="save"]'),Y=Array.isArray(s.派生)?s.派生:[],W=new Map;function O(n){!f||!Y.length||Y.forEach(a=>{if(!a||!a.目标||!Array.isArray(a.项)||n&&!a.项.some(o=>o&&o.路径===n))return;let i=Number(a.常数)||0;a.项.forEach(o=>{if(!o||!o.路径)return;let u=x(f,o.路径),d=u!=null&&u!==""&&isFinite(Number(u))?Number(u):Number(o.缺省)||0;i+=d*(Number(o.系数)||0)});let e=Math.round(i);a.min!=null&&(e=Math.max(Number(a.min),e)),a.max!=null&&(e=Math.min(Number(a.max),e)),b(f,a.目标,e);let l=W.get(a.目标);l&&(l.textContent=String(e))})}function S(n,a){I.textContent=n||"",a?I.setAttribute("data-err","1"):I.removeAttribute("data-err"),n&&setTimeout(()=>{I.textContent===n&&(I.textContent="")},3e3)}function V(){U=!0,L.disabled=!1,L.textContent="保存修改 ●"}function B(){U=!1,L.disabled=!0,L.textContent="保存修改"}function H(n,a,i){let e;if(n.只读)return e=t.createElement("span"),e.className="mz-ro",e.textContent=a==null||a===""?"—":String(a),e.setAttribute("aria-label",n.标签||n.路径),n.路径&&W.set(n.路径,e),e;if(n.类型==="select"){let l=(n.选项||[]).map(d=>d&&typeof d=="object"?{标签:String(d.标签),值:d.值}:{标签:String(d),值:d});e=t.createElement("select"),l.forEach((d,N)=>{let A=t.createElement("option");A.value=String(N),A.textContent=d.标签,e.appendChild(A)});let o=(d,N)=>typeof d=="boolean"||typeof N=="boolean"?d===N:String(d)===String(N),u=l.findIndex(d=>o(d.值,a));return u<0&&(u=0),e.selectedIndex=u,e.addEventListener("change",()=>{i(l[e.selectedIndex].值),V()}),e}else n.类型==="bool"?(e=t.createElement("input"),e.type="checkbox",e.className="mz-cb",e.checked=a===!0||a===1||a==="true"||a==="1"):n.类型==="number"?(e=t.createElement("input"),e.type="number",n.min!=null&&(e.min=n.min),n.max!=null&&(e.max=n.max),e.value=a??""):(e=t.createElement("input"),e.type="text",e.value=a==null?"":String(a));return e.setAttribute("aria-label",n.标签||n.路径),e.addEventListener("change",()=>{let l;if(n.类型==="bool")l=e.checked;else if(n.类型==="number"){let o=Number(e.value);isFinite(o)||(o=n.min!=null?n.min:0),n.min!=null&&(o=Math.max(n.min,o)),n.max!=null&&(o=Math.min(n.max,o)),e.value=o,l=o}else l=e.value,n.空为null&&String(l).trim()===""&&(l=null);i(l),V()}),e}function ae(n){let a=t.createElement("div");a.className="mz-map";let i=x(f,n.路径),l=(Array.isArray(n.固定键)?n.固定键:[]).slice();if(i&&typeof i=="object"&&Object.keys(i).forEach(function(o){l.indexOf(o)<0&&l.push(o)}),!l.length){let o=t.createElement("div");o.className="mz-empty",o.textContent=n.空提示||"这里还是空的。",a.appendChild(o)}if(l.forEach(o=>{let u=t.createElement("div");u.className="mz-item";let d=t.createElement("div");d.className="mz-item-h";let N=t.createElement("b"),A=n.键名表||{};if(N.textContent=A[o]?o+" "+A[o]:o,d.appendChild(N),n.可删){let _=t.createElement("span");_.className="mz-sp";let v=t.createElement("button");v.className="mz-f-btn",v.setAttribute("data-mini",""),v.setAttribute("data-del",""),v.textContent="移出",v.addEventListener("click",()=>{let y=x(f,n.路径);y&&y[o]!==void 0&&(delete y[o],V(),X())}),_.appendChild(v),d.appendChild(_)}u.appendChild(d),(n.子字段||[]).forEach(_=>{let v=t.createElement("div");v.className="mz-sub";let y=t.createElement("span");y.textContent=_.键,v.appendChild(y);let F=t.createElement("div"),je=x(f,n.路径+"."+o+"."+_.键);F.appendChild(H({..._,路径:n.路径+"."+o+"."+_.键,标签:_.键},je,ke=>b(f,n.路径+"."+o+"."+_.键,ke))),v.appendChild(F),u.appendChild(v)}),a.appendChild(u)}),n.可增){let o=t.createElement("div");o.className="mz-add";let u=t.createElement("input");u.type="text",u.placeholder=n.增提示||"输入名字后添加";let d=t.createElement("button");d.className="mz-f-btn",d.setAttribute("data-mini",""),d.textContent="＋ 添加",d.addEventListener("click",()=>{let N=u.value.trim();if(!N)return;let A=n.路径;x(f,A)||b(f,A,{});let _=x(f,A);if(_[N]===void 0){let v={};(n.子字段||[]).forEach(y=>{if(y.类型==="bool")v[y.键]=!1;else if(y.类型==="number")v[y.键]=y.min||0;else if(y.类型==="select"){let F=(y.选项||[])[0];v[y.键]=F&&typeof F=="object"?F.值:F??""}else v[y.键]=""}),_[N]=v,V(),X()}}),o.appendChild(u),o.appendChild(d),a.appendChild(o)}return a}function se(n){let a=t.createElement("section");if(a.className="mz-g",n.名){let i=t.createElement("h3");i.textContent=n.名;let e=n.字段||[];if(e.length>1&&e.every(l=>l.类型==="bool")){let l=e.filter(u=>{let d=x(f,u.路径);return d===!0||d===1||d==="true"||d==="1"}).length,o=t.createElement("span");o.className="mz-count",o.textContent="已达成 "+l+" / "+e.length,i.appendChild(o)}a.appendChild(i)}if(n.列===2){let i=t.createElement("div");return i.className="mz-c2",(n.字段||[]).forEach(e=>{let l=t.createElement("div");if(l.className="mz-mini",e.类型==="bool"){let o=t.createElement("label");o.className="mz-ck",o.appendChild(H(e,x(f,e.路径),d=>{b(f,e.路径,d),O(e.路径)}));let u=t.createElement("span");u.textContent=e.标签||e.路径,o.appendChild(u),l.appendChild(o)}else{let o=t.createElement("label");o.textContent=e.标签||e.路径,l.appendChild(o),l.appendChild(H(e,x(f,e.路径),u=>{b(f,e.路径,u),O(e.路径)}))}i.appendChild(l)}),a.appendChild(i),a}return(n.字段||[]).forEach(i=>{if(i.类型==="map"){a.appendChild(ae(i));return}let e=t.createElement("div");e.className="mz-r";let l=t.createElement("span");l.textContent=i.标签||i.路径,e.appendChild(l);let o=t.createElement("div");if(o.appendChild(H(i,x(f,i.路径),u=>{b(f,i.路径,u),O(i.路径)})),e.appendChild(o),i.提示){let u=t.createElement("div");u.className="mz-hint",u.textContent=i.提示,e.appendChild(u)}a.appendChild(e)}),a}function X(){W.clear(),$.innerHTML="",T.innerHTML="",R.forEach((n,a)=>{if(R.length>1){let e=t.createElement("button");e.className="mz-tab",e.setAttribute("role","tab"),e.setAttribute("aria-selected",a===M?"true":"false"),e.textContent=n.名||"页"+(a+1),e.addEventListener("click",()=>{M=a,$.querySelectorAll(".mz-tab").forEach((l,o)=>l.setAttribute("aria-selected",o===a?"true":"false")),T.querySelectorAll(".mz-page").forEach((l,o)=>l.setAttribute("data-on",o===a?"1":"0"))}),$.appendChild(e)}let i=t.createElement("div");i.className="mz-page",i.setAttribute("data-on",a===M?"1":"0"),(n.分组||[]).forEach(e=>i.appendChild(se(e))),T.appendChild(i)})}function m(){let n=P(j);if(!n.ok){f=null,T.innerHTML='<div style="padding:10px 0;color:var(--mz-jsz-accent,#cf1f3c)">这个楼层没有变量。换一个楼层号，或先让 AI 跑一轮。</div>',$.innerHTML="",B(),S("没读到变量",!0);return}f=p(n.sd),X(),B(),S("已读取楼层 #"+j)}function g(){R.forEach(n=>(n.分组||[]).forEach(a=>(a.字段||[]).forEach(i=>{if(i.类型!=="map"||!i.清空)return;let e=x(f,i.路径);if(!e||typeof e!="object")return;let l=i.清空.键,o=Number(i.清空.小于等于);Object.keys(e).forEach(u=>{let d=Number(x(e,u+"."+l));isFinite(d)&&d<=o&&delete e[u]})})))}function E(){let n=[],a=new Set,i=e=>{e&&!a.has(e)&&(a.add(e),n.push(e))};return R.forEach(e=>(e.分组||[]).forEach(l=>(l.字段||[]).forEach(o=>{o&&o.路径&&i(o.路径)}))),Y.forEach(e=>{e&&e.目标&&i(e.目标)}),n}function Z(n,a){let i=n&&typeof n=="object"?p(n):{};return E().forEach(e=>{let l=x(a,e);l!==void 0&&b(i,e,p(l))}),i}L.addEventListener("click",async()=>{if(!U||!f)return;g(),O();let n=P(j);if(!n.ok){S("这个楼层已经没有变量了",!0);return}let a=Z(n.sd,f);f=p(a);let i=p(n.all);if(typeof Mvu<"u"&&Mvu.replaceMvuData){b(i,"stat_data",a);try{await Mvu.replaceMvuData(i,{type:"message",message_id:j}),B(),S("已保存到楼层 #"+j)}catch(e){console.error("[金手指] 保存失败",e),S("保存失败："+(e&&e.message||e),!0)}}else if(typeof setVariables=="function")try{i&&typeof i=="object"&&"stat_data"in i&&b(i,"stat_data",a),setVariables({type:"message",message_id:j},i&&typeof i=="object"&&"stat_data"in i?i:a,{refresh:"none"}),B(),S("已保存（getVariables 通道）")}catch{S("保存失败",!0)}else if(typeof updateVariablesWith=="function")try{await updateVariablesWith(e=>{let l=e&&e.stat_data?e.stat_data:{};return e.stat_data=Z(l,a),e},{type:"message",message_id:j}),B(),S("已保存（updateVariablesWith 通道）")}catch(e){console.error("[金手指] 保存失败",e),S("保存失败："+(e&&e.message||e),!0)}else S("没有可用的写入接口",!0)}),k.querySelector('[data-f="reset"]').addEventListener("click",m),k.querySelector('[data-f="reload"]').addEventListener("click",()=>{let n=Number(k.querySelector('[data-f="floor"]').value);isFinite(n)&&n>=0&&(j=n),m()}),m()}var Fe=pe+`
`+String(ue).replace(/@import[^;]+;/g,"");window.__MZ_JSZ_INLINED__={theme:"cyberwuxia",css:Fe,config:fe,mountForm:ze};Promise.resolve().then(()=>we());
