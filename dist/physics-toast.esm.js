// #style-inject:#style-inject
function styleInject(css, { insertAt } = {}) {
  if (!css || typeof document === "undefined") return;
  const head = document.head || document.getElementsByTagName("head")[0];
  const style = document.createElement("style");
  style.type = "text/css";
  if (insertAt === "top") {
    if (head.firstChild) {
      head.insertBefore(style, head.firstChild);
    } else {
      head.appendChild(style);
    }
  } else {
    head.appendChild(style);
  }
  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    style.appendChild(document.createTextNode(css));
  }
}

// src/physics-toast.css
styleInject(':root {\n  --sileo-spring-easing: linear(0, 0.002 0.6%, 0.007 1.2%, 0.015 1.8%, 0.026 2.4%, 0.041 3.1%, 0.06 3.8%, 0.108 5.3%, 0.157 6.6%, 0.214 8%, 0.467 13.7%, 0.577 16.3%, 0.631 17.7%, 0.682 19.1%, 0.73 20.5%, 0.771 21.8%, 0.808 23.1%, 0.844 24.5%, 0.874 25.8%, 0.903 27.2%, 0.928 28.6%, 0.952 30.1%, 0.972 31.6%, 0.988 33.1%, 1.01 35.7%, 1.025 38.5%, 1.034 41.6%, 1.038 45%, 1.035 50.1%, 1.012 64.2%, 1.003 73%, 0.999 83.7%, 1);\n  --sileo-duration: 550ms;\n  --sileo-height: 40px;\n  --sileo-width: 350px;\n  --sileo-z-index: 2147483647;\n  --sileo-state-success: oklch(0.723 0.219 142.136);\n  --sileo-state-loading: oklch(0.556 0 0);\n  --sileo-state-error: oklch(0.637 0.237 25.331);\n  --sileo-state-warning: oklch(0.795 0.184 86.047);\n  --sileo-state-info: oklch(0.685 0.169 237.323);\n  --sileo-state-action: oklch(0.623 0.214 259.815);\n  --sileo-toast-bg: #ffffff;\n  --sileo-toast-text: #1c1c1e;\n  --sileo-toast-description: #6e6e73;\n  --sileo-toast-shadow-filter: drop-shadow(0 8px 14px rgba(15, 23, 42, 0.07)) drop-shadow(0 2px 5px rgba(15, 23, 42, 0.045));\n}\n:root[data-theme=dark] {\n  --sileo-state-success: oklch(0.723 0.219 142.136);\n  --sileo-state-loading: oklch(0.556 0 0);\n  --sileo-state-error: oklch(0.637 0.237 25.331);\n  --sileo-state-warning: oklch(0.795 0.184 86.047);\n  --sileo-state-info: oklch(0.685 0.169 237.323);\n  --sileo-state-action: oklch(0.623 0.214 259.815);\n  --sileo-toast-bg: #1c1c1e;\n  --sileo-toast-text: #f5f5f7;\n  --sileo-toast-description: #a1a1aa;\n  --sileo-toast-shadow-filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.18)) drop-shadow(0 2px 5px rgba(0, 0, 0, 0.12));\n}\n[data-sileo-toast] {\n  position: relative;\n  box-sizing: border-box;\n  cursor: pointer;\n  pointer-events: auto;\n  touch-action: none;\n  border: 0;\n  background: transparent;\n  padding: 0;\n  font: inherit;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    sans-serif;\n  color: inherit;\n  text-align: left;\n  outline: none;\n  width: var(--sileo-width);\n  height: var(--_h, var(--sileo-height));\n  opacity: 0;\n  transform: translateZ(0) scale(0.95);\n  transform-origin: center;\n  contain: layout style;\n  overflow: visible;\n}\n[data-sileo-toast][data-state=loading] {\n  cursor: default;\n}\n[data-sileo-toast][data-ready=true] {\n  opacity: 1;\n  transform: translateZ(0) scale(1);\n  transition:\n    transform calc(var(--sileo-duration) * 0.66) var(--sileo-spring-easing),\n    opacity calc(var(--sileo-duration) * 0.66) var(--sileo-spring-easing),\n    margin-bottom calc(var(--sileo-duration) * 0.66) var(--sileo-spring-easing),\n    margin-top calc(var(--sileo-duration) * 0.66) var(--sileo-spring-easing),\n    height var(--sileo-duration) var(--sileo-spring-easing);\n}\n[data-sileo-viewport][data-position^=top] [data-sileo-toast]:not([data-ready=true]) {\n  transform: translateY(-6px) scale(0.95);\n}\n[data-sileo-viewport][data-position^=bottom] [data-sileo-toast]:not([data-ready=true]) {\n  transform: translateY(6px) scale(0.95);\n}\n[data-sileo-toast][data-ready=true][data-exiting=true] {\n  opacity: 0;\n  pointer-events: none;\n}\n[data-sileo-viewport][data-position^=top] [data-sileo-toast][data-ready=true][data-exiting=true] {\n  transform: translateY(-6px) scale(0.95);\n}\n[data-sileo-viewport][data-position^=bottom] [data-sileo-toast][data-ready=true][data-exiting=true] {\n  transform: translateY(6px) scale(0.95);\n}\n[data-sileo-toast][data-state] {\n  --_c: var(--sileo-state-success);\n}\n[data-sileo-toast][data-state=loading] {\n  --_c: var(--sileo-state-loading);\n}\n[data-sileo-toast][data-state=error] {\n  --_c: var(--sileo-state-error);\n}\n[data-sileo-toast][data-state=warning] {\n  --_c: var(--sileo-state-warning);\n}\n[data-sileo-toast][data-state=info] {\n  --_c: var(--sileo-state-info);\n}\n[data-sileo-toast][data-state=action] {\n  --_c: var(--sileo-state-action);\n}\n[data-sileo-toast][data-theme=light] {\n  --sileo-toast-bg: #ffffff;\n  --sileo-toast-text: #1c1c1e;\n  --sileo-toast-description: #6e6e73;\n  --sileo-toast-shadow-filter: drop-shadow(0 8px 14px rgba(15, 23, 42, 0.07)) drop-shadow(0 2px 5px rgba(15, 23, 42, 0.045));\n}\n[data-sileo-toast][data-theme=dark] {\n  --sileo-toast-bg: #1c1c1e;\n  --sileo-toast-text: #f5f5f7;\n  --sileo-toast-description: #a1a1aa;\n  --sileo-toast-shadow-filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.18)) drop-shadow(0 2px 5px rgba(0, 0, 0, 0.12));\n}\n[data-sileo-pill],\n[data-sileo-body] {\n  fill: var(--sileo-toast-bg);\n  stroke: transparent;\n  stroke-width: 0;\n}\n[data-sileo-canvas] {\n  position: absolute;\n  left: 0;\n  right: 0;\n  pointer-events: none;\n  transform: translateZ(0);\n  contain: layout style;\n  overflow: visible;\n  filter: var(--sileo-toast-shadow-filter);\n}\n[data-sileo-canvas][data-edge=top] {\n  bottom: 0;\n  transform: scaleY(-1) translateZ(0);\n}\n[data-sileo-canvas][data-edge=bottom] {\n  top: 0;\n}\n[data-sileo-svg] {\n  overflow: visible;\n}\n[data-sileo-header] {\n  position: absolute;\n  z-index: 20;\n  display: flex;\n  align-items: center;\n  padding: 0.5rem;\n  height: var(--sileo-height);\n  overflow: hidden;\n  left: var(--_px, 0px);\n  transform: var(--_ht);\n  max-width: var(--_pw);\n}\n[data-sileo-toast][data-ready=true] [data-sileo-header] {\n  transition:\n    transform var(--sileo-duration) var(--sileo-spring-easing),\n    left var(--sileo-duration) var(--sileo-spring-easing),\n    max-width var(--sileo-duration) var(--sileo-spring-easing);\n}\n[data-sileo-header][data-edge=top] {\n  bottom: 0;\n}\n[data-sileo-header][data-edge=bottom] {\n  top: 0;\n}\n[data-sileo-header-stack] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  height: 100%;\n}\n[data-sileo-header-inner] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  white-space: nowrap;\n}\n[data-sileo-header-inner][data-layer=current],\n[data-sileo-header-inner][data-exiting=true] {\n  will-change: opacity, filter;\n}\n[data-sileo-header-inner][data-layer=current] {\n  animation: sileo-header-enter var(--sileo-duration) var(--sileo-spring-easing) both;\n}\n[data-sileo-header-inner][data-layer=prev] {\n  position: absolute;\n  left: 0;\n  top: 0;\n  pointer-events: none;\n}\n[data-sileo-header-inner][data-exiting=true] {\n  animation: sileo-header-exit 300ms ease forwards;\n}\n[data-sileo-badge] {\n  display: flex;\n  height: 24px;\n  width: 24px;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: center;\n  padding: 2px;\n  border-radius: 9999px;\n  color: var(--_c);\n  background-color: color-mix(in oklch, var(--_c) 20%, transparent);\n}\n[data-sileo-badge] svg {\n  width: 16px;\n  height: 16px;\n}\n[data-sileo-title] {\n  font-size: 0.825rem;\n  line-height: 1rem;\n  font-weight: 500;\n  text-transform: capitalize;\n  color: var(--_c);\n}\n[data-sileo-content] {\n  position: absolute;\n  left: 0;\n  z-index: 10;\n  width: 100%;\n  pointer-events: none;\n  opacity: var(--_co, 0);\n}\n[data-sileo-content]:not([data-visible=true]) {\n  content-visibility: hidden;\n}\n[data-sileo-toast][data-ready=true] [data-sileo-content] {\n  transition: opacity calc(var(--sileo-duration) * 0.08) ease calc(var(--sileo-duration) * 0.04);\n}\n[data-sileo-content][data-edge=top] {\n  top: 0;\n}\n[data-sileo-content][data-edge=bottom] {\n  top: var(--sileo-height);\n}\n[data-sileo-content][data-visible=true] {\n  pointer-events: auto;\n}\n[data-sileo-toast][data-ready=true] [data-sileo-content][data-visible=true] {\n  transition: opacity calc(var(--sileo-duration) * 0.5) ease calc(var(--sileo-duration) * 0.25);\n}\n[data-sileo-description] {\n  padding: 1rem;\n  font-size: 0.875rem;\n  line-height: 1.25rem;\n  color: var(--sileo-toast-description);\n  content-visibility: auto;\n}\n[data-sileo-button] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 1.75rem;\n  padding: 0 0.625rem;\n  margin-top: 0.75rem;\n  border-radius: 9999px;\n  border: 0;\n  font-size: 0.75rem;\n  font-weight: 500;\n  cursor: pointer;\n  text-decoration: none;\n  color: var(--_c);\n  background-color: color-mix(in oklch, var(--_c) 15%, transparent);\n  transition: background-color 150ms ease;\n}\n[data-sileo-button]:hover {\n  background-color: color-mix(in oklch, var(--_c) 25%, transparent);\n}\n[data-sileo-icon=spin] {\n  animation: sileo-spin 1s linear infinite;\n}\n@keyframes sileo-spin {\n  to {\n    rotate: 360deg;\n  }\n}\n@keyframes sileo-header-enter {\n  from {\n    opacity: 0;\n    filter: blur(6px);\n  }\n  to {\n    opacity: 1;\n    filter: blur(0px);\n  }\n}\n@keyframes sileo-header-exit {\n  from {\n    opacity: 1;\n    filter: blur(0px);\n  }\n  to {\n    opacity: 0;\n    filter: blur(6px);\n  }\n}\n[data-sileo-viewport] {\n  position: fixed;\n  z-index: var(--sileo-z-index);\n  isolation: isolate;\n  display: flex;\n  gap: 0.75rem;\n  padding: 0.75rem;\n  pointer-events: none;\n  max-width: calc(100vw - 1.5rem);\n  contain: layout style;\n}\n[data-sileo-viewport][data-position^=top] [data-sileo-toast]:not([data-ready=true]) {\n  margin-bottom: calc(-1 * (var(--sileo-height) + 0.75rem));\n}\n[data-sileo-viewport][data-position^=bottom] [data-sileo-toast]:not([data-ready=true]) {\n  margin-top: calc(-1 * (var(--sileo-height) + 0.75rem));\n}\n[data-sileo-viewport][data-position^=top] {\n  top: 0;\n  flex-direction: column-reverse;\n}\n[data-sileo-viewport][data-position^=bottom] {\n  bottom: 0;\n  flex-direction: column;\n}\n[data-sileo-viewport][data-position$=left] {\n  left: 0;\n  align-items: flex-start;\n}\n[data-sileo-viewport][data-position$=right] {\n  right: 0;\n  align-items: flex-end;\n}\n[data-sileo-viewport][data-position$=center] {\n  left: 50%;\n  transform: translateX(-50%);\n  align-items: center;\n}\n@media (prefers-reduced-motion: no-preference) {\n  [data-sileo-toast][data-ready=true]:hover,\n  [data-sileo-toast][data-ready=true][data-exiting=true] {\n    will-change:\n      transform,\n      opacity,\n      height;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  [data-sileo-toast],\n  [data-sileo-toast] *,\n  [data-sileo-toast] *::before,\n  [data-sileo-toast] *::after {\n    animation-duration: 0.01ms;\n    animation-iteration-count: 1;\n    transition-duration: 0.01ms;\n  }\n}\n');

