# 模块二：液态玻璃

真液态玻璃四层：折射（SVG feDisplacementMap）+ 高光（斜向反光+指针跟随）+ 边缘（内描边上亮下暗）+ 投影（大柔影+接触影）。
只写 rgba+blur 是假的。完整代码：`src/liquid-glass.css`、`src/liquid-glass.js`、`src/LiquidGlass.jsx`，演示 `examples/index.html`。

## 参数表
| 参数 | 推荐 |
|---|---|
| displacement scale | 卡片 36–48，按钮 24–32，导航 28 |
| baseFrequency | 0.008–0.012 |
| blur（有折射时） | 1–3px |
| saturate | 1.4–1.7 |
| 圆角 | 卡片 24–32px，按钮/导航胶囊 |
| 背景不透明度 | 深底 .14–.22，浅底 .28–.4 |

## SVG 滤镜（每种强度一个）
```html
<svg width="0" height="0" style="position:absolute">
  <filter id="yousj-glass"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="n"/><feGaussianBlur in="n" stdDeviation="2" result="s"/><feDisplacementMap in="SourceGraphic" in2="s" scale="42" xChannelSelector="R" yChannelSelector="G"/></filter>
  <filter id="yousj-glass-nav"><feTurbulence type="fractalNoise" baseFrequency="0.01 0.014" numOctaves="2" seed="11" result="n"/><feGaussianBlur in="n" stdDeviation="2" result="s"/><feDisplacementMap in="SourceGraphic" in2="s" scale="28" xChannelSelector="R" yChannelSelector="G"/></filter>
  <filter id="yousj-glass-btn"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.016" numOctaves="2" seed="3" result="n"/><feGaussianBlur in="n" stdDeviation="1.5" result="s"/><feDisplacementMap in="SourceGraphic" in2="s" scale="24" xChannelSelector="R" yChannelSelector="G"/></filter>
</svg>
```

## 性能与降级
- backdrop-filter:url() 仅 Chromium；Safari/Firefox 降级 blur+saturate
- 同屏折射元素 ≤6；滚动大容器慎用
- prefers-reduced-motion 关倾斜/跟随
- 文字对比度必须验；Android 原生无真折射用 WebView 套网页版
- 配色夜城：底 #131209、卡 #1c1a12、琥珀 #f0b429、奶油字 #f5efe0、线 #332e1d
