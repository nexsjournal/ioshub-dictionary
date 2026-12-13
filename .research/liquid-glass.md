# Liquid Glass（iOS 26/27 液态玻璃）前端还原调研

> 调研时间：2026-12-13。所有 star / npm 下载量均为当日实测。
> 结论先行：**纯 CSS/SVG 折射方案只在 Chromium 生效**；Safari / Firefox 要真折射必须走 WebGL 或"复制一份背景再折射"。

---

## 0. 一句话原理

Apple 的 Liquid Glass 不是 `backdrop-filter: blur()`，而是四件事叠加：

| 层 | 作用 | 实现手段 |
| --- | --- | --- |
| 折射（refraction） | 边缘把背后内容"拉进来"放大，中心 1:1 不变形 | `feDisplacementMap` + 位移贴图（SVG）/ SDF 采样（WebGL） |
| 色散（dispersion） | 边缘 RGB 分离出彩虹边 | 3 次位移，R/G/B 各用不同 `scale`，再 `screen` / `arithmetic` 合并 |
| 高光（specular） | 沿边缘的亮线，朝光一侧最亮 | 烘焙 specular 贴图 / `inset box-shadow` / `conic-gradient` mask |
| 形变（spring） | 按压放大、拖拽拉伸、松手回弹 | spring 弹簧积分 + `scaleX/scaleY` |

位移贴图的核心公式（所有实现一致）：

```
P'(x, y) = P( x + scale × (R − 0.5),  y + scale × (G − 0.5) )
```

R/G 是贴图通道，**128 = 不位移**。所以贴图必须设 `color-interpolation-filters="sRGB"`（默认 linearRGB 会把 128 映射成 ~0.216，产生全表面幽灵位移）。

---

## 1. 开源实现清单（按 star 排序）

### 1.1 旗舰级（star > 1000）

