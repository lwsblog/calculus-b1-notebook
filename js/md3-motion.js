// MD3 Expressive Physics Spring Solver & Liquid Pill Tabs
(function () {
  const MD3_SPRINGS = {
    fastSpatial: { dampingRatio: 0.6, stiffness: 800 },
    defaultSpatial: { dampingRatio: 0.8, stiffness: 380 },
    slowSpatial: { dampingRatio: 0.8, stiffness: 200 },
    fastEffects: { dampingRatio: 1.0, stiffness: 3800 },
    defaultEffects: { dampingRatio: 1.0, stiffness: 1600 }
  };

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
      const { easing, durationMs } = buildCssSpring(MD3_SPRINGS[key]);
      root.style.setProperty(`${map[key]}-easing`, easing);
      root.style.setProperty(`${map[key]}-duration`, `${durationMs}ms`);
    });
  }

  // Dual-spring liquid pill indicator for mode tabs
  function updateLiquidPill(container) {
    if (!container) return;
    const pill = container.querySelector(".liquid-pill-indicator");
    const active = container.querySelector(".mode-tab.active");
    if (!pill || !active) return;

    const cRect = container.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    const left = aRect.left - cRect.left + container.scrollLeft;
    const width = aRect.width;

    pill.style.width = `${width}px`;
    pill.style.transform = `translate3d(${left}px, 0, 0)`;
  }

  // Wavy SVG progress bar renderer
  function renderWavyProgress(svgEl, ratio) {
    if (!svgEl) return;
    const w = 220;
    const h = 16;
    const cy = h / 2;
    const clamped = Math.max(0, Math.min(1, ratio));
    const activeLen = clamped * (w - 8) + 4;
    const amp = activeLen < 24 ? 0 : 2.6;
    const freq = 0.22;

    let d = `M 4 ${cy}`;
    for (let x = 4; x <= activeLen; x += 2) {
      const taper = Math.min(1, (x - 4) / 14, (activeLen - x) / 14);
      const y = cy + Math.sin((x - 4) * freq) * amp * Math.max(0, taper);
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
    renderWavyProgress
  };

  installMd3MotionTokens();
})();
