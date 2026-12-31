# jinshouzhi · 金手指悬浮球

把「变量管理器」装进一个悬浮球里，并且可以换皮。

- **原作者**：络络（[@lolodesu_](https://github.com/lolodesu_)），仓库 [`lolo-desu/lolocard`](https://github.com/lolo-desu/lolocard)
- **悬浮球外壳与主题**：azoth8010（[@azoth8010](https://github.com/azoth8010)）
- **协议**：PolyForm Noncommercial 1.0.0（见 `LICENSE`，仅限非商业使用），原始归属见 `NOTICE.md`

原版挂在「扩展设置面板」里，得先打开扩展才看得见。这个仓库不改它的功能，只做三件事：**搬进浮层、套主题、加一个球**。

## 用法

角色卡的 Tavern Helper 脚本里只写一行：

```js
// 表单模式：卡里给一份字段配置，面板变成表单
import 'https://cdn.jsdelivr.net/gh/azoth8010/jinshouzhi@v0.7.3/dist/index.js?theme=example&fields=<你的配置>'

// 树模式：什么都不给，退回原版变量树
import 'https://cdn.jsdelivr.net/gh/azoth8010/jinshouzhi@v0.7.3/dist/index.js?theme=example'
```

两个参数都可省：

| 参数 | 作用 | 省略时 |
|---|---|---|
| `theme` | 主题名，对应 `dist/themes/<名>.css` | 省略时取 `manfan`（历史默认，仅为兼容旧卡）。文档示例一律用 `example`，新卡请显式指定 |
| `fields` | 字段配置名（`dist/fields/<名>.json`），或完整 URL | 走变量树 |

**建议锁 40 位 commit SHA 或正式 Tag**（避免 jsDelivr 缓存与上游变更影响老卡；若需跟随最新 `main`，仅在自测时使用 `@main`）：

```js
import 'https://cdn.jsdelivr.net/gh/azoth8010/jinshouzhi@<commit-sha>/dist/manfan.bundle.js'
```

## 主题

| 主题 | 说明 |
|---|---|
| `_base` | 变量骨架，所有主题先 `@import` 它 |
| `example` | 中性示例，无题材倾向；验证功能或改主题的起点 |
| `manfan` | 某张卡的实际主题，见 [cards/manfan](cards/manfan/README.md) |

主题按卡命名，一张卡一份，放在 `dist/themes/<卡名>.css`；卡的具体说明写在该卡的 `cards/<卡名>/README.md`。

写新主题：复制 `dist/themes/example.css`，改开头那组变量，文件放 `dist/themes/` 下，用 `?theme=你的名字`。

主题只覆盖 CSS 变量，不覆盖类名——原版所有组件读的都是 `--SmartTheme*` 这几个变量，改一处就够：

```css
.th-variable-manager[data-mz-theme="example"]{
  --SmartThemeBorderColor:#d5d5cf;
  --SmartThemeBodyColor:#2b2b2b;
  --SmartThemeEmColor:#4a4a4a;
  --SmartThemeQuoteColor:#6b6b66;
  --SmartThemeBlurTintColor:#efefec;
}
```

## 它是怎么工作的

```
import dist/index.js
  ├─ 先建球（核心挂了也能看见）
  ├─ 注入主题 CSS
  ├─ import 本仓库内的核心 dist/core/variable-manager.js
  ├─ 等它挂进 #extensions_settings2（父文档与 iframe 都查）
  ├─ 把那个节点搬进浮层
  └─ 套主题
```

**核心是内嵌的。** 原仓库路径已 404，且原作者已授权二改与再分发，所以副本随本仓库走。

**搬节点，不重写。** 原版是打包产物，逻辑十二万字符；搬 DOM 能把「面板」变成「浮层」，功能一行不改。

## 换源（加载失败时）

jsdelivr 有三个入口，中国大陆走 `testingcf` 最快，但它会出现「同一版本里 A 文件能取、B 文件 404」的脏缓存。稳妥的写法是逐个降级：

```js
const V = 'v0.7.2';
const P = `azoth8010/jinshouzhi@${V}/dist/index.js?theme=example&fields=<你的配置>`;
const HOSTS = [
  'https://testingcf.jsdelivr.net/gh/',
  'https://cdn.jsdelivr.net/gh/',
  'https://fastly.jsdelivr.net/gh/',
];
(async () => {
  for (const h of HOSTS) {
    try { await import(h + P); return; } catch (e) { console.warn('[金手指] 换源', h); }
  }
  console.error('[金手指] 三个源都没拿到');
})();
```

**注意**：`import()` 动态导入才能 try/catch，静态 `import` 做不到。

## 排错

球没出来时，先确认加载的是哪一版——控制台应出现：

```
[金手指] v0.7.2 · theme=example · fields=<你的配置>
```

如果还是 v0.1.x，说明 jsdelivr 缓存了旧文件，换带版本号的地址。

- **没有这行** → 脚本根本没跑。检查酒馆助手是否启用、卡的脚本里 import 地址是否被改过。
- **有这行，但球没出来** → 多半是 DOM 挂在了 iframe 里。v0.1.1 已改用 `window.parent.document`，如果仍然没有，说明父窗口访问被拦，控制台会有报错。
- **球出来了，点开是空的** → 看面板里的提示：要么核心加载失败（网络），要么没找到挂载点。
- **没找到挂载点** → 先手动打开一次「扩展设置」面板，让原版完成挂载，再刷新页面。

## 字段配置（表单模式）

给一份 JSON，面板就从「变量树」变成「表单」：每个字段有标签、合适的控件、提示，超出范围当场夹回。

```json
{
  "版本": 1,
  "卡": "示例卡 · 变量",
  "分组": [
    {
      "名": "基本信息",
      "字段": [
        { "路径": "角色.名字", "标签": "名字", "类型": "text" },
        { "路径": "角色.年龄", "标签": "年龄", "类型": "number", "min": 0, "max": 9999 },
        { "路径": "角色.阵营", "标签": "阵营", "类型": "select", "选项": ["甲", "乙"] },
        { "路径": "角色.存活", "标签": "存活", "类型": "bool" }
      ]
    }
  ]
}
```

- 控件五种：`text` / `number` / `select` / `bool` / `map`（记录型，可增删条目）
- `select` 的选项可以是字符串，也可以是 `{ "标签": "...", "值": ... }`；值允许 `true` / `"changed"` 这类非字符串
- 分页：用 `页` 而不是 `分组`，每页一个 tab
- 两列：分组加 `"列": 2`，紧凑排列
- 只动配置里点名的路径，其它字段一律不碰
- 保存前会重新读一次楼层，避免用旧快照覆盖
- 面板顶部可换楼层号，改历史楼的变量也行

现成的配置放在 `cards/<卡名>/`，见 [cards/manfan](cards/manfan/README.md)（附 `preview.html`，静态演示，不起酒馆）。

## 悬浮球

- **可拖动**：按住球拖到任意位置，松手停在原地（不吸附，只做视口夹取）
- **位置记忆**：存在 `localStorage`，刷新和换楼层都不跑
- **面板跟随**：优先开在球上方，上方不够就开在下方；左右不会越界
- **双端**：`pointer` 事件统一鼠标与触摸；球上 `touch-action:none`，拖动不会带着页面滚
- **无障碍**：球是 `<button>`，Enter / 空格开合，Esc 关闭，焦点有描边
- **窄屏**：宽度 <480px 时面板自动铺到 `calc(100vw - 12px)`

## 单文件打包、测试与 CI（按卡独立版本）

```bash
npm run build                    # 全量构建所有卡片并更新 dist/manifest.json
npm run build -- --card <slug>   # 仅构建指定卡片，保留他卡产物与 builtAt（如 --card manfan）
npm test                         # 跑全仓所有卡片离线冒烟测试
node --check dist/index.js && node --check dist/form.js
```

每张卡的版本号独立维护在 `cards/<slug>/version.json`，`dist/manifest.json` 的 `artifacts.<slug>` 独立记录 `version`、`bytes`、`sha256` 与 `builtAt`（顶层字段镜像 `manfan` 以兼容已发老卡）。
`.github/workflows/ci.yml` 会在每次推送或 PR 到 `main` 时自动执行构建、测试并遍历校验所有 `artifacts`。
无本地 `node_modules` 时，`scripts/build.mjs` 会自动回退读取环境变量或工作区共享 `.test-deps/dmk-test` 目录中的 `esbuild`。

## 多卡协作与防串台规范

- **配置按卡独立**：主题与字段表分别放在 `dist/themes/<slug>.css` 与 `dist/fields/<slug>.json`，版本真源放在 `cards/<slug>/version.json`；改动共享核心（`dist/index.js`、`dist/form.js`、`scripts/build.mjs`）必须跑**全量** `npm run build` 并回归全仓测试。
- **按卡发版 Tag**：平时改单卡用 `npm run build -- --card <slug>`，新发版 Tag 统一用 **`<slug>-vX.Y.Z`**（如 `manfan-v0.7.3`、`cyberwuxia-v0.1.0`）。
- **推前门禁**：先 `git pull --rebase` → 跑完**全仓** `npm test` → 核对未改卡片 `dist/<other>.bundle.js` 的 SHA-256 逐字节未变。
- **防幽灵球与样式串台**：每张卡的 `theme`/`fields`、DOM 容器、样式作用域与 `localStorage` 独立隔离；宿主挂载必须依赖 `CHAT_CHANGED`（按角色键隐藏）与 `pagehide`/`unload`（`destroy()` 卸载 DOM、样式与监听）。

## 已知限制

1. **依赖原版挂载点**（仅树模式）。如果上游改了 `#extensions_settings2` 这个位置，搬不动。此时会自动降级：不搬，仍留在扩展面板里，只套主题。
2. **原版的卸载逻辑会失效**（仅树模式）。它靠 `#extensions_settings2 > div[script_id]` 找自己，搬走后找不到。刷新页面即可恢复。
3. **同一页面只跑一份**。脚本自带单例锁，重复 import 会直接返回；同时支持 `CHAT_CHANGED` 切卡隔离与 `pagehide`/`unload` 触发 `destroy()` 清理 DOM 与样式。
4. **表单模式已支持移动端与派生联动**（双列六维实时重算只读 `最大HP`/`最大MP`，保存仅合入配置点名路径，支持 `env(safe-area-inset-*)` 与宽触控区）；树模式仍依原版布局而定。
