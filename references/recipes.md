# 实现配方（全部自写）

## 1. 飞入容器
见 `src/liquid-glass.js` 的 `flyTo`：克隆元素 fixed 定位，Web Animations API 三段关键帧（起点→抛物线顶点→目标缩小），结束目标弹跳。角标在落点后 +1。

## 2. 撕票据
票据分上下两半，中间虚线。确认时上半 rotate(-2deg) translateY(-6px)、下半 rotate(1.5deg) translateY(10px)，transition 450ms spring；虚线处加锯齿 mask。

## 3. 拍立得吐照片
白边容器 translateY(110%) → 0，照片 filter: grayscale(.8) brightness(1.3) → none，1.2s 显影。

## 4. 小票打印
容器 max-height 逐行展开或 clip-path inset 从上往下揭开，下边锯齿用 radial-gradient mask；每行 delay 90ms 淡入。

## 5. 场景光影
开关切换 body[data-theme]，场景层 filter: brightness/saturate + 渐变色温 transition 600ms；灯泡光晕 radial-gradient 同步放大。

## 6. 地球飞入
大图 scale(2.6) blur(6px) → scale(1) blur(0)，900ms ease-out，伴随地点名逐字浮现。

## 7. 走进照片
照片卡片点击后 FLIP 动画放大到全屏（记录 rect，transform 到目标 rect），内容层淡入。

## 8. 盖章
章元素 scale(2.2) rotate(-18deg) opacity 0 → scale(1) rotate(-8deg) opacity 1，220ms 落下，容器轻震 2px。

## 9. 数字滚动
见模块三 countTo；逐位版每位独立列 translateY。

## 性能降级清单
- 同屏 backdrop-filter 折射 ≤6；长列表不用
- 动画只动 transform/opacity
- prefers-reduced-motion 全关位移
- 低端机检测：navigator.hardwareConcurrency ≤4 时关倾斜与飞入克隆大图
