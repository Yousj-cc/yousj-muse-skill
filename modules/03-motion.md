# 模块三：动效

## 铁律
- 一个项目只选一个主动效引擎：GSAP / Motion / Anime.js 三选一，不混搭
- 组件抄来必须统一改成本项目设计系统（颜色、圆角、字体、间距）
- 先定动效基调再写码；交付前过去 AI 味

## 缓动速查（别用 linear/ease 默认）
```css
--ease-out:cubic-bezier(.22,.9,.32,1);      /* 入场 */
--ease-spring:cubic-bezier(.34,1.56,.64,1); /* 弹跳落点 */
--ease-inout:cubic-bezier(.65,0,.35,1);     /* 位移 */
```
时长：微交互 150–250ms，卡片入场 350–550ms，招牌交互 600–900ms。超过 1s 用户嫌慢。

## 常用配方
```js
// 错峰入场（Anime.js 思路，纯 CSS 也行）
document.querySelectorAll('.card').forEach((el,i)=>{
  el.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],
    {duration:520,delay:i*70,easing:'cubic-bezier(.22,.9,.32,1)',fill:'both'});
});
// 数字滚动
function countTo(el,to,dur=800){const from=parseFloat(el.textContent)||0,t0=performance.now();
  (function tick(t){const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);
    el.textContent=Math.round(from+(to-from)*e); if(p<1)requestAnimationFrame(tick);})(t0);}
// 磁吸按钮
btn.addEventListener('pointermove',e=>{const r=btn.getBoundingClientRect();
  btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.25}px)`;});
btn.addEventListener('pointerleave',()=>btn.style.transform='');
```

## 滚动叙事
- IntersectionObserver 触发入场，只触发一次，阈值 0.2
- 视差幅度 ≤30px，多了晕；背景慢、前景快
- 长页面给进度指示（顶部细条或侧边圆点）

## 降级
prefers-reduced-motion：关位移/缩放，只留淡入；JS 动画全部先查这个开关。
