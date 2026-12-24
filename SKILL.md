---
name: yousj-muse-skill
description: Yousj Muse Skill — liquid glass UI, interface polish, and anti-AI-slop design. Use when building or refining web/App/mini-program interfaces: real refraction liquid glass (not flat translucent blur), finding delightful interactions hidden in ordinary actions, and removing generic AI-generated look. All content originally written by Yousj.
---

# Yousj Muse Skill

把界面做得不像 AI 套模板：真液态玻璃、藏在普通操作里的实物感交互、去 AI 味。
全部内容由 Yousj 重写，代码可直接复制使用。

## 何时用

- 做网页 / App / 小程序界面，或给现有界面精修
- 用户说「界面精修」「太 AI 味了」「加液态玻璃」「做得高级一点」
- 做完功能后要提升质感，不用反问用户想要什么效果，主动分析、给方案、直接改

## 六步工作流

1. **看真实界面**：先截图/读代码，看清现有布局、功能、品牌色，不凭空设计
2. **挖普通操作**：列出用户最常做的 5 个动作（选、确认、保存、删除、切换、记一笔…），每个动作想一个实物隐喻
3. **定招牌交互**：1 个招牌交互 + 2–4 个小细节，多了就廉价
4. **直接改代码**：用本 Skill 的液态玻璃组件与配方实现，不只给建议
5. **过硬规矩**：去 AI 味 7 条 + 液态玻璃真折射 + 内容全真实（见下）
6. **截图验证**：改完自己截图看，手机端和桌面端都看，验过再交付

## 液态玻璃（核心）

### 什么才算真液态玻璃

不是 `background: rgba(255,255,255,.2); backdrop-filter: blur(20px)` 就完了。
真液态玻璃有四层，缺一层就假：

1. **折射层**：边缘把背景弯折放大，像水滴/玻璃砖。Web 用 SVG `feDisplacementMap` 做位移贴图，配合 `backdrop-filter: url(#glass-distort) blur() saturate()`
2. **高光层**：顶部一条亮边 + 左上斜向反光，随指针/倾斜移动
3. **边缘层**：1px 内描边，上亮下暗，模拟玻璃厚度
4. **投影层**：柔和大投影 + 底部一层更深的接触阴影，浮起来

### 写法（复制即用）

完整可运行代码见 `src/liquid-glass.css`、`src/liquid-glass.js`、`examples/index.html`。
核心结构：

```html
<svg width="0" height="0" style="position:absolute">
  <filter id="yousj-glass">
    <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="noise"/>
    <feGaussianBlur in="noise" stdDeviation="2" result="soft"/>
    <feDisplacementMap in="SourceGraphic" in2="soft" scale="42" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
</svg>
<div class="yousj-glass">内容</div>
```

```css
.yousj-glass{
  position:relative; border-radius:28px; isolation:isolate;
  background:linear-gradient(135deg,rgba(255,255,255,.28),rgba(255,255,255,.08) 45%,rgba(255,255,255,.16));
  backdrop-filter:url(#yousj-glass) blur(2px) saturate(1.6) brightness(1.05);
  -webkit-backdrop-filter:blur(18px) saturate(1.6);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.65), inset 0 -1px 0 rgba(255,255,255,.18),
             inset 1px 0 0 rgba(255,255,255,.25), 0 24px 60px rgba(0,0,0,.28), 0 4px 14px rgba(0,0,0,.18);
}
.yousj-glass::before{ /* 斜向反光 */
  content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none;
  background:linear-gradient(115deg,rgba(255,255,255,.5),transparent 38%);
  mix-blend-mode:screen; opacity:.55;
}
```

### 参数怎么调

| 参数 | 小 | 大 | 推荐 |
|---|---|---|---|
| displacement scale | 轻微弯折 12–24 | 强水滴感 50–80 | 卡片 36–48，按钮 24–32，导航栏 28 |
| baseFrequency | 大块波纹 0.004 | 细碎 0.02 | 0.008–0.012 |
| blur | 锐利 0–2px（靠折射） | 磨砂 18px+ | 有折射时 1–3px |
| saturate | 灰 1.0 | 艳 1.8 | 1.4–1.7 |
| 圆角 | 硬 12px | 胶囊 999px | 卡片 24–32px，按钮胶囊 |
| 背景不透明度 | 透 .06 | 实 .35 | 深底 .14–.22，浅底 .28–.4 |

### 指针高光（JS）

指针移动时把高光中心跟过去，玻璃立刻「活」了。代码见 `src/liquid-glass.js`：
监听 `pointermove`，把 `--mx/--my` 写进元素，`::after` 用 radial-gradient 跟随。
倾斜 3D 只给招牌卡片，幅度 ≤6deg，用 `transform: perspective(900px) rotateX/Y`。

### 性能与降级（必须做）