// src/physics-toast.js
var Spring = class {
  constructor(value, config = {}) {
    this.current = value;
    this.target = value;
    this.velocity = 0;
    this.stiffness = config.stiffness ?? 170;
    this.damping = config.damping ?? 14;
    this.mass = config.mass ?? 1;
    this.precision = config.precision ?? 0.01;
  }
  set(target) {
    this.target = target;
  }
  tick(dt) {
    const steps = Math.ceil(dt / 4e-3);
    const sub = dt / steps;
    for (let i = 0; i < steps; i++) {
      const displacement = this.current - this.target;
      const acceleration = (-this.stiffness * displacement - this.damping * this.velocity) / this.mass;
      this.velocity += acceleration * sub;
      this.current += this.velocity * sub;
    }
    const isSettled = Math.abs(this.velocity) < this.precision && Math.abs(this.current - this.target) < this.precision;
    if (isSettled) {
      this.current = this.target;
      this.velocity = 0;
      return true;
    }
    return false;
  }
};
var SpringAnimator = class {
  constructor() {
    this.animations = /* @__PURE__ */ new Map();
    this.running = false;
    this.lastTime = 0;
  }
  add(id, springs, apply, done) {
    this.animations.set(id, { springs, apply, done });
    if (!this.running) {
      this.running = true;
      this.lastTime = performance.now();
      this._loop();
    }
  }
  remove(id) {
    this.animations.delete(id);
  }
  _loop() {
    var _a;
    if (!this.animations.size) {
      this.running = false;
      return;
    }
    const now = performance.now();
    const dt = Math.min((now - this.lastTime) / 1e3, 0.064);
    this.lastTime = now;
    const completed = [];
    for (const [id, anim] of this.animations) {
      let allSettled = true;
      for (const spring of Object.values(anim.springs)) {
        if (!spring.tick(dt)) allSettled = false;
      }
      anim.apply(anim.springs);
      if (allSettled) {
        completed.push(id);
        (_a = anim.done) == null ? void 0 : _a.call(anim);
      }
    }
    for (const id of completed) this.animations.delete(id);
    requestAnimationFrame(() => this._loop());
  }
};
var animator = new SpringAnimator();
var HEIGHT = 40;
var WIDTH = 350;
var ROUNDNESS = 18;
var BLUR = ROUNDNESS * 0.5;
var PILL_PADDING = 10;
var EXPAND_PILL_HEIGHT = HEIGHT + BLUR * 3;
var FILTER_ID = "sileo-gooey";
var SPRING_CFG = { stiffness: 180, damping: 15, mass: 1 };
var SPRING_SMOOTH = { stiffness: 150, damping: 20, mass: 1 };
var HEADER_EXIT_MS = 300;
var SWIPE_DISMISS = 30;
var SWIPE_MAX = 20;
var SVG_ATTRS = 'xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
var ICON = {
  success: `<svg ${SVG_ATTRS}><path d="M20 6 9 17l-5-5"/></svg>`,
  error: `<svg ${SVG_ATTRS}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  warning: `<svg ${SVG_ATTRS}><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`,
  info: `<svg ${SVG_ATTRS}><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/></svg>`,
  loading: `<svg ${SVG_ATTRS} data-sileo-icon="spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>`,
  action: `<svg ${SVG_ATTRS}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`
};
var _div = document.createElement("div");
function escapeHtml(str) {
  if (typeof str !== "string") return "";
  _div.textContent = str;
  return _div.innerHTML;
}
var measureContainer = document.createElement("div");
Object.assign(measureContainer.style, {
  position: "absolute",
  visibility: "hidden",
  pointerEvents: "none",
  top: "-9999px",
  left: "-9999px",
  width: WIDTH + "px",
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif'
});
function measurePillWidth(title) {
  const el = document.createElement("div");
  el.style.cssText = "display:inline-flex;align-items:center;gap:0.5rem;padding:0.5rem;white-space:nowrap;";
  el.innerHTML = `<span style="width:24px;height:24px;flex-shrink:0"></span><span style="font-size:0.825rem;font-weight:500">${title}</span>`;
  measureContainer.appendChild(el);
  const width = el.scrollWidth + PILL_PADDING;
  measureContainer.removeChild(el);
  return Math.max(width, HEIGHT);
}
function measureContentHeight(descriptionHtml) {
  const container = document.createElement("div");
  container.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;top:-9999px;left:-9999px;width:${WIDTH}px;`;
  container.innerHTML = `<div style="padding:1rem;font-size:0.875rem;line-height:1.25rem">${descriptionHtml}</div>`;
  document.body.appendChild(container);
  const height = container.offsetHeight;
  document.body.removeChild(container);
  return height;
}
var toastIdCounter = 0;
var instances = /* @__PURE__ */ new Map();
function computeAutopilot(duration) {
  return {
    expandDelay: Math.max(Math.round(duration * 0.025), 100),
    collapseAt: Math.max(duration - 2e3, duration * 0.5)
  };
}
var ToastInstance = class {
  constructor(id, el, opts) {
    this.id = id;
    this.el = el;
    this.opts = opts;
    this.timers = [];
    this.paused = false;
    this.dismissed = false;
  }
  addTimer(fn, delay) {
    const timer = { fn, delay, start: Date.now(), tid: null, fired: false };
    timer.tid = setTimeout(() => {
      timer.fired = true;
      fn();
    }, delay);
    this.timers.push(timer);
  }
  pause() {
    if (this.paused) return;
    this.paused = true;
    const now = Date.now();
    for (const timer of this.timers) {
      if (!timer.fired) {
        clearTimeout(timer.tid);
        timer.remaining = timer.delay - (now - timer.start);
      }
    }
  }
  resume() {
    if (!this.paused) return;
    this.paused = false;
    for (const timer of this.timers) {
      if (!timer.fired && timer.remaining > 0) {
        timer.start = Date.now();
        timer.delay = timer.remaining;
        timer.tid = setTimeout(() => {
          timer.fired = true;
          timer.fn();
        }, timer.remaining);
      }
    }
  }
  clearAll() {
    for (const timer of this.timers) clearTimeout(timer.tid);
    this.timers = [];
  }
};
function computePillX(align, pillWidth) {
  if (align === "left") return 0;
  if (align === "right") return WIDTH - pillWidth;
  return (WIDTH - pillWidth) / 2;
}
function createToast(id, state, title, description, buttonCfg, opts) {
  const pillW = measurePillWidth(title);
  const pillX = computePillX(opts.align, pillW);
  const edge = opts.position.startsWith("bottom") ? "top" : "bottom";
  const hasDesc = !!(description || buttonCfg);
  const svgH = hasDesc ? Math.max(HEIGHT * 2.25, HEIGHT + 80) : HEIGHT;
  const el = document.createElement("button");
  el.type = "button";
  el.setAttribute("data-sileo-toast", "");
  el.setAttribute("data-state", state);
  el.setAttribute("data-theme", opts.theme);
  el.setAttribute("data-edge", edge);
  el.setAttribute("role", opts.role || "status");
  el.setAttribute("aria-label", title + (description ? ": " + description : ""));
  el.style.setProperty("--_h", HEIGHT + "px");
  el.style.setProperty("--_pw", pillW + "px");
  el.style.setProperty("--_px", pillX + "px");
  el.style.setProperty("--_ht", "translateY(0px) scale(1)");
  el.style.setProperty("--_co", "0");
  if (opts.color) el.style.setProperty("--_c", opts.color);
  const btnHtml = buttonCfg ? `<a href="#" data-sileo-button data-sileo-bid="${id}">${escapeHtml(buttonCfg.title)}</a>` : "";
  el.innerHTML = `
  <div data-sileo-canvas data-edge="${edge}" style="filter:url(#${FILTER_ID}) var(--sileo-toast-shadow-filter)">
    <svg data-sileo-svg width="${WIDTH}" height="${svgH}" viewBox="0 0 ${WIDTH} ${svgH}">
      <rect data-sileo-pill rx="${ROUNDNESS}" ry="${ROUNDNESS}" x="${pillX}" y="0" width="${pillW}" height="${HEIGHT}"/>
      <rect data-sileo-body rx="${ROUNDNESS}" ry="${ROUNDNESS}" x="0" y="${HEIGHT}" width="${WIDTH}" height="0" opacity="0"/>
    </svg>
  </div>
  <div data-sileo-header data-edge="${edge}">
    <div data-sileo-header-stack>
      <div data-sileo-header-inner data-layer="current">
        <div data-sileo-badge>${opts.icon ?? ICON[state] ?? ICON.success}</div>
        <span data-sileo-title>${escapeHtml(title)}</span>
      </div>
    </div>
  </div>
  ${hasDesc ? `
  <div data-sileo-content data-edge="${edge}">
    <div data-sileo-description>
      ${escapeHtml(description || "")}
      ${btnHtml}
    </div>
  </div>` : ""}`;
  el.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-sileo-button]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    toast._onButton(Number(btn.dataset.sileoBid));
  });
  el.addEventListener("mouseenter", () => {
    const inst = instances.get(id);
    if (!inst) return;
    if (inst.opts.pauseOnHover !== false) inst.pause();
    const isLoading = el.getAttribute("data-state") === "loading";
    if (!isLoading && inst._contentH && !inst.dismissed) expand(inst);
  });
  el.addEventListener("mouseleave", () => {
    const inst = instances.get(id);
    if (!inst) return;
    if (inst.opts.pauseOnHover !== false) inst.resume();
    if (!inst.dismissed) collapse(inst);
  });
  let pointerStartY = null;
  el.addEventListener("pointerdown", (e) => {
    if (e.target.closest("[data-sileo-button]")) return;
    pointerStartY = e.clientY;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", (e) => {
    if (pointerStartY === null) return;
    const dy = e.clientY - pointerStartY;
    const sign = dy > 0 ? 1 : -1;
    const clamped = Math.min(Math.abs(dy), SWIPE_MAX) * sign;
    el.style.transform = `translateY(${clamped}px)`;
  });
  el.addEventListener("pointerup", (e) => {
    if (pointerStartY === null) return;
    const dy = e.clientY - pointerStartY;
    pointerStartY = null;
    el.style.transform = "";
    if (Math.abs(dy) > SWIPE_DISMISS) dismissToast(id);
  });
  return { el, hasDesc };
}
function expand(inst) {
  var _a;
  const el = inst.el;
  const pill = el.querySelector("[data-sileo-pill]");
  const body = el.querySelector("[data-sileo-body]");
  const edge = el.getAttribute("data-edge");
  const edgeSign = edge === "bottom" ? 1 : -1;
  if (!inst._contentH) return;
  const contentH = inst._contentH;
  const totalH = Math.max(HEIGHT * 2.25, HEIGHT + contentH);
  const svg = el.querySelector("[data-sileo-svg]");
  svg.setAttribute("height", totalH);
  svg.setAttribute("viewBox", `0 0 ${WIDTH} ${totalH}`);
  const springs = {
    pillH: new Spring(parseFloat(pill.getAttribute("height")), SPRING_CFG),
    bodyH: new Spring(parseFloat(body.getAttribute("height")), SPRING_CFG),
    bodyOp: new Spring(parseFloat(body.getAttribute("opacity")), SPRING_SMOOTH)
  };
  springs.pillH.set(EXPAND_PILL_HEIGHT);
  springs.bodyH.set(contentH);
  springs.bodyOp.set(1);
  animator.add("morph-" + inst.id, springs, (s) => {
    pill.setAttribute("height", s.pillH.current);
    body.setAttribute("height", Math.max(0, s.bodyH.current));
    body.setAttribute("opacity", s.bodyOp.current);
  });
  el.style.setProperty("--_h", totalH + "px");
  el.style.setProperty("--_ht", `translateY(${3 * edgeSign}px) scale(0.9)`);
  el.style.setProperty("--_co", "1");
  (_a = el.querySelector("[data-sileo-content]")) == null ? void 0 : _a.setAttribute("data-visible", "true");
  el.setAttribute("data-expanded", "true");
}
function collapse(inst) {
  var _a;
  const el = inst.el;
  const pill = el.querySelector("[data-sileo-pill]");
  const body = el.querySelector("[data-sileo-body]");
  const springs = {
    pillH: new Spring(parseFloat(pill.getAttribute("height")), SPRING_CFG),
    bodyH: new Spring(parseFloat(body.getAttribute("height")), SPRING_SMOOTH),
    bodyOp: new Spring(parseFloat(body.getAttribute("opacity")), SPRING_SMOOTH)
  };
  springs.pillH.set(HEIGHT);
  springs.bodyH.set(0);
  springs.bodyOp.set(0);
  animator.add("morph-" + inst.id, springs, (s) => {
    pill.setAttribute("height", s.pillH.current);
    body.setAttribute("height", Math.max(0, s.bodyH.current));
    body.setAttribute("opacity", s.bodyOp.current);
  });
  el.style.setProperty("--_h", HEIGHT + "px");
  el.style.setProperty("--_ht", "translateY(0px) scale(1)");
  el.style.setProperty("--_co", "0");
  (_a = el.querySelector("[data-sileo-content]")) == null ? void 0 : _a.setAttribute("data-visible", "false");
  el.setAttribute("data-expanded", "false");
}
function crossfadeHeader(inst, newState, newTitle, newDescription, newOpts = {}) {
  const el = inst.el;
  const headerStack = el.querySelector("[data-sileo-header-stack]");
  const currentInner = headerStack.querySelector('[data-sileo-header-inner][data-layer="current"]');
  const pill = el.querySelector("[data-sileo-pill]");
  const prev = currentInner.cloneNode(true);
  prev.setAttribute("data-layer", "prev");
  prev.setAttribute("data-exiting", "true");
  prev.removeAttribute("style");
  headerStack.appendChild(prev);
  currentInner.querySelector("[data-sileo-badge]").innerHTML = newOpts.icon ?? ICON[newState] ?? ICON.success;
  currentInner.querySelector("[data-sileo-title]").textContent = newTitle;
  currentInner.style.animation = "none";
  currentInner.offsetHeight;
  currentInner.style.animation = "";
  el.setAttribute("data-state", newState);
  el.setAttribute("aria-label", newTitle + (newDescription ? ": " + newDescription : ""));
  if (newOpts.color) el.style.setProperty("--_c", newOpts.color);
  else el.style.removeProperty("--_c");
  setTimeout(() => prev.remove(), HEADER_EXIT_MS);
  const newPillW = measurePillWidth(newTitle);
  const align = inst.opts.align || "center";
  const newPillX = computePillX(align, newPillW);
  el.style.setProperty("--_pw", newPillW + "px");
  el.style.setProperty("--_px", newPillX + "px");
  const springs = {
    pillX: new Spring(parseFloat(pill.getAttribute("x")), SPRING_CFG),
    pillW: new Spring(parseFloat(pill.getAttribute("width")), SPRING_CFG)
  };
  springs.pillX.set(newPillX);
  springs.pillW.set(newPillW);
  animator.add("pill-resize-" + inst.id, springs, (s) => {
    pill.setAttribute("x", s.pillX.current);
    pill.setAttribute("width", s.pillW.current);
  });
  if (newDescription) {
    const edge = el.getAttribute("data-edge");
    let contentEl = el.querySelector("[data-sileo-content]");
    if (!contentEl) {
      contentEl = document.createElement("div");
      contentEl.setAttribute("data-sileo-content", "");
      contentEl.setAttribute("data-edge", edge);
      contentEl.innerHTML = `<div data-sileo-description>${escapeHtml(newDescription)}</div>`;
      el.appendChild(contentEl);
    } else {
      contentEl.querySelector("[data-sileo-description]").innerHTML = escapeHtml(newDescription);
    }
    inst._contentH = measureContentHeight(newDescription);
    const svg = el.querySelector("[data-sileo-svg]");
    const totalH = Math.max(HEIGHT * 2.25, HEIGHT + inst._contentH);
    svg.setAttribute("height", totalH);
    svg.setAttribute("viewBox", `0 0 ${WIDTH} ${totalH}`);
    expand(inst);
  }
}
function dismissToast(id, reason = "expire") {
  var _a, _b;
  const inst = instances.get(id);
  if (!inst || inst.dismissed) return;
  inst.dismissed = true;
  inst.clearAll();
  animator.remove("morph-" + id);
  animator.remove("pill-resize-" + id);
  const pos = inst.opts.position;
  if (activeByPosition[pos] === id) delete activeByPosition[pos];
  (_b = (_a = inst.opts).onDismiss) == null ? void 0 : _b.call(_a, { id, reason });
  const el = inst.el;
  el.setAttribute("data-exiting", "true");
  function onTransitionEnd() {
    el.remove();
    instances.delete(id);
  }
  el.addEventListener("transitionend", function handler(e) {
    if (e.propertyName === "opacity" || e.propertyName === "transform") {
      el.removeEventListener("transitionend", handler);
      onTransitionEnd();
    }
  });
  setTimeout(onTransitionEnd, 600);
}
var POSITIONS = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right"
];
function init() {
  for (const pos of POSITIONS) {
    if (!document.querySelector(`[data-sileo-viewport][data-position="${pos}"]`)) {
      const div = document.createElement("div");
      div.setAttribute("data-sileo-viewport", "");
      div.setAttribute("data-position", pos);
      document.body.appendChild(div);
    }
  }
  if (!document.getElementById(FILTER_ID)) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;";
    svg.innerHTML = `<defs>
      <filter id="${FILTER_ID}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="${BLUR}" result="blur"/>
        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="goo"/>
        <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
      </filter>
    </defs>`;
    document.body.appendChild(svg);
  }
  document.body.appendChild(measureContainer);
}
var DEFAULT_OPTS = {
  duration: 6e3,
  position: "top-center",
  theme: "system",
  pauseOnHover: true,
  maxVisible: 1,
  role: "status",
  onShow: null,
  onDismiss: null,
  onExpire: null
};
function deriveAlign(position) {
  if (position.endsWith("-left")) return "left";
  if (position.endsWith("-right")) return "right";
  return "center";
}
function resolveTheme(theme) {
  if (theme === "light" || theme === "dark") return theme;
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}
var activeByPosition = {};
var toast = {
  defaults: { ...DEFAULT_OPTS },
  _buttons: /* @__PURE__ */ new Map(),
  configure(userDefaults) {
    Object.assign(this.defaults, userDefaults);
  },
  _show(state, title, description, buttonCfg, userOpts = {}) {
    const opts = { ...this.defaults, ...userOpts };
    opts.align = opts.align || deriveAlign(opts.position);
    opts.theme = resolveTheme(opts.theme);
    const pos = opts.position;
    const dur = opts.duration;
    const visibleAtPos = [...instances.values()].filter(
      (i) => i.opts.position === pos && !i.dismissed
    );
    if (visibleAtPos.length >= (opts.maxVisible ?? 1)) {
      dismissToast(visibleAtPos[0].id, "replaced");
    }
    const activeId = activeByPosition[pos];
    const activeInst = activeId != null ? instances.get(activeId) : null;
    if (activeInst && !activeInst.dismissed) {
      const inst2 = activeInst;
      if (buttonCfg) this._buttons.set(inst2.id, buttonCfg.onClick);
      inst2.clearAll();
      animator.remove("morph-" + inst2.id);
      const isExpanded = inst2.el.getAttribute("data-expanded") === "true";
      const btnHtml = buttonCfg ? `<a href="#" data-sileo-button data-sileo-bid="${inst2.id}">${escapeHtml(buttonCfg.title)}</a>` : "";
      const fullDesc = description ? description + btnHtml : description;
      const performSwap = () => {
        crossfadeHeader(inst2, state, title, fullDesc, opts);
        if (dur > 0 && description) {
          const ap = computeAutopilot(dur);
          inst2.addTimer(() => {
            if (!inst2.dismissed) collapse(inst2);
          }, ap.collapseAt);
          inst2.addTimer(() => {
            var _a, _b;
            dismissToast(inst2.id, "expire");
            (_b = (_a = inst2.opts).onExpire) == null ? void 0 : _b.call(_a, { id: inst2.id });
          }, dur);
        } else if (dur > 0) {
          inst2.addTimer(() => {
            var _a, _b;
            dismissToast(inst2.id, "expire");
            (_b = (_a = inst2.opts).onExpire) == null ? void 0 : _b.call(_a, { id: inst2.id });
          }, dur);
        }
      };
      if (isExpanded) {
        collapse(inst2);
        setTimeout(performSwap, 250);
      } else {
        performSwap();
      }
      return inst2.id;
    }
    const id = ++toastIdCounter;
    const { el, hasDesc } = createToast(id, state, title, description, buttonCfg, opts);
    const viewport = document.querySelector(`[data-sileo-viewport][data-position="${pos}"]`);
    if (buttonCfg) this._buttons.set(id, buttonCfg.onClick);
    viewport.appendChild(el);
    const inst = new ToastInstance(id, el, opts);
    instances.set(id, inst);
    activeByPosition[pos] = id;
    if (hasDesc) {
      const descHtml = (description || "") + (buttonCfg ? '<span style="display:flex;height:1.75rem;margin-top:0.75rem"></span>' : "");
      inst._contentH = measureContentHeight(descHtml);
    }
    requestAnimationFrame(() => {
      var _a;
      el.setAttribute("data-ready", "true");
      (_a = opts.onShow) == null ? void 0 : _a.call(opts, { id });
    });
    if (dur > 0 && hasDesc) {
      const ap = computeAutopilot(dur);
      inst.addTimer(() => {
        if (!inst.dismissed) expand(inst);
      }, ap.expandDelay);
      inst.addTimer(() => {
        if (!inst.dismissed) collapse(inst);
      }, ap.collapseAt);
      inst.addTimer(() => {
        var _a;
        dismissToast(id, "expire");
        (_a = opts.onExpire) == null ? void 0 : _a.call(opts, { id });
      }, dur);
    } else if (dur > 0) {
      inst.addTimer(() => {
        var _a;
        dismissToast(id, "expire");
        (_a = opts.onExpire) == null ? void 0 : _a.call(opts, { id });
      }, dur);
    }
    return id;
  },
  _onButton(id) {
    var _a;
    (_a = this._buttons.get(id)) == null ? void 0 : _a();
  },
  success(title, description, opts) {
    return this._show("success", title, description, null, opts);
  },
  error(title, description, opts) {
    return this._show("error", title, description, null, opts);
  },
  warning(title, description, opts) {
    return this._show("warning", title, description, null, opts);
  },
  info(title, description, opts) {
    return this._show("info", title, description, null, opts);
  },
  promise(title, asyncFn, messages, opts) {
    const id = this._show("loading", title, null, null, { ...opts, duration: 0 });
    const inst = instances.get(id);
    const resolveWith = (type, msg) => {
      const resolvedTitle = typeof msg === "string" ? msg : msg.title;
      const resolvedDesc = typeof msg === "string" ? null : msg.description;
      crossfadeHeader(inst, type, resolvedTitle, resolvedDesc, opts);
      const dismissDelay = resolvedDesc ? 4500 : 2500;
      if (resolvedDesc) inst.addTimer(() => {
        if (!inst.dismissed) collapse(inst);
      }, dismissDelay - 1200);
      inst.addTimer(() => dismissToast(id, "expire"), dismissDelay);
    };
    asyncFn().then(() => resolveWith("success", messages.success)).catch(() => resolveWith("error", messages.error));
    return id;
  },
  action(title, description, buttonTitle, buttonCallback, opts) {
    return this._show("action", title, description, { title: buttonTitle, onClick: buttonCallback }, opts);
  },
  dismiss(id) {
    dismissToast(id, "manual");
  },
  dismissAll() {
    for (const [id] of instances) dismissToast(id, "manual");
  },
  clear() {
    this.dismissAll();
  },
  pause(id) {
    var _a;
    (_a = instances.get(id)) == null ? void 0 : _a.pause();
  },
  resume(id) {
    var _a;
    (_a = instances.get(id)) == null ? void 0 : _a.resume();
  }
};
if (document.body) {
  init();
} else {
  document.addEventListener("DOMContentLoaded", init);
}
window.physicsToast = toast;
window.PhysicsToast = toast;
var physics_toast_default = toast;
export {
  physics_toast_default as default,
  toast as physicsToast
};
