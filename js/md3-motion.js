// MD3 Expressive Physics Motion Engine (Aligned with updated md3-expressive-design skill)
(function () {
  const MD3_SPRINGS = {
    fastSpatial: { dampingRatio: 0.6, stiffness: 800 },
    defaultSpatial: { dampingRatio: 0.8, stiffness: 380 },
    slowSpatial: { dampingRatio: 0.8, stiffness: 200 },
    containerSpatial: { dampingRatio: 0.66, stiffness: 230 },
    fastEffects: { dampingRatio: 1.0, stiffness: 3800 },
    defaultEffects: { dampingRatio: 1.0, stiffness: 1600 },
    bouncyRebound: { dampingRatio: 0.42, stiffness: 680 }
  };

  function isReducedMotion() {
    const mode = document.documentElement.getAttribute("data-motion");
    if (mode === "reduced") return true;
    if (mode === "full") return false;
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function buildCssSpring(spec, samples = 36) {
    const { dampingRatio: zeta, stiffness: k } = spec;
    const omega0 = Math.sqrt(k);
    const evalSpring = (t) => {
      if (zeta < 1) {
        const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
        const env = Math.exp(-zeta * omega0 * t);
        return 1 - env * (Math.cos(omegaD * t) + ((zeta * omega0) / omegaD) * Math.sin(omegaD * t));
      }
      const env = Math.exp(-omega0 * t);
      return 1 - env * (1 + omega0 * t);
    };

    let settleSec = 0.35;
    for (let t = 0.1; t <= 1.8; t += 0.01) {
      if (Math.abs(1 - evalSpring(t)) < 0.002 && Math.abs(1 - evalSpring(t + 0.03)) < 0.002) {
        settleSec = t;
        break;
      }
    }

    const pts = [];
    for (let i = 0; i <= samples; i++) {
      const frac = i / samples;
      let val = evalSpring(frac * settleSec);
      if (frac > 0.78) {
        const b = (frac - 0.78) / 0.22;
        const s = b * b * (3 - 2 * b);
        val = val * (1 - s) + s;
      }
      if (i === 0) val = 0;
      if (i === samples) val = 1;
      pts.push(val.toFixed(4));
    }
    return { easing: `linear(${pts.join(", ")})`, durationMs: Math.round(settleSec * 1000) };
  }

  class SpringValue {
    constructor(initial, spec = MD3_SPRINGS.defaultSpatial) {
      this.value = initial;
      this.target = initial;
      this.velocity = 0;
      this.setSpec(spec);
    }
    setSpec(spec) {
      this.stiffness = spec.stiffness;
      this.damping = 2 * spec.dampingRatio * Math.sqrt(spec.stiffness);
    }
    snap(v) {
      this.value = v;
      this.target = v;
      this.velocity = 0;
    }
    settled() {
      return Math.abs(this.target - this.value) < 0.08 && Math.abs(this.velocity) < 0.08;
    }
    step(dt) {
      const h = Math.min(dt, 0.032) / 3;
      for (let i = 0; i < 3; i++) {
        const accel = (this.target - this.value) * this.stiffness - this.velocity * this.damping;
        this.velocity += accel * h;
        this.value += this.velocity * h;
      }
      return this.value;
    }
  }

  const SPRING_CACHE = {};
  function installMd3MotionTokens() {
    const root = document.documentElement;
    const map = {
      fastSpatial: "--md3-fast-spatial",
      defaultSpatial: "--md3-default-spatial",
      slowSpatial: "--md3-slow-spatial",
      fastEffects: "--md3-fast-effects",
      defaultEffects: "--md3-default-effects"
    };
    Object.keys(map).forEach((key) => {
      const res = buildCssSpring(MD3_SPRINGS[key]);
      SPRING_CACHE[key] = res;
      root.style.setProperty(`${map[key]}-easing`, res.easing);
      root.style.setProperty(`${map[key]}-duration`, `${res.durationMs}ms`);
    });
    SPRING_CACHE.bouncyRebound = buildCssSpring(MD3_SPRINGS.bouncyRebound);
  }

  // Dual-Spring Liquid Pill Tab Controller
  const LEAD_SPEC = { dampingRatio: 0.62, stiffness: 760 };
  const TRAIL_SPEC = { dampingRatio: 0.78, stiffness: 300 };
  const DRAG_LEAD_SPEC = { dampingRatio: 0.68, stiffness: 980 };
  const DRAG_TRAIL_SPEC = { dampingRatio: 0.76, stiffness: 460 };
  const DRAG_SETTLE_SPEC = { dampingRatio: 0.74, stiffness: 760 };

  const trackStates = new WeakMap();

  function getTrackMetrics(track) {
    const buttons = Array.from(track.querySelectorAll(".mode-tab"));
    const tRect = track.getBoundingClientRect();
    return buttons.map((btn) => {
      const r = btn.getBoundingClientRect();
      return {
        btn,
        left: r.left - tRect.left + track.scrollLeft,
        top: r.top - tRect.top,
        width: r.width,
        height: r.height
      };
    });
  }

  function attachLiquidTrack(track) {
    if (!track || trackStates.has(track)) return;
    const pill = track.querySelector(".liquid-pill-indicator");
    if (!pill) return;

    const st = {
      leftSpring: new SpringValue(0, LEAD_SPEC),
      rightSpring: new SpringValue(80, TRAIL_SPEC),
      topSpring: new SpringValue(4, DRAG_SETTLE_SPEC),
      heightSpring: new SpringValue(32, DRAG_SETTLE_SPEC),
      restWidth: 80,
      rafId: 0,
      lastTs: 0,
      dragging: false
    };
    trackStates.set(track, st);

    function applyFrame(scaleY = 1) {
      const left = st.leftSpring.value;
      const right = st.rightSpring.value;
      const w = Math.max(20, right - left);
      pill.style.width = `${w.toFixed(2)}px`;
      pill.style.height = `${st.heightSpring.value.toFixed(2)}px`;
      pill.style.transform = `translate3d(${left.toFixed(2)}px, ${st.topSpring.value.toFixed(2)}px, 0) scaleY(${scaleY.toFixed(4)})`;
    }

    function tick(ts) {
      if (document.hidden) {
        st.rafId = 0;
        return;
      }
      const dt = st.lastTs ? (ts - st.lastTs) / 1000 : 0.016;
      st.lastTs = ts;

      const left = st.leftSpring.step(dt);
      const right = st.rightSpring.step(dt);
      st.topSpring.step(dt);
      st.heightSpring.step(dt);

      const w = Math.max(20, right - left);
      const stretchRatio = (w - st.restWidth) / Math.max(1, st.restWidth);
      const scaleY = Math.max(0.86, Math.min(1.08, 1 - stretchRatio * 0.14));
      applyFrame(scaleY);

      if (
        !st.dragging &&
        st.leftSpring.settled() &&
        st.rightSpring.settled() &&
        st.topSpring.settled() &&
        st.heightSpring.settled()
      ) {
        st.leftSpring.snap(st.leftSpring.target);
        st.rightSpring.snap(st.rightSpring.target);
        st.topSpring.snap(st.topSpring.target);
        st.heightSpring.snap(st.heightSpring.target);
        applyFrame(1);
        st.rafId = 0;
        st.lastTs = 0;
        return;
      }
      st.rafId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (!st.rafId && !isReducedMotion()) {
        st.lastTs = 0;
        st.rafId = requestAnimationFrame(tick);
      }
    }

    function moveToActive(snapNow = false) {
      const metrics = getTrackMetrics(track);
      const cur = metrics.find((m) => m.btn.classList.contains("active")) || metrics[0];
      if (!cur) return;

      const newLeft = cur.left;
      const newRight = cur.left + cur.width;
      st.restWidth = cur.width;

      if (snapNow || isReducedMotion()) {
        st.leftSpring.snap(newLeft);
        st.rightSpring.snap(newRight);
        st.topSpring.snap(cur.top);
        st.heightSpring.snap(cur.height);
        applyFrame(1);
        return;
      }

      const movingRight = newLeft > st.leftSpring.value;
      st.leftSpring.setSpec(movingRight ? TRAIL_SPEC : LEAD_SPEC);
      st.rightSpring.setSpec(movingRight ? LEAD_SPEC : TRAIL_SPEC);
      st.leftSpring.target = newLeft;
      st.rightSpring.target = newRight;
      st.topSpring.target = cur.top;
      st.heightSpring.target = cur.height;
      startLoop();
    }

    // Hover magnetic tilt (±4.5px facing edge tug)
    track.addEventListener("pointerenter", (e) => {
      const btn = e.target.closest(".mode-tab");
      if (!btn || btn.classList.contains("active") || st.dragging || isReducedMotion()) return;
      const metrics = getTrackMetrics(track);
      const cur = metrics.find((m) => m.btn.classList.contains("active"));
      const hov = metrics.find((m) => m.btn === btn);
      if (!cur || !hov || Math.abs(cur.top - hov.top) >= 6) return;

      if (hov.left > cur.left) {
        st.rightSpring.setSpec(LEAD_SPEC);
        st.rightSpring.target = cur.left + cur.width + 4.5;
      } else {
        st.leftSpring.setSpec(LEAD_SPEC);
        st.leftSpring.target = cur.left - 4.5;
      }
      startLoop();
    }, true);

    track.addEventListener("pointerleave", (e) => {
      const btn = e.target.closest(".mode-tab");
      if (!btn || st.dragging) return;
      moveToActive(false);
    }, true);

    // Pointer drag kneading + asymptotic soft wall + Gaussian magnetic snap
    let dragInfo = null;
    track.addEventListener("pointerdown", (e) => {
      if (isReducedMotion() || e.button !== 0) return;
      const metrics = getTrackMetrics(track);
      const cur = metrics.find((m) => m.btn.classList.contains("active"));
      if (!cur) return;
      dragInfo = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startPillLeft: cur.left,
        startPillWidth: cur.width,
        active: false,
        metrics
      };
    });

    track.addEventListener("pointermove", (e) => {
      if (!dragInfo) return;
      const dx = e.clientX - dragInfo.startX;
      if (!dragInfo.active && Math.abs(dx) >= 6) {
        dragInfo.active = true;
        st.dragging = true;
        track.classList.add("dragging");
        try { track.setPointerCapture(dragInfo.pointerId); } catch {}
      }
      if (!dragInfo.active) return;

      const list = dragInfo.metrics;
      const minLeft = list[0].left;
      const maxLeft = list[list.length - 1].left + list[list.length - 1].width - dragInfo.startPillWidth;
      let rawLeft = dragInfo.startPillLeft + dx;

      if (rawLeft < minLeft) {
        const over = minLeft - rawLeft;
        rawLeft = minLeft - (8 * over) / (over + 44);
      } else if (rawLeft > maxLeft) {
        const over = rawLeft - maxLeft;
        rawLeft = maxLeft + (8 * over) / (over + 44);
      }

      let nearest = list[0];
      let minDist = Infinity;
      list.forEach((m) => {
        const d = Math.abs(rawLeft - m.left);
        if (d < minDist) { minDist = d; nearest = m; }
      });

      const pull = Math.exp(-(minDist * minDist) / (2 * 34 * 34)) * 0.62;
      const snappedLeft = rawLeft + (nearest.left - rawLeft) * pull;
      const targetW = dragInfo.startPillWidth + (nearest.width - dragInfo.startPillWidth) * 0.72;

      const movingRight = dx >= 0;
      st.leftSpring.setSpec(movingRight ? DRAG_TRAIL_SPEC : DRAG_LEAD_SPEC);
      st.rightSpring.setSpec(movingRight ? DRAG_LEAD_SPEC : DRAG_TRAIL_SPEC);
      st.leftSpring.target = snappedLeft;
      st.rightSpring.target = snappedLeft + targetW;
      st.topSpring.target = nearest.top;
      st.heightSpring.target = nearest.height;
      startLoop();
    });

    const endDrag = (e) => {
      if (!dragInfo) return;
      if (dragInfo.active) {
        const dx = e.clientX - dragInfo.startX;
        const rawLeft = dragInfo.startPillLeft + dx;
        let nearest = dragInfo.metrics[0];
        let minDist = Infinity;
        dragInfo.metrics.forEach((m) => {
          const d = Math.abs(rawLeft - m.left);
          if (d < minDist) { minDist = d; nearest = m; }
        });
        st.dragging = false;
        track.classList.remove("dragging");
        track.dataset.suppressClickUntil = String(Date.now() + 60);
        if (nearest && !nearest.btn.classList.contains("active")) {
          nearest.btn.click();
        } else {
          moveToActive(false);
        }
      }
      dragInfo = null;
    };
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);

    track.addEventListener("click", (e) => {
      const until = Number(track.dataset.suppressClickUntil || 0);
      if (Date.now() < until) {
        e.stopPropagation();
        e.preventDefault();
      }
    }, true);

    if (window.ResizeObserver) {
      new ResizeObserver(() => moveToActive(true)).observe(track);
    }
    st.moveToActive = moveToActive;
    moveToActive(true);
  }

  function updateLiquidPill(container) {
    if (!container) return;
    if (!trackStates.has(container)) {
      attachLiquidTrack(container);
    } else {
      trackStates.get(container).moveToActive(false);
    }
  }

  // Global Bouncy Button Feedback (Q 弹按压回弹)
  function installBouncyButtons() {
    let activeBtn = null;
    let currentAnim = null;

    document.addEventListener("pointerdown", (e) => {
      if (isReducedMotion() || e.button !== 0) return;
      const btn = e.target.closest("button");
      if (!btn || btn.disabled) return;
      if (btn.closest(".liquid-h-track.dragging") || btn.classList.contains("mode-tab")) return;

      activeBtn = btn;
      if (currentAnim) currentAnim.cancel();
      currentAnim = btn.animate(
        [{ transform: "scale(1)" }, { transform: "scale(0.92)" }],
        { duration: 90, easing: "cubic-bezier(0.2, 0, 0, 1)", fill: "forwards" }
      );
    }, true);

    const release = () => {
      if (!activeBtn) return;
      const btn = activeBtn;
      activeBtn = null;
      if (btn.closest(".liquid-h-track.dragging")) {
        if (currentAnim) currentAnim.cancel();
        return;
      }
      const rebound = SPRING_CACHE.bouncyRebound || { durationMs: 360, easing: "ease-out" };
      if (currentAnim) currentAnim.cancel();
      currentAnim = btn.animate(
        [{ transform: "scale(0.92)" }, { transform: "scale(1)" }],
        { duration: rebound.durationMs, easing: rebound.easing }
      );
    };
    document.addEventListener("pointerup", release, true);
    document.addEventListener("pointercancel", release, true);
  }

  // Staggered Entrance ([data-md3-enter]) with split transform + opacity
  function animateStaggeredEntrance(rootEl) {
    if (!rootEl || isReducedMotion()) return;
    const items = rootEl.querySelectorAll("[data-md3-enter]");
    const sp = SPRING_CACHE.defaultSpatial || { durationMs: 420, easing: "ease-out" };
    const ef = SPRING_CACHE.fastEffects || { durationMs: 160, easing: "ease-out" };

    items.forEach((el, idx) => {
      const delay = Math.min(idx * 40, 200);
      el.animate(
        [
          { transform: "translateY(14px) scale(0.97)" },
          { transform: "translateY(0) scale(1)" }
        ],
        { duration: sp.durationMs, easing: sp.easing, delay, fill: "backwards" }
      );
      el.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: Math.max(150, ef.durationMs), easing: "ease-out", delay, fill: "backwards" }
      );
    });
  }

  // Wavy SVG Progress Bar with smoothstep taper near 0%
  function renderWavyProgress(svgEl, ratio) {
    if (!svgEl) return;
    const w = 220;
    const h = 16;
    const cy = h / 2;
    const clamped = Math.max(0, Math.min(1, ratio));
    const activeLen = clamped * (w - 8) + 4;
    const u = Math.max(0, Math.min(1, (activeLen - 8) / 28));
    const effAmp = 3.0 * u * u * (3 - 2 * u);
    const freq = (2 * Math.PI) / 26;

    let d = `M 4 ${cy}`;
    for (let x = 4; x <= activeLen; x += 2) {
      const taper = Math.min(1, (activeLen - x) / 10);
      const y = cy + Math.sin((x - 4) * freq) * effAmp * Math.max(0, taper);
      d += ` L ${x.toFixed(1)} ${y.toFixed(2)}`;
    }
    svgEl.innerHTML = `
      <line x1="4" y1="${cy}" x2="${w - 4}" y2="${cy}" stroke="var(--md-sys-color-surface-container-highest)" stroke-width="4" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="var(--md-sys-color-primary)" stroke-width="4" stroke-linecap="round"/>
    `;
  }

  window.MD3Motion = {
    installMd3MotionTokens,
    updateLiquidPill,
    renderWavyProgress,
    animateStaggeredEntrance
  };

  installMd3MotionTokens();
  installBouncyButtons();
})();