- `backdrop-filter: url()` 只有 Chromium 支持；Safari/Firefox 自动降级到 blur+saturate，别让它变透明没了
- 同屏液态玻璃元素 ≤6 个，导航栏+主卡片优先；列表项不要个个折射
- 滚动容器里慎用大面积 backdrop-filter，会掉帧；改用静态渐变+高光
- `prefers-reduced-motion` 时关倾斜和高光跟随
- 文字压在玻璃上必须验对比度，深底配奶油字、浅底配深字，不够就加一层暗/亮底
- Android 原生做不出真折射时用 WebView 套网页版，不要拿纯色糊弄

### 配色（Yousj 夜城）

暖墨黑底 `#131209`、卡片 `#1c1a12`、琥珀 `#f0b429`、奶油字 `#f5efe0`、线 `#332e1d`。
黄色是招牌色。字体 Manrope + JetBrains Mono，中文用系统黑体加字重对比。

## 藏在普通操作里的交互

让人眼前一亮的设计不在大动画，在最普通的操作里。映射表：

| 普通操作 | 实物隐喻 | 做法 |
|---|---|---|
| 加入购物车/收藏 | 物品飞入容器 | 克隆元素沿抛物线飞向图标，图标弹一下+角标+1 |
| 确认/登机/核销 | 撕票据 | 票据沿虚线撕开，上下错位+纸屑 |
| 保存照片 | 拍立得吐照片 | 白边照片从底部滑出，显影渐显 |
| 记账/下单 | 打印小票 | 小票从顶部逐行打印，锯齿边 |
| 开关灯/模式 | 场景光影 | 整个场景亮度/色温随开关变化 |
| 选目的地 | 地球飞入 | 从太空俯冲进城市/酒店 |
| 看摄影作品 | 走进照片 | 照片放大成全屏场景，人物走进去 |
| 完成任务 | 盖章 | 红章旋转落下+轻微震屏 |
| 数字变化 | 滚动计数 | 数字逐位滚动到新值 |

完整配方与代码见 `references/recipes.md`，品类案例见 `references/idea-bank.md`。

## 去 AI 味 7 条（硬规矩）

1. 不用 Inter/Roboto 等默认字体，选有性格的字体并给 fallback
2. 不用紫蓝/蓝粉渐变，用纯色或单一色调
3. 不用标题上方全大写小标签（eyebrow）硬撑高级感
4. 正文不小于 16px、行高至少 1.5、行宽 60–75 字符
5. 不用千篇一律阴影卡片堆满页面，用边框/背景色/间距做层次
6. 不用假浏览器框假截图，用真实产品截图或真实视觉素材
7. 按钮文案写清动作，不用 Learn more / Get started 空话

## 内容真实性

- 海报、封面、头像来自实际数据，不写死示例冒充真实
- 记录只记真实发生过的，不编访问量、不编用户数
- 数量不凑数：说 600 种就 600 种真不同，变体换名不算

## 反模式

- 纯色半透明冒充液态玻璃（没折射没高光）
- 全屏都是玻璃、文字看不清
- 每个按钮都弹跳、每个卡片都倾斜（招牌只能一个）
- 紫蓝渐变+Inter+三卡片居中 hero 的 AI 模板脸
- 只给设计建议不改代码

## 综合模块（全部重写增强）

本 Skill 是综合包，不只液态玻璃。按任务读对应模块，每模块带实际代码：

| 模块 | 文件 | 管什么 |
|---|---|---|
| 界面精修 | modules/01-interface.md | 实物隐喻、品类案例、六步工作流 |
| 液态玻璃 | modules/02-liquid-glass.md | 真折射写法、参数、性能降级 |
| 动效 | modules/03-motion.md | 单引擎、缓动、错峰/滚动/磁吸配方 |
| 代码简写 | modules/04-code-shorthand.md | JS/CSS/Python/终端简写与红线 |
| 写作 | modules/05-writing.md | 拟稿语气、去AI味、字数实数 |
| 调试解题 | modules/06-debugging.md | 解题路线、二分、常见坑、交付清单 |
| 设计硬规矩 | modules/07-design-rules.md | 去AI味7条、全站统一、形态交付 |

实际代码：`src/liquid-glass.css`、`src/liquid-glass.js`（高光/倾斜/飞入容器）、
`src/LiquidGlass.jsx`（React 版）、`examples/index.html`（可直接打开的演示页）、
`references/recipes.md`（9 个交互配方）、`references/idea-bank.md`（9 品类案例）。


## 新增模块（抖音8技能选装 2/3/4/6/8）
- modules/08-social-media-research.md 社媒调研（2号）
- modules/09-concat-video-editing.md 全自动剪辑 Concat（3号）
- modules/10-scrapling.md 抓数据 Scrapling（4号）
- modules/11-museai-skills-archive.md Muse 内置技能存档（6号）
- modules/12-last30days.md 近30天全网调研（8号）
每个模块含 Rust/Python/C++ 三语言重写代码示例。

## 新增模块（20 条提示词整合，2026-12-24）
- modules/13-work-os.md 工作操作系统场景模式，触发词见模块内路由总表
- references/skill-catalog.md 中文技能目录与 20 条映射表
