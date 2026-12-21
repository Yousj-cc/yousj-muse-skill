// Yousj Claude Skill — Liquid Glass React component (original by Yousj)
// Requires liquid-glass.css and the SVG filters from examples/index.html (render <GlassFilters/> once).
import { useRef, useCallback } from "react";

export function GlassFilters() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="yousj-glass">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="n" />
        <feGaussianBlur in="n" stdDeviation="2" result="s" />
        <feDisplacementMap in="SourceGraphic" in2="s" scale="42" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="yousj-glass-nav">
        <feTurbulence type="fractalNoise" baseFrequency="0.01 0.014" numOctaves="2" seed="11" result="n" />
        <feGaussianBlur in="n" stdDeviation="2" result="s" />
        <feDisplacementMap in="SourceGraphic" in2="s" scale="28" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="yousj-glass-btn">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.016" numOctaves="2" seed="3" result="n" />
        <feGaussianBlur in="n" stdDeviation="1.5" result="s" />
        <feDisplacementMap in="SourceGraphic" in2="s" scale="24" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

export function LiquidGlass({ as: Tag = "div", tilt = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  const onMove = useCallback((e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", x * 100 + "%");
    el.style.setProperty("--my", y * 100 + "%");
    if (tilt) el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * tilt}deg) rotateY(${(x - 0.5) * tilt}deg)`;
  }, [tilt]);
  const onLeave = useCallback(() => { if (ref.current) ref.current.style.transform = ""; }, []);
  return (
    <Tag ref={ref} className={`yousj-glass ${className}`} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
    </Tag>
  );
}
export default LiquidGlass;
