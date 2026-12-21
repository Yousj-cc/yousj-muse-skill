// Yousj Claude Skill — Liquid Glass pointer highlight + tilt (original by Yousj)
// Usage: <script src="liquid-glass.js"></script> then YousjGlass.init()
(function (global) {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function bind(el, opts) {
    opts = opts || {};
    var tilt = opts.tilt || 0; // degrees, 0 = highlight only
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", x * 100 + "%");
      el.style.setProperty("--my", y * 100 + "%");
      if (tilt && !reduce) {
        el.style.transform =
          "perspective(900px) rotateX(" + (0.5 - y) * tilt + "deg) rotateY(" + (x - 0.5) * tilt + "deg)";
      }
    });
    el.addEventListener("pointerleave", function () {
      el.style.transform = "";
    });
    if (tilt && !reduce) el.style.transition = "transform .25s ease-out";
  }

  function init(selector) {
    document.querySelectorAll(selector || ".yousj-glass").forEach(function (el) {
      bind(el, { tilt: parseFloat(el.dataset.tilt || "0") });
    });
  }

  // Fly-to-container: clone `fromEl`, fly along a parabola into `toEl`, then bounce target.
  function flyTo(fromEl, toEl, done) {
    var a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();
    var ghost = fromEl.cloneNode(true);
    ghost.style.cssText =
      "position:fixed;left:" + a.left + "px;top:" + a.top + "px;width:" + a.width +
      "px;height:" + a.height + "px;margin:0;z-index:9999;pointer-events:none;border-radius:16px;overflow:hidden";
    document.body.appendChild(ghost);
    var dx = b.left + b.width / 2 - (a.left + a.width / 2);
    var dy = b.top + b.height / 2 - (a.top + a.height / 2);
    ghost.animate(
      [
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: "translate(" + dx * 0.55 + "px," + (dy - 140) + "px) scale(.55)", opacity: .9, offset: .55 },
        { transform: "translate(" + dx + "px," + dy + "px) scale(.08)", opacity: .4 },
      ],
      { duration: reduce ? 1 : 720, easing: "cubic-bezier(.22,.9,.32,1)" }
    ).onfinish = function () {
      ghost.remove();
      toEl.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.22)" }, { transform: "scale(1)" }],
        { duration: 320, easing: "cubic-bezier(.34,1.56,.64,1)" }
      );
      if (done) done();
    };
  }

  global.YousjGlass = { init: init, bind: bind, flyTo: flyTo };
})(window);