| 仓库 | Star | npm（近月下载） | 技术栈 | 许可 | 浏览器 | 复用性 |
| --- | ---: | ---: | --- | --- | --- | --- |
| [rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react) | 6940 | `liquid-glass-react` 205k | React + SVG filter（预烘焙位移图 + 弹性鼠标形变） | MIT | Chromium 折射 / 其他模糊 | ⭐⭐ 依赖 Tailwind + 固定尺寸 `glassSize`，且 2025-06 后停更 |
| [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass) | 6423 | shadcn registry（无 npm） | React 19 + **WebGL2 共享 context** + GLSL lens | MIT | 全浏览器 | ⭐⭐⭐ 完整控件库，但 engine.ts 3585 行、依赖 `@ui-sdk`（beta） |
| [AndrewPrifer/liquid-dom](https://github.com/AndrewPrifer/liquid-dom) | 2622 | `@liquid-dom/*` | **WebGPU** + React 19 + Three/R3F 适配 | MIT | WebGPU 浏览器 | ⭐⭐ 重（自己带渲染器 + layout 引擎） |
| [0kzh/glisse](https://github.com/0kzh/glisse) | 2504 | `glisse` 143k | React + SVG filter（Chromium）/ Safari 走 canvas 重绘 + WebGL shader | MIT | 全浏览器 | ⭐⭐⭐ 控件齐全（TabBar/Switch/Slider…），但 lens.ts 1362 行 |
| [dashersw/liquid-glass-js](https://github.com/dashersw/liquid-glass-js) | 1976 | — | Vanilla JS | MIT | — | ⭐⭐ 2025-06 后停更 |
| [shuding/liquid-glass](https://github.com/shuding/liquid-glass) | 1250 | 无 | **单文件 vanilla JS（292 行）**，SVG `feImage` + `feDisplacementMap` | MIT | Chromium | ⭐⭐⭐⭐ 最适合抄原理 / 改造成 React |
| [naughtyduk/liquidGL](https://github.com/naughtyduk/liquidGL) | 1148 | `liquid-gl` 13.8k | **WebGPU → WebGL2 → WebGL1 → CSS** 自动降级 | MIT（仓库无 LICENSE 文件但 README 声明 MIT） | 全浏览器 | ⭐⭐ 靠 `html2canvas` 式快照，移动端有快照 bug |
| [iyinchao/liquid-glass-studio](https://github.com/iyinchao/liquid-glass-studio) | 892 | — | WebGL2/WebGPU 工作室（调参工具） | MIT | 全浏览器 | ⭐⭐ 调参器，不是库 |
| [archisvaze/liquid-glass](https://github.com/archisvaze/liquid-glass) | 857 | 无 | 纯 HTML/CSS/JS，**Snell 定律实时烘焙位移图 + specular 图，可导出代码** | MIT | Chromium only | ⭐⭐⭐⭐ **最佳"抄代码"来源**，带 Export 按钮 |
| [ybouane/liquidglass](https://github.com/ybouane/liquidglass) | 721 | `@ybouane/liquidglass` 18.9k | WebGL1 + `html-to-image` 快照 | MIT | 全浏览器 | ⭐⭐ 快照会"冻结"文字，限制多（玻璃必须是 root 直接子元素） |

### 1.2 中坚（star 100–500）

| 仓库 | Star | npm | 技术栈 | 许可 | 亮点 |
| --- | ---: | ---: | --- | --- | --- |
| [samasante/liquid-glass](https://github.com/samasante/liquid-glass) | 701 | `@samasante/liquid-glass` 87.7k | React headless，`filter: url()` 折**自身内容**（非 backdrop），Safari 有专门修复 | MIT | 唯一在 Safari/Firefox 也能折射 live DOM 的 SVG 方案 |
| [CruxGarden/plasma-ui](https://github.com/CruxGarden/plasma-ui) | 351 | — | React 组件库，WebGL | MIT | — |
| [deepika-builds/liquid-glass](https://github.com/deepika-builds/liquid-glass) | 294 | 无 | **单文件 233 行 vanilla JS**，canvas 渐变差值法生成位移图 | MIT | 极简、注释清晰，最易移植 |
| [VII-Cae/hyalite--liquid-glass](https://github.com/VII-Cae/hyalite--liquid-glass) | 288 | 无（`hyalite` 未发 npm） | 单文件，**SDF 透镜图 + 两段位移去锯齿** | MIT | 物理最讲究，README 写清了 Chromium 阶梯采样 bug |
| [leefanv/liqui-design](https://github.com/leefanv/liqui-design) | 180 | `@liqui-design/glass` 12.5k | React + Base UI + **全局 SVG filter registry + canvas 烘焙** | MIT | 38 个组件；Safari 靠 `LiquiBackdrop` 复制背景折射 |
| [Oliverrr2424/webgl-apple-liquid-glass](https://github.com/Oliverrr2424/webgl-apple-liquid-glass) | 157 | `apple-liquid-glass-webgl` 1.4k | **WebGL2**，自动重绘页面背后内容 | MIT | 唯一"全浏览器真折射 + 保留 DOM"的 WebGL 方案 |
| [kubai087/glasswork](https://github.com/kubai087/glasswork) | 141 | 无 | 调参 playground，**Copy CSS 导出** | MIT | 6 层材质拆解清楚，adaptive tint（对比度 ≥4.5:1） |
| [nikdelvin/liquid-glass](https://github.com/nikdelvin/liquid-glass) | 123 | 无 | Astro 组件，**纯 SVG 渐变拼位移图**（无需 canvas） | MIT | 位移图用 `linearGradient` + `mix-blend-mode: screen` 拼出，零计算 |
| [nordify/css-liquid-glass](https://github.com/nordify/css-liquid-glass) | 40 | 无 | **九宫格贴图（nine-slice）**，缩放时零重烘焙 | MIT | `HOW-IT-WORKS.md` 是全网最完整的踩坑文档 |
| [lucaperullo/simple-liquid-glass](https://github.com/lucaperullo/simple-liquid-glass) | 31 | `simple-liquid-glass` 16.4k | React 16.8–19，**移动端自动 WebGL / 桌面 SVG** | MIT | 自带横向 benchmark，对比了 10 个库 |
| [LeonardSEO/liquid-glass-react](https://github.com/LeonardSEO/liquid-glass-react) | 16 | `@vepando/liquid-glass-react` 1.6k | React，**Snell 定律 + squircle 轮廓**，无 WebGL | MIT | 代码最干净（maps.ts 247 行），带 shadcn registry + AI skill |
| [zakisheriff/Liquid-Glass](https://github.com/zakisheriff/Liquid-Glass) | 351 | `@zakisheriff/liquid-glass` | React 17+，Snell 射线追踪 + spring + 性能调节器 | MIT | 9 个成品控件（Switch/Slider/TabBar…），Safari 走 mirror 复制 |
| [dpawlikowski/liquid-glass](https://github.com/dpawlikowski/liquid-glass) | 4 | `@dpawlikowski/liquid-glass` 2.1k | **`feTurbulence` + `feDisplacementMap`**（水波纹式） | MIT | 唯一用 turbulence 的，但**不是真折射**（见 §2.4） |
| [ccl125/liquid-glass](https://github.com/ccl125/liquid-glass) | 0 | `liquid-glass` | **单个预烘焙 256×64 PNG 贴图** + `injectLiquidGlassFilter()` | MIT | 零依赖、零计算，最省事但形状固定 |

### 1.3 官方 / 权威参考

| 来源 | 说明 |
| --- | --- |
| [kube.io — Liquid Glass in the browser](https://kube.io/blog/liquid-glass-css-svg/) | 业界公认的第一篇原理文，`@vepando/liquid-glass-react` 与 `deepika-builds` 都明确引用 |
| [GoogleChromeLabs/css-web-ui-demos — liquid_glass_reference](https://github.com/GoogleChromeLabs/css-web-ui-demos/tree/main/html-in-canvas/public/assets/liquid_glass_reference) | **Google 官方提取的 kube.io 参考实现**（Apache-2.0），含真实位移图 / specular 图 PNG。⚠️ 原仓库用的是 `display:none` 的 `<svg>`，Chromium 会解析失败，需改成零尺寸绝对定位 |
| [Apple HIG — Materials / Liquid Glass](https://developer.apple.com/design/human-interface-guidelines/materials) | 官方设计规范（`regular` / `clear` 两种玻璃） |
| [Aave — Building glass for the web](https://aave.com/design/building-glass-for-the-web) | `deepika-builds` 引用，讲述渐变差值法 |
| [WebKit bug 245510](https://bugs.webkit.org/show_bug.cgi?id=245510) | Safari 不执行 `backdrop-filter: url()`（**截至 2026-09 已有实现进入 review**） |
| [Firefox bug 1787623](https://bugzilla.mozilla.org/show_bug.cgi?id=1787623) | Firefox 不实现 backdrop SVG filter graph |
| [W3C svgwg issue 1142](https://github.com/w3c/svgwg/issues/1142) | backdrop displacement 互操作性讨论 |

---

## 2. 实现原理 + 可直接复制的代码

### 2.1 方案 A：SVG 滤镜折射（Chromium 专用，最轻）

#### A-1. 最小可用版（照抄 archisvaze 的 Snell 折射，MIT）

```html
<!-- 零尺寸、绝对定位，绝不能 display:none -->
<svg width="0" height="0" style="position:absolute" color-interpolation-filters="sRGB">
  <defs id="svg-defs"></defs>
</svg>

<div class="glass">内容</div>
```

```js
// 1) 表面轮廓：凸 squircle（Apple 连续圆角的近似）
const SURFACE = {
  convex_squircle: (x) => Math.pow(1 - Math.pow(1 - x, 4), 0.25),
  convex_circle:   (x) => Math.sqrt(1 - (1 - x) * (1 - x)),
  concave:         (x) => 1 - Math.sqrt(1 - (1 - x) * (1 - x)),
};

// 2) 一维折射曲线：对每个"离边缘距离"用 Snell 定律算横向偏移
function refractionProfile(glassThickness, bezelWidth, heightFn, ior = 1.5, samples = 128) {
  const eta = 1 / ior;
  const refract = (nx, ny) => {
    const k = 1 - eta * eta * (1 - ny * ny);
    if (k < 0) return null;
    const sq = Math.sqrt(k);
    return [-(eta * ny + sq) * nx, eta - (eta * ny + sq) * ny];
  };
  const profile = new Float64Array(samples);
  for (let i = 0; i < samples; i++) {
    const x = i / samples;
    const y = heightFn(x);
    const dx = x < 1 ? 1e-4 : -1e-4;
    const deriv = (heightFn(x + dx) - y) / dx;      // 表面斜率
    const mag = Math.sqrt(deriv * deriv + 1);
    const ref = refract(-deriv / mag, -1 / mag);
    profile[i] = ref ? ref[0] * ((y * bezelWidth + glassThickness) / ref[1]) : 0;
  }
  return profile;
}

// 3) 扫成二维位移图：方向 = 内法线，长度 = 折射偏移
function displacementMap(w, h, radius, bezelWidth, profile, maxDisp) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) { d[i] = d[i+1] = 128; d[i+2] = 0; d[i+3] = 255; }

  const r = radius, rSq = r * r;
  const rBSq = Math.max(r - bezelWidth, 0) ** 2;
  const wB = w - r * 2, hB = h - r * 2, S = profile.length;
  for (let y1 = 0; y1 < h; y1++) {
    for (let x1 = 0; x1 < w; x1++) {
      const x = x1 < r ? x1 - r : x1 >= w - r ? x1 - r - wB : 0;
      const y = y1 < r ? y1 - r : y1 >= h - r ? y1 - r - hB : 0;
      const dSq = x * x + y * y;
      if (dSq > rSq || dSq < rBSq || dSq === 0) continue;   // 只画 bezel 环带
      const dist = Math.sqrt(dSq);
      const fromSide = r - dist;
      const cos = x / dist, sin = y / dist;
      const bi = Math.min(((fromSide / bezelWidth) * S) | 0, S - 1);
      const disp = profile[bi] || 0;
      const o = (y1 * w + x1) * 4;
      d[o]     = (128 + (-cos * disp / maxDisp) * 127 + 0.5) | 0;
      d[o + 1] = (128 + (-sin * disp / maxDisp) * 127 + 0.5) | 0;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

// 4) 组装 SVG filter（含 specular 高光层）
function buildFilter({ w, h, radius, thickness = 12, bezel = 20, ior = 1.5, blur = 0.3, sat = 1.6, specOpacity = 0.5 }) {
  const profile = refractionProfile(thickness, bezel, SURFACE.convex_squircle, ior);
  const maxDisp = Math.max(...Array.from(profile, Math.abs)) || 1;
  const dispUrl = displacementMap(w, h, radius, bezel, profile, maxDisp);

  document.getElementById('svg-defs').innerHTML = `
    <filter id="liquid-glass-filter" x="0%" y="0%" width="100%" height="100%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="blurred" />
      <feImage href="${dispUrl}" x="0" y="0" width="${w}" height="${h}" result="disp_map" />
      <feDisplacementMap in="blurred" in2="disp_map" scale="${maxDisp}"
        xChannelSelector="R" yChannelSelector="G" result="displaced" />
      <feColorMatrix in="displaced" type="saturate" values="${sat}" result="displaced_sat" />
    </filter>`;
  return maxDisp;
}
```

```css
.glass {
  border-radius: 60px;
  /* 关键：只有 Chromium 执行 url()；Safari/Firefox 会整条丢弃 → 必须给 fallback */
  -webkit-backdrop-filter: blur(16px) saturate(1.6);   /* Safari / Firefox */
          backdrop-filter: url(#liquid-glass-filter) blur(3px) saturate(1.6);  /* Chromium */

  /* 材质"外衣"：这些才是"读起来像玻璃"的部分 */
  background: rgba(255, 255, 255, 0.06);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.45),              /* 投影 */
    inset 0 1px 1px rgba(255, 255, 255, 0.5),      /* 顶部高光 */
    inset 0 -8px 20px rgba(255, 255, 255, 0.06),
    inset 0 0 0 1px rgba(255, 255, 255, 0.13);     /* 1px 玻璃边 */
}
```

> ⚠️ **不要在 CSS 里同时写 `backdrop-filter` 和 `-webkit-backdrop-filter`**：Lightning CSS 等 minifier 会合并成只剩前缀版本，而 Chromium 忽略前缀写法 → 玻璃直接消失。用 JS 内联设置，或用 CSS 变量 `--lg-backdrop-override` 兜底（`@vepando` 的做法）。

#### A-2. 零 JS / 零 canvas 版（nikdelvin 的 SVG 渐变拼图法，MIT）

位移图用两个 `linearGradient`（R 管 X、G 管 Y）`screen` 混合，再叠一个模糊的 `50% 灰` 圆角矩形把中心"归零"：

```js
export const getDisplacementMap = ({ height, width, radius, depth }) =>
  "data:image/svg+xml;utf8," + encodeURIComponent(`<svg height="${height}" width="${width}"
    viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <style>.mix { mix-blend-mode: screen; }</style>
    <defs>
      <linearGradient id="Y" x1="0" x2="0"
        y1="${Math.ceil((radius / height) * 15)}%" y2="${Math.floor(100 - (radius / height) * 15)}%">
        <stop offset="0%" stop-color="#0F0" /><stop offset="100%" stop-color="#000" />
      </linearGradient>
      <linearGradient id="X"
        x1="${Math.ceil((radius / width) * 15)}%" x2="${Math.floor(100 - (radius / width) * 15)}%" y1="0" y2="0">
        <stop offset="0%" stop-color="#F00" /><stop offset="100%" stop-color="#000" />
      </linearGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="#808080" />
    <g filter="blur(2px)">
      <rect width="${width}" height="${height}" fill="#000080" />
      <rect width="${width}" height="${height}" fill="url(#Y)" class="mix" />
      <rect width="${width}" height="${height}" fill="url(#X)" class="mix" />
      <rect x="${depth}" y="${depth}" width="${width - 2 * depth}" height="${height - 2 * depth}"
            fill="#808080" rx="${radius}" ry="${radius}" filter="blur(${depth}px)" />
    </g>
  </svg>`);
```

#### A-3. 色散（chromatic aberration）——三通道位移

把同一张贴图位移三次，scale 略有差异，各自抽一个通道，再合并：

```jsx
const CHANNELS = [
  { name: "r", spread: 1,  matrix: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { name: "g", spread: 0,  matrix: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { name: "b", spread: -1, matrix: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" },
];

<filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"
        primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
  <feImage href={maps.displacement} x="0" y="0" width={W} height={H}
           preserveAspectRatio="none" result="map" />
  {CHANNELS.map(({ name, spread, matrix }) => (
    <Fragment key={name}>
      <feDisplacementMap in="SourceGraphic" in2="map" scale={scale * (1 + spread * dispersion)}
                         xChannelSelector="R" yChannelSelector="G" result={`bent-${name}`} />
      <feColorMatrix in={`bent-${name}`} type="matrix" values={matrix} result={name} />
    </Fragment>
  ))}
  {/* 用 arithmetic 相加，比 screen 混合更准（screen 在半透明层上会发灰） */}
  <feComposite in="r" in2="g" operator="arithmetic" k2="1" k3="1" result="rg" />
  <feComposite in="rg" in2="b" operator="arithmetic" k2="1" k3="1" />
</filter>
```

> 💡 `feComposite arithmetic` 优于 `feBlend screen`：后者在**半透明**层上 alpha 会被饱和成灰（`@vepando` 的注释；`zakisheriff` 更进一步，只用 `operator="out"` 取"透过绿色光的部分"，避免 alpha 叠加）。

#### A-4. 边缘高光（specular）——两种做法

**做法一：烘焙 specular 贴图（物理正确）**

```js
function buildSpecularMap(shape, { angle = -135, rimWidth = 1.2, glowWidth = 12 }, dpr = 2) {
  const { width, height, radius } = shape;
  const W = Math.round(width * dpr), H = Math.round(height * dpr);
  const img = new ImageData(W, H), d = img.data;
  const lx = Math.cos(angle * Math.PI / 180), ly = Math.sin(angle * Math.PI / 180);
  const f = { dist: 0, nx: 0, ny: 0 };

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    roundedRectField((x + 0.5) / dpr, (y + 0.5) / dpr, width, height, radius, f);
    if (f.dist < 0 || f.dist > glowWidth * 3.5) continue;
    const facing = f.nx * lx + f.ny * ly;
    const lit = Math.pow(Math.abs(facing), 1.6);
    const directional = facing < 0 ? lit : lit * 0.7;   // 背光侧是透射光，弱一些
    const line  = Math.exp(-Math.pow(f.dist / rimWidth, 2));                       // ~1.2px 亮线
    const inner = Math.exp(-Math.pow((f.dist - rimWidth * 2.2) / rimWidth, 2)) * 0.35;
    const glow  = Math.exp(-f.dist / glowWidth) * (0.06 + 0.3 * directional);     // 内发光
    const aa = Math.min(1, f.dist * dpr + 0.5);                                   // 抗锯齿
    const o = (y * W + x) * 4;
    d[o] = d[o+1] = d[o+2] = 255;
    d[o+3] = Math.min(255, ((line + inner) * (0.3 + directional * 0.7) + glow) * aa * 255);
  }
  return img;   // 用 canvas.toDataURL() 转成 url 后作为 background-image
}

function roundedRectField(px, py, w, h, r, f) {
  const hw = w / 2, hh = h / 2, dx = px - hw, dy = py - hh;
  const sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1;
  const qx = Math.abs(dx) - (hw - r), qy = Math.abs(dy) - (hh - r);
  if (qx > 0 && qy > 0) { const len = Math.hypot(qx, qy); f.dist = r - len; f.nx = sx*qx/len; f.ny = sy*qy/len; }
  else if (qx > qy)    { f.dist = r - qx; f.nx = sx; f.ny = 0; }
  else                 { f.dist = r - qy; f.nx = 0;  f.ny = sy; }
}
```

```css
.specular-layer {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background-size: 100% 100%;
  opacity: 0.49;
  mix-blend-mode: plus-lighter;   /* 加色混合，亮部更亮 */
}
```

**做法二：纯 CSS（任何浏览器都生效，够用）**

```css
.glass::before {   /* 高光 */
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  box-shadow:
    inset 0 0 20px -5px rgba(255, 255, 255, 0.45),   /* 整体内发光 */
    inset 0 1px 1px rgba(255, 255, 255, 0.6),          /* 顶部亮线 */
    inset 0 -1px 1px rgba(255, 255, 255, 0.25);       /* 底部弱反光 */
}

/* 方向性高光：conic-gradient 沿法线方向分亮/暗区（nordify 的做法） */
.glass::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: conic-gradient(from 225deg at 50% 50%,
    rgba(255,255,255,0.75) 0deg, rgba(255,255,255,0) 70deg,
    rgba(255,255,255,0) 180deg, rgba(255,255,255,0.45) 250deg, rgba(255,255,255,0.75) 360deg);
  /* 只保留边缘一圈：用一个内缩的 mask 把中心挖掉 */
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px));
          mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px));
}
```

#### A-5. 弹性形变（spring）——纯 CSS 版

```css
.glass {
  /* 回弹：cubic-bezier 带过冲就是"弹簧" */
  transition: transform 0.45s cubic-bezier(0.2, 1.6, 0.35, 1), box-shadow 0.3s ease;
  transform: translateZ(0) scale(1);
}
.glass:active, .glass.is-pressed {
  transform: translateZ(0) scale(1.06);
  box-shadow: 0 14px 40px rgba(0,0,0,0.16), 0 2px 6px rgba(0,0,0,0.08);
}
/* 拖拽时的方向性拉伸（rdev/liquid-glass-react 的思路） */
/* scaleX = 1 + |nx|·k·0.3 − |ny|·k·0.15；scaleY 反之，nx/ny 是鼠标方向单位向量 */
```

#### A-6. 明暗适配

```css
:root {
  --lg-tint: rgba(249, 249, 249, 0.48);
  --lg-blur: 15px;  --lg-saturation: 1.725;  --lg-brightness: 1.04;  --lg-specular: 0.4875;
  --lg-inner-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.145);
}
.dark, [data-theme="dark"] {
  --lg-tint: rgba(165, 165, 165, 0.1);
  --lg-blur: 18px;  --lg-saturation: 1.55;  --lg-brightness: 0.788;  --lg-specular: 0.025;
  --lg-inner-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.1);
}

/* 无障碍 */
@media (prefers-reduced-transparency: reduce) { .lg { backdrop-filter: none; } .lg__specular { display: none; } }
@media (prefers-contrast: more)             { .lg { backdrop-filter: blur(16px); box-shadow: inset 0 0 0 1.5px currentColor; } }
@media (forced-colors: active)              { .lg { backdrop-filter: none; outline: 1px solid CanvasText; } }
@media (prefers-reduced-motion: reduce)     { .lg { transition: none; } }
```

### 2.2 方案 B：WebGL shader（全浏览器真折射）

以 `@ybouane/liquidglass`（MIT）的 fragment shader 为例，核心是 **圆角矩形 SDF + 高度场求法线 + Snell 折射 + Blinn-Phong 高光**：

```glsl
precision highp float;
uniform sampler2D u_bgTex;      // 背景快照（或实时 canvas/video）
uniform vec2  u_size;           // 面板尺寸 px
uniform float u_radius;         // 圆角 px
uniform vec2  u_res;            // 画布尺寸
uniform float u_refract, u_chroma, u_spec, u_fresnel, u_zRadius;
varying vec2 v_localPx;         // 相对面板中心的像素坐标
varying vec2 v_screenUV;

float rrSDF(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return min(max(q.x, q.y), 0.0) + length(max(q, vec2(0.0))) - r;
}
// 边缘高度场：半圆截面，中心平、边缘陡
float bevelHeight(float d, float zR) {
  if (d <= 0.0) return 0.0;
  if (d >= zR) return zR;
  return sqrt(d * (2.0 * zR - d));
}

void main() {
  vec2 half_ = u_size * 0.5;
  float r = min(u_radius, min(half_.x, half_.y));
  float sdf = rrSDF(v_localPx, half_, r);
  if (sdf > 0.0) discard;                    // 外部：画投影
  float inside = -sdf;                        // 到边缘的距离

  // 1) 用高度场差分求法线
  float e = 2.0, zR = u_zRadius;
  float hC = bevelHeight(inside, zR);
  float hR = bevelHeight(-rrSDF(v_localPx + vec2(e, 0.0), half_, r), zR);
  float hL = bevelHeight(-rrSDF(v_localPx - vec2(e, 0.0), half_, r), zR);
  float hU = bevelHeight(-rrSDF(v_localPx + vec2(0.0, e), half_, r), zR);
  float hD = bevelHeight(-rrSDF(v_localPx - vec2(0.0, e), half_, r), zR);
  vec2 hGrad = vec2(hR - hL, hU - hD) / (2.0 * e);
  vec3 N = normalize(vec3(-hGrad, 1.0));

  // 2) 双凸透镜折射：入射 + 出射 + 体内偏移
  vec2 pxToUV = vec2(1.0, -1.0) / u_res;
  float refrPow = 1.0 - 1.0 / 1.5;                       // ior = 1.5
  float thickNorm = (hC * 2.0) / max(zR * 2.0, 1.0);
  vec2 refrPx = (hGrad * refrPow * 2.0 + hGrad * refrPow * thickNorm * 0.5) * u_refract * 30.0;
  vec2 refr = refrPx * pxToUV;

  // 3) 色散：沿法线方向把 R/B 拉开
  float edge = smoothstep(min(half_.x, half_.y) * 0.35, 0.0, inside);
  vec2 caD = N.xy * u_chroma * 18.0 * (edge * 0.7 + 0.3) * 2.0 * pxToUV;
  vec2 base = v_screenUV + refr;
  vec3 col = vec3(texture2D(u_bgTex, base + caD).r,
                  texture2D(u_bgTex, base).g,
                  texture2D(u_bgTex, base - caD).b);

  // 4) 菲涅尔 + 多光源 Blinn-Phong 高光
  float fres = pow(1.0 - abs(N.z), 4.0) * u_fresnel;
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 L1 = normalize(vec3(0.4, 0.7, 1.0));
  float sp1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 90.0);
  vec3 L2 = normalize(vec3(-0.3, -0.5, 1.0));
  float sp2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 50.0) * 0.3;

  // 5) 1.5px 内描边（上亮下暗）+ 边缘光
  float innerStroke = smoothstep(-2.5, -1.5, sdf) * (1.0 - smoothstep(-1.0, 0.0, sdf));
  innerStroke *= (0.4 + 0.6 * (0.5 + 0.5 * (-v_localPx.y / half_.y)));

  vec3 fin = col + vec3((sp1 + sp2) * u_spec) + vec3(edge * 0.22 + innerStroke * 0.55);
  fin = mix(fin, vec3(1.0), fres * 0.2);
  gl_FragColor = vec4(fin, 1.0 - smoothstep(-1.5, 0.5, sdf));  // 抗锯齿
}
```

### 2.3 方案 C：跨浏览器"复制背景再折射"（Safari/Firefox 的 SVG 方案）

`samasante/liquid-glass` 的核心洞察：**`filter: url()` 作用于元素自身在所有浏览器都有效**，只有 `backdrop-filter: url()` 是 Chromium 独占。所以把"玻璃下面的内容"克隆一份放进玻璃里，对克隆体用 `filter: url(#...)`。

```tsx
// Safari / Firefox 路径：把要折射的内容复制一份（DOM 副本），用 filter 而非 backdrop-filter
<Glass refract={<img src="/photo.jpg" />} behind="#222" width={420} height={84} radius={20}>
  <Notification />   {/* children 始终清晰在最上层 */}
</Glass>
```

WebKit 专属修复（`samasante/BROWSERS.md`，全部内置）：
1. **不能超采样**：`filterResolution > 1` 会超过 WebKit 的 source-graphic 尺寸上限，静默丢掉色散和高光 → Safari 强制 1×。
2. **贴图只在形状变化时重生成**，移动时靠 subregion 拉伸。
3. **filter id 每次更新都要变**：WebKit 按 id 缓存 filter 输出。
4. **specular 从原始贴图采样**：WebKit 的 `feComposite` 顺序不同。

### 2.4 ❌ 不推荐：`feTurbulence` 水波纹方案

`@dpawlikowski/liquid-glass`（以及很多早期 demo）用 `feTurbulence` 生成噪声当位移图：

```html
<filter id="liquid-glass-filter" x="-20%" y="-20%" width="140%" height="140%"
        color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves="2" seed="7" result="noise">
    <animate attributeName="baseFrequency" dur="7s" values="0.008;0.0132;0.008" repeatCount="indefinite" />
  </feTurbulence>
  <feDisplacementMap in="SourceGraphic" in2="noise" scale="18"
                     xChannelSelector="R" yChannelSelector="G" />
</filter>
```

**问题**：噪声是各向同性的随机扭曲，边缘和中心一样乱 —— 看起来像"毛玻璃上的水渍"，不是"厚玻璃边缘的折射"。它不随形状变化（圆形/胶囊没有区别），也没有中心 1:1 的清晰区。只适合做装饰性"水波"，不适合还原 Liquid Glass。

---

## 3. CodePen / CodeSandbox 现成 demo

| 链接 | 要点 |
| --- | --- |
| [codepen.io/chakachuk/pen/QwbaYGO](https://codepen.io/chakachuk/pen/QwbaYGO) | **原始出处**。archisvaze 的 README 明确致谢："the original glass-distortion filter setup that kicked this off"。最早的 `feImage` + `feDisplacementMap` + `backdrop-filter` 组合 |
| [codepen.io/archisvaze](https://codepen.io/archisvaze) | archisvaze 的 pens；主 demo 已迁到 [liquidglass.archisvaze.com](https://liquidglass.archisvaze.com)（可交互调参 + **Export 代码**） |
| [kube.io/blog/liquid-glass-css-svg](https://kube.io/blog/liquid-glass-css-svg/) | 配套 Switch / Music Player 两个 demo，源码被 Google 官方收录 |
| [GoogleChromeLabs css-web-ui-demos](https://github.com/GoogleChromeLabs/css-web-ui-demos/tree/main/html-in-canvas/public/assets/liquid_glass_reference) | 上面那篇的官方提取版，含真实位移图 PNG（292×184 / 640×84）。⚠️ 需把 `style="display:none"` 的 `<svg>` 改成零尺寸绝对定位 |

> ⚠️ 访问 CodePen / CodeSandbox 需要浏览器（curl 会 403 Cloudflare 拦截）。用 `ego-browser` skill 打开上述链接。
> 各项目的**在线 playground** 比 CodePen 更实用（已实测 200 可访问）：

| Playground | 用途 |
| --- | --- |
| [liquidglass.archisvaze.com](https://liquidglass.archisvaze.com) | 调折射/厚度/ior/高光，**Export 纯 HTML+CSS** |
| [www.kubai.design/glasswork](https://www.kubai.design/glasswork/) | 6 层材质拆解调参，**Copy CSS**，含 adaptive tint |
| [glisse.kelvinzhang.com](https://glisse.kelvinzhang.com) | iOS 26 控件成品预览（TabBar/Switch/Slider） |
| [liqui.design/theme](https://liqui.design/theme) | 主题编辑器，导出 CSS + Provider |
| [liquid-glass.yinchao.dev](https://liquid-glass.yinchao.dev/) | WebGL2 全参数调参器 |
| [simpleliquidglass.xyz/#benchmarks](https://simpleliquidglass.xyz/#benchmarks) | **10 个库的横向性能 benchmark** |
| [vii-cae.github.io/hyalite--liquid-glass/demo/edge-lab.html](https://vii-cae.github.io/hyalite--liquid-glass/demo/edge-lab.html) | 边缘剖面示波器：位移 / 焦散亮度 / 有符号剖面 |

---

## 4. 性能与兼容性坑

### 4.1 兼容性（最重要）

| 引擎 | `backdrop-filter: url(#svg)` | `filter: url(#svg)`（作用于元素自身） | WebGL2 |
| --- | :---: | :---: | :---: |
| Chromium（Chrome / Edge / Arc / Brave / Electron） | ✅ | ✅ | ✅ |
| WebKit（Safari + **所有 iOS 浏览器**，含 CriOS/FxiOS） | ❌ 解析但丢弃 SVG 部分（[bug 245510](https://bugs.webkit.org/show_bug.cgi?id=245510)，2026-09 有实现进入 review） | ✅ | ✅（Safari 15+） |
| Gecko（Firefox 106+） | ❌ 元素变成未滤镜状态（[bug 1787623](https://bugzilla.mozilla.org/show_bug.cgi?id=1787623)） | ✅ | ✅ |

**`CSS.supports('backdrop-filter', 'url(#x)')` 在三个引擎都返回 `true`**，所以不能用它检测。必须嗅探 UA（`/Chrome\/\d+/.test(ua) && !/CriOS|FxiOS|EdgiOS/`）。

### 4.2 Backdrop Root —— "玻璃不折射"的头号原因

`backdrop-filter` 只能看到**最近的 Backdrop Root 祖先**之前的内容。以下任一属性出现在**玻璃自身或任何祖先**上，都会切断 backdrop：

`filter` / `opacity < 1` / `mask` / `clip-path` / `mix-blend-mode` / 另一个 `backdrop-filter` / `isolation: isolate` / `will-change`（上述任一）

`transform` 和 `overflow: hidden` **是安全的**。

推论：
- **玻璃不能嵌套**。要做"玻璃上的玻璃"（如 TabBar 上的选中水滴），必须用**兄弟元素绝对定位叠加**，不能做父子。
- 组件库把 `backdrop-filter` 放在根元素上，就是为了让子元素的 `mix-blend-mode` 不隔离父级。

### 4.3 SVG filter 的坑

| 坑 | 后果 | 修法 |
| --- | --- | --- |
| 缺 `color-interpolation-filters="sRGB"` | 贴图中性灰 128 被映射成 ~0.216，**整个表面出现幽灵位移** | 必须显式设置 |
| `<svg>` 用了 `display: none` | Chromium 不解析被移除子树里的 filter，**完全无效果** | 零尺寸 + `position: absolute` |
| `feImage href="#element"`（引用文档元素） | 被当作 tainted，静默失败 | 必须用 **data URL** |
| minifier 合并 `backdrop-filter` / `-webkit-backdrop-filter` | 只剩前缀版，Chromium 忽略 → **玻璃消失** | 用 JS 内联设置，或用 `--lg-backdrop-override` 变量 |
| 彩色位移图在 **Display-P3 屏**上 | Chrome 把贴图转成 P3，sRGB→P3 会把绿色泄漏到红色 → "向下拉"也变成"向右拉"，页面扭成漩涡 | **用灰度图**：x/y 拆成两个独立灰度场，最后才打包进 R/G。headless Chrome 和 `--force-color-profile=srgb` 测不出这个 bug |
| 滤镜子区域宽高为 0 | 该 primitive 被禁用，各引擎行为不一致 | 用 `0.01` 代替 `0` |
| Chromium 采样是**最近邻**（[Skia bug 40045448](https://issues.skia.org/40045448)） | 边缘高拉伸区出现 6.7px 的阶梯锯齿 | 拆成两段等拉伸位移（内层是外层的逆），中间夹一个只在边缘环带的 blur |
| WebKit 按 id 缓存 filter 输出 | 改了 SVG 属性但画面不变 | 每次几何变化 bump id |

### 4.4 性能（实测数据）

`simple-liquid-glass` 的横向 benchmark（48 个 200×120 面板在照片上滚动，M5 / 1440×900 @ DPR2）：

| 库 | Chrome | Firefox | Safari | 手机 5 个 | 手机 48 个 | gzip |
| --- | ---: | ---: | ---: | --- | --- | ---: |
| simple-liquid-glass 6.0 | 119 | 120 | 60 | 105fps · 5/5 | 58fps · 22/48 | 21.9kB |
| liquid-glass-react 1.1.1 | 34 | 41 | 60 | 16fps · 5/5 | **2fps** · 48/48 | 32.3kB |
| @samasante/liquid-glass | 9 | 120 | 60 | 110fps · 3/5 | 92fps · 23/48 | 15.5kB |
| glisse 0.5.0 | 13 | 120 | 60 | 9fps · 5/5 | 4fps · 16/48 | 15.4kB |

关键结论：
- **SVG backdrop 方案在移动端是灾难**：`liquid-glass-react` 48 个面板只有 2fps。
- **CPU 成本随 filter primitive 数量增长，不随像素数**。九宫格贴图从 35 个 primitive 降到 6 个，比降分辨率有效得多。
- **`feImage` 每帧都会被复制到 compositor**（即使没变化），成本按像素计。所以贴图要小（半分辨率甚至 1/4）。
- 贴图生成是 O(w×h) 主线程循环 + PNG 编码：780×420 面板约 45ms（位移 8ms + specular@DPR2 22ms + PNG 11ms）；64px 胶囊只要几毫秒。**必须按 (w,h,radius,bezel,…) 做 LRU 缓存**，相同尺寸的控件共用一张。
- WebKit 对 HTML 元素跑 SVG filter 是 **CPU**：`samasante` 测得 1200×800@2x 内容约 40ms/帧；`glisse` 测得 420×235@2x 透镜六趟约 20ms。**Safari 上不要让透镜在大内容上移动**。
- WebKit 上传 canvas 纹理走 CPU：实时背景要 `setBackdropScale(0.5)` 先降采样再上传。
- 每个 WebGL context 算一个，浏览器上限约 **16 个**。多元素用 `targets` 共享一个 canvas。
- 页面滚动时关掉折射（只留 blur + 烘焙高光）在视觉上几乎无差，能省大量 GPU —— `zakisheriff` 的 `quality.ts` 就是这么做的。

### 4.5 其它工程坑

- **入场动画用 `transform` 不要用 `opacity`**：Chromium 上 `opacity < 1` 的祖先是 backdrop root，淡入期间玻璃背后是空的。
- **不要对玻璃本身做 `transform: scale` 动画**：缩放会强制重栅格化，mask 没准备好时整块玻璃闪一帧亮。改用 `width`/`left` 动画（短边不变时九宫格只需重排 tiles，零重烘焙）。
- **玻璃背后必须有东西可折射**。纯色背景上玻璃看起来就是个灰盒子。测试时在后面放条纹或文字。
- 玻璃内文字必须包在元素里（裸文本节点不会被抬到玻璃层之上）。
- `prefers-reduced-transparency` / `prefers-contrast` / `forced-colors` 都要处理。

---

## 5. React / Vite 项目落地推荐

### 🥇 首选：`@vepando/liquid-glass-react`（LeonardSEO/liquid-glass-react）

```bash
npm i @vepando/liquid-glass-react
```

```tsx
import "@vepando/liquid-glass-react/style.css"   // 全局引一次
import { LiquidGlass } from "@vepando/liquid-glass-react"

<LiquidGlass radius={999} style={{ height: 64 }} interactive>
  <nav className="h-full flex items-center px-6">…</nav>
</LiquidGlass>
```

**优点**
- **物理正确**：Snell 定律 + convex squircle 轮廓，折射强度、ior、色散、specular 都是可调参数，不是"看起来像"。
- **代码量小且干净**：`maps.ts` 247 行、`useLiquidGlass.tsx` 155 行、零运行时依赖（React 18+ peer），gzip 后很小。
- **映射缓存**：按 `(w,h,radius,bezel,thickness,ior,profile,lightAngle,dpr)` LRU 缓存，同尺寸控件共享贴图。
- **无障碍完整**：`prefers-reduced-transparency` / `prefers-contrast` / `forced-colors` / `prefers-reduced-motion` 全处理。
- **有 shadcn registry**：`npx shadcn@latest add https://leonardseo.github.io/liquid-glass-react/r/glass-switch.json` 把 Button/Switch/Slider/TabBar 等源码装进项目，可自行改。
- **有 AI skill**：`skills/liquid-glass/` 是自包含的 SKILL.md + 源码 + theory.md，可以直接喂给 agent。
- **有零 JS 变体**：`scripts/generate-displacement-map.py` 离线生成 PNG + 打印 `scale`，固定尺寸元素可以完全不用 JS。

**缺点**
- **Safari / Firefox 只有磨砂 fallback**（blur + tint + specular，无折射）。
- star 只有 16，npm 月下载 1.6k，生态小。
- 需要自己管理"玻璃不嵌套"等布局约束。

### 🥈 备选 A：`glisse`（0kzh/glisse）

```bash
npm i glisse
```

```tsx
import { Button, Switch, TabBar } from "glisse"
<Switch aria-label="Wi-Fi" defaultChecked />
<Button variant="filled">Continue</Button>
```

**优点**：star 2504、npm 月下载 143k，**Safari 有 canvas + WebGL 重绘路径**（不只是 fallback）；控件按 iOS 26 对齐（TabBar / SegmentedControl / Switch / Slider / Menu / Sheet）；附带 agent skill（`npx skills add 0kzh/glisse`）。
**缺点**：`lens.ts` 1362 行 + `refraction.ts` 1365 行 + `optics.ts` 913 行，内部复杂度高；Safari 路径需要把背景内容画到 canvas（canvas 画不了 border / shadow / SVG / 跨域图）。

### 🥉 备选 B：`apple-liquid-glass-webgl`（Oliverrr2424）

```bash
npm i apple-liquid-glass-webgl
```

```jsx
function Glass({ options, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const glass = new LiquidGlass(ref.current, options);
    return () => glass.destroy();          // StrictMode 双挂载安全
  }, []);
  return <div ref={ref} {...props} />;
}
```

**优点**：**唯一在 Safari / Firefox / Chrome 都真折射**的方案（WebGL2 shader，不依赖 `backdrop-filter: url()`）；保留 DOM（文字仍可选中、可被读屏）；自动重绘页面背后内容（`backdrop: 'auto'`，含 `<img>`/`<video>`/`<canvas>`/文字），滚动时保持对齐。
**缺点**：`auto` 不还原 `::before/::::after`、阴影、CSS filter、SVG、表单控件；不支持旋转（只跟 scale/translate）；跨域图需 CORS；每元素一个 WebGL context（上限 ~16，多元素要 `targets` 分组）；需要 WebGL2（Safari 15+），否则 fallback 到 CSS。

### 备选 C：`@liqui-design/glass`（leefanv/liqui-design）

如果项目已经用 Base UI / shadcn：38 个组件齐全，全局 filter registry + canvas 烘焙，Safari 靠 `LiquiBackdrop` 复制背景实现折射。缺点是强绑 Tailwind v4 + Base UI，gzip 较大。

### 备选 D：`@zakisheriff/liquid-glass`

成品控件最全（Switch/Slider/Segmented/TabBar/Menu/Sheet/Dialog），带 spring 弹簧、触觉反馈、性能调节器（滚动时关折射、离屏跳过、弱设备降级）。Safari 走 mirror 复制路径。

### 不推荐

- ❌ `liquid-glass-react`（rdev）：star 最高但**移动端 48 个面板只有 2fps**，且 2025-06 后停更，依赖 Tailwind 和固定 `glassSize`。
- ❌ `@ybouane/liquidglass`：用 `html-to-image` 快照，文字被"冻结"；玻璃必须是 root 直接子元素；限制极多。
- ❌ `@dpawlikowski/liquid-glass`：`feTurbulence` 方案，不是真折射。
- ❌ `liquid-dom`：自带 WebGPU 渲染器 + layout 引擎，对普通 Web 项目过重。

### 若要自己实现（推荐路径）

1. 从 **archisvaze/liquid-glass** 的 `index.html` 抄 `calculateRefractionProfile` + `generateDisplacementMap` + `generateSpecularMap`（MIT，代码自包含、注释清楚）。
2. 用 **Google 官方提取的 kube.io 参考 PNG** 做视觉对照基准。
3. 读 **nordify/css-liquid-glass 的 `HOW-IT-WORKS.md`** —— 这是全网最完整的踩坑文档（九宫格、P3 灰度图、backdrop root、compositor 复制成本、动画禁忌）。
4. 读 **VII-Cae/hyalite 的 README** —— 物理细节（两段位移去锯齿、folding、环带 blur）讲得最透。
5. Safari 路径参考 **samasante/liquid-glass 的 `BROWSERS.md`**（4 条 WebKit 修复）。

---

## 6. 关键代码片段速查

### 6.1 引擎检测（必须用 UA，不能用 `@supports`）

```ts
export function supportsSvgBackdrop(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  // 只有 Blink 会渲染 backdrop-filter 里的 SVG filter。
  // WebKit（Safari + 所有 iOS 浏览器：CriOS/FxiOS）和 Gecko 都不会。
  return /Chrome\/\d+/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
}
```

### 6.2 完整的 React 组件（可直接放进 Vite 项目）

```tsx
import { Fragment, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";

/* ---------- 几何 ---------- */
function roundedRectField(px: number, py: number, w: number, h: number, r: number) {
  const hw = w / 2, hh = h / 2, dx = px - hw, dy = py - hh;
  const sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1;
  const qx = Math.abs(dx) - (hw - r), qy = Math.abs(dy) - (hh - r);
  if (qx > 0 && qy > 0) { const len = Math.hypot(qx, qy); return { dist: r - len, nx: sx * qx / len, ny: sy * qy / len }; }
  if (qx > qy) return { dist: r - qx, nx: sx, ny: 0 };
  return { dist: r - qy, nx: 0, ny: sy };
}

/* ---------- 折射曲线（Snell） ---------- */
const squircle = (t: number) => Math.pow(1 - Math.pow(1 - t, 4), 0.25);

function refractionProfile({ bezel, thickness, ior, samples = 256 }: {
  bezel: number; thickness: number; ior: number; samples?: number;
}) {
  const out = new Float32Array(samples);
  const eta = 1 / ior, h = 1e-3;
  for (let i = 0; i < samples; i++) {
    const t = (i + 0.5) / samples;
    const z = squircle(t) * thickness;
    const slope = ((squircle(t + h) - squircle(t - h)) / (2 * h)) * (thickness / bezel);
    const inv = 1 / Math.hypot(slope, 1);
    const nx = -slope * inv, nz = inv;
    const k = 1 - eta * eta * (1 - nz * nz);
    if (k < 0) continue;
    const f = eta * nz - Math.sqrt(k);
    out[i] = ((f * nx) / (eta - f * nz)) * z;
  }
  return out;
}

/* ---------- 贴图烘焙 + LRU 缓存 ---------- */
type Maps = { displacement: string; specular: string; scale: number };
const cache = new Map<string, Maps>();

function toUrl(img: ImageData) {
  const c = document.createElement("canvas");
  c.width = img.width; c.height = img.height;
  c.getContext("2d")!.putImageData(img, 0, 0);
  return c.toDataURL("image/png");
}

function getMaps(w: number, h: number, radius: number, bezel: number,
                 thickness: number, ior: number, lightAngle: number): Maps {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const key = [w, h, radius, bezel, thickness, ior, lightAngle, dpr].join("|");
  const hit = cache.get(key);
  if (hit) return hit;

  const r = Math.min(radius, w / 2, h / 2);
  const bz = Math.max(1, Math.min(bezel, w / 2, h / 2));
  const profile = refractionProfile({ bezel: bz, thickness, ior });
  let max = 0;
  for (const v of profile) max = Math.max(max, Math.abs(v));
  max = max || 1;

  // 位移图：R = x, G = y, 128 = 不动
  const disp = new ImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const f = roundedRectField(x + 0.5, y + 0.5, w, h, r);
    const o = (y * w + x) * 4;
    let vx = 0, vy = 0;
    if (f.dist >= 0 && f.dist < bz) {
      const s = profile[Math.min(255, Math.floor((f.dist / bz) * 256))] / max;
      vx = -f.nx * s; vy = -f.ny * s;
    }
    disp.data[o] = 128 + vx * 127; disp.data[o + 1] = 128 + vy * 127;
    disp.data[o + 2] = 128; disp.data[o + 3] = 255;
  }

  // 高光图：白色 + alpha，按法线·光向加权
  const W = Math.round(w * dpr), H = Math.round(h * dpr);
  const spec = new ImageData(W, H);
  const lx = Math.cos(lightAngle * Math.PI / 180), ly = Math.sin(lightAngle * Math.PI / 180);
  const rimW = 1.2, glowW = Math.min(20, Math.max(4, bz * 0.6));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const f = roundedRectField((x + 0.5) / dpr, (y + 0.5) / dpr, w, h, r);
    if (f.dist < 0 || f.dist > glowW * 3.5) continue;
    const facing = f.nx * lx + f.ny * ly;
    const lit = Math.pow(Math.abs(facing), 1.6);
    const directional = facing < 0 ? lit : lit * 0.7;
    const line = Math.exp(-Math.pow(f.dist / rimW, 2));
    const inner = Math.exp(-Math.pow((f.dist - rimW * 2.2) / rimW, 2)) * 0.35;
    const glow = Math.exp(-f.dist / glowW) * (0.06 + 0.3 * directional);
    const aa = Math.min(1, f.dist * dpr + 0.5);
    const o = (y * W + x) * 4;
    spec.data[o] = spec.data[o + 1] = spec.data[o + 2] = 255;
    spec.data[o + 3] = Math.min(255, ((line + inner) * (0.3 + directional * 0.7) + glow) * aa * 255);
  }

  const maps: Maps = { displacement: toUrl(disp), specular: toUrl(spec), scale: max * 2 };
  cache.set(key, maps);
  if (cache.size > 64) cache.delete(cache.keys().next().value!);
  return maps;
}

const supportsSvgBackdrop = () =>
  typeof navigator !== "undefined" &&
  /Chrome\/\d+/.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);

const CHANNELS = [
  { name: "r", spread: 1,  matrix: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { name: "g", spread: 0,  matrix: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { name: "b", spread: -1, matrix: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" },
];

/* ---------- 组件 ---------- */
export function LiquidGlass({ children, radius = 32, bezel, thickness, ior = 1.5,
                             dispersion = 0.06, blur = 15, saturation = 1.725,
                             specular = 0.49, lightAngle = -135, interactive = false,
                             style, className }: {
  children?: ReactNode; radius?: number | "auto"; bezel?: number; thickness?: number;
  ior?: number; dispersion?: number; blur?: number; saturation?: number;
  specular?: number; lightAngle?: number; interactive?: boolean;
  style?: React.CSSProperties; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const filterId = "lg-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [size, setSize] = useState<{ w: number; h: number; r: number } | null>(null);
  const [svgOk, setSvgOk] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => setSvgOk(supportsSvgBackdrop()), []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
      const css = getComputedStyle(el);
      const raw = css.borderTopLeftRadius || "0px";
      const n = parseFloat(raw) || 0;
      const r = radius === "auto" ? (raw.trim().endsWith("%") ? (n / 100) * Math.min(w, h) : n) : radius;
      setSize({ w, h, r });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [radius]);

  const maps = useMemo(() => {
    if (!size || !size.w || !size.h) return null;
    const minSide = Math.min(size.w, size.h);
    const bz = bezel ?? Math.max(6, Math.min(minSide * 0.25, 56, size.r, minSide / 2));
    return getMaps(size.w, size.h, size.r, bz, thickness ?? bz * 1.5, ior, lightAngle);
  }, [size?.w, size?.h, size?.r, bezel, thickness, ior, lightAngle]);

  const useSvg = svgOk && maps !== null;
  const tone = `saturate(${saturation}) brightness(1.04)`;
  const backdrop = useSvg
    ? `blur(${blur}px) url(#${filterId}) ${tone}`
    : `blur(max(${blur}px, 8px)) ${tone}`;   // Safari / Firefox：加厚磨砂补偿

  return (
    <div ref={ref}
      className={className}
      data-pressed={pressed || undefined}
      style={{
        position: "relative", isolation: "isolate",
        borderRadius: typeof radius === "number" ? radius : undefined,
        // 用变量兜底：不要在 CSS 里写 backdrop-filter，minifier 会把前缀版留下
        backdropFilter: `var(--lg-backdrop-override, ${backdrop})`,
        WebkitBackdropFilter: `var(--lg-backdrop-override, ${backdrop})`,
        background: "rgba(249, 249, 249, 0.48)",
        boxShadow: "0 6px 24px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.08), inset 0 0 0 0.5px rgba(0,0,0,0.145)",
        transition: "transform 0.45s cubic-bezier(0.2, 1.6, 0.35, 1), box-shadow 0.3s ease",
        transform: pressed ? "scale(1.06)" : "scale(1)",
        cursor: interactive ? "pointer" : undefined,
        touchAction: interactive ? "manipulation" : undefined,
        ...style,
      }}
      onPointerDown={() => interactive && setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
    >
      {maps && (
        <span aria-hidden style={{
          position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none",
          backgroundImage: `url(${maps.specular})`, backgroundSize: "100% 100%",
          opacity: specular, mixBlendMode: "plus-lighter",
        }} />
      )}
      <span style={{ position: "relative", zIndex: 1, display: "block", height: "100%" }}>
        {children}
      </span>
      {useSvg && (
        <svg width="0" height="0" aria-hidden style={{ position: "absolute", pointerEvents: "none" }}>
          <filter id={filterId} x="0" y="0" width={size!.w} height={size!.h}
                  filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse"
                  colorInterpolationFilters="sRGB">
            <feImage href={maps!.displacement} x="0" y="0" width={size!.w} height={size!.h}
                     preserveAspectRatio="none" result="map" />
            {dispersion > 0 ? (
              <>
                {CHANNELS.map(({ name, spread, matrix }) => (
                  <Fragment key={name}>
                    <feDisplacementMap in="SourceGraphic" in2="map"
                      scale={maps!.scale * (1 + spread * dispersion)}
                      xChannelSelector="R" yChannelSelector="G" result={`bent-${name}`} />
                    <feColorMatrix in={`bent-${name}`} type="matrix" values={matrix} result={name} />
                  </Fragment>
                ))}
                <feComposite in="r" in2="g" operator="arithmetic" k2="1" k3="1" result="rg" />
                <feComposite in="rg" in2="b" operator="arithmetic" k2="1" k3="1" />
              </>
            ) : (
              <feDisplacementMap in="SourceGraphic" in2="map" scale={maps!.scale}
                                 xChannelSelector="R" yChannelSelector="G" />
            )}
          </filter>
        </svg>
      )}
    </div>
  );
}
```

> 注意：`<Fragment>` 需要从 `react` 导入（`import { Fragment } from "react"`）。filter primitive 不能包在 `<g>` 里。

### 6.2.1 无障碍 CSS（配套上面组件）

```css
@media (prefers-reduced-transparency: reduce) {
  [style*="--lg-backdrop-override"], .lg { --lg-backdrop-override: none; }
}
@media (prefers-contrast: more) {
  .lg { --lg-backdrop-override: blur(16px); box-shadow: inset 0 0 0 1.5px currentColor; }
}
@media (forced-colors: active) { .lg { --lg-backdrop-override: none; outline: 1px solid CanvasText; } }
@media (prefers-reduced-motion: reduce) { .lg { transition: none; } }
```

---

## 7. 落地检查清单

- [ ] 玻璃背后有可折射的内容（图 / 文字 / 条纹），不是纯色
- [ ] 玻璃元素**及其所有祖先**没有 `filter` / `opacity<1` / `mask` / `clip-path` / `mix-blend-mode` / `backdrop-filter` / `isolation`
- [ ] 玻璃不做嵌套，需要叠加时用兄弟元素 + 绝对定位
- [ ] filter 加了 `color-interpolation-filters="sRGB"`
- [ ] `<svg>` 是零尺寸绝对定位，不是 `display: none`
- [ ] 位移图用 **data URL**（不是 `#element` 引用），且是**灰度**（P3 屏防漏色）
- [ ] `backdrop-filter` 由 JS 内联设置，不在 CSS 里成对写前缀版
- [ ] Safari / Firefox fallback 是加厚磨砂 + specular，折射只当"加分项"不承载语义
- [ ] 贴图按尺寸 LRU 缓存，同尺寸控件共用
- [ ] 入场动画用 `transform`，不用 `opacity`
- [ ] 不对玻璃本身做 `transform: scale` 动画（改 `width`/`left`）
- [ ] WebGL 方案：context 数 < 16，多元素用 `targets` 分组
- [ ] 页面滚动时关折射（弱设备尤其重要）
- [ ] 四个无障碍媒体查询都处理了
- [ ] 在**真机 P3 屏**上验证过（headless Chrome 测不出 P3 漏色 bug）
