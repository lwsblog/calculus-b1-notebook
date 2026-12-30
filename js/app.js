(function () {
  const STORAGE_KEY = "calc_b1_md3_v2";
  const SYNC_CREDS_KEY = "calc_b1_sync_creds_v1";

  const ALL_UNITS = [
    ...(window.UNITS_PART1 || []),
    ...(window.UNITS_PART2 || []),
    ...(window.UNITS_PART3 || [])
  ];

  const defaultState = {
    mode: "units", // units | ppt30 | formulas | mistakes
    activeUnitId: "u1",
    unitSubtab: "lessons", // lessons | assess | practice
    practiceSubskillFilter: "all", // all | weak | <subskill>
    activePptId: "ppt-24",
    sidebarFilter: "all", // all | weak | todo
    theme: "light",
    seed: "mint",
    mastered: {},
    mistakes: {},
    mcqAnswers: {},
    assessments: {}, // { [unitId]: { submitted: true, score: 8, weakSubskills: [...] } }
    notes: {} // { [unitId or problemId]: "text" }
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function loadCreds() {
    try {
      const raw = localStorage.getItem(SYNC_CREDS_KEY);
      return raw ? JSON.parse(raw) : { gistId: "", token: "" };
    } catch {
      return { gistId: "", token: "" };
    }
  }

  function saveCreds(creds) {
    try {
      localStorage.setItem(SYNC_CREDS_KEY, JSON.stringify(creds));
    } catch {}
  }

  function getAllUnitProblems() {
    const out = [];
    ALL_UNITS.forEach((u) => {
      u.assessment.forEach((p) => out.push({ ...p, unitId: u.id, unitTitle: u.title, kind: "评估" }));
      u.practice.forEach((p) => out.push({ ...p, unitId: u.id, unitTitle: u.title, kind: "加练" }));
    });
    return out;
  }

  function getAllPptProblems() {
    return (window.PPT30_PROBLEMS || []).map((p) => ({ ...p, unitTitle: p.group, kind: "课堂例题" }));
  }

  function getAllProblems() {
    return [...getAllUnitProblems(), ...getAllPptProblems()];
  }

  // DOM refs
  const mainContent = document.getElementById("mainContent");
  const sidebar = document.getElementById("sidebar");
  const sidebarTitle = document.getElementById("sidebarTitle");
  const sidebarFilterWrap = document.getElementById("sidebarFilterWrap");
  const sidebarList = document.getElementById("sidebarList");
  const globalProgressText = document.getElementById("globalProgressText");
  const mistakeCountBadge = document.getElementById("mistakeCountBadge");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const modeTabsEl = document.getElementById("modeTabs");

  // Theme & Seed
  function applyAppearance() {
    document.documentElement.setAttribute("data-resolved-scheme", state.theme);
    document.documentElement.setAttribute("data-seed", state.seed);
    document.querySelectorAll(".seed-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.seed === state.seed);
    });
  }

  document.getElementById("themeToggle")?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyAppearance();
    saveState();
  });

  document.querySelectorAll(".seed-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      state.seed = dot.dataset.seed;
      applyAppearance();
      saveState();
    });
  });

  // Mobile Drawer
  function closeDrawer() {
    sidebar.classList.remove("open");
    drawerBackdrop.classList.remove("open");
  }
  document.getElementById("menuToggle")?.addEventListener("click", () => {
    sidebar.classList.add("open");
    drawerBackdrop.classList.add("open");
  });
  document.getElementById("closeSidebar")?.addEventListener("click", closeDrawer);
  drawerBackdrop?.addEventListener("click", closeDrawer);

  // Mode Tabs
  document.querySelectorAll(".mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      saveState();
      renderAll();
    });
  });

  document.getElementById("brandHome")?.addEventListener("click", (e) => {
    e.preventDefault();
    state.mode = "units";
    state.activeUnitId = "u1";
    state.unitSubtab = "lessons";
    saveState();
    renderAll();
  });

  // Filter chips
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.sidebarFilter = chip.dataset.filter;
      saveState();
      renderSidebar();
    });
  });

  // Scratchpad
  document.getElementById("openScratchBtn")?.addEventListener("click", () => window.Scratchpad?.open());
  document.getElementById("closeScratchBtn")?.addEventListener("click", () => window.Scratchpad?.close());

  // Sync Dialog
  const syncDialog = document.getElementById("syncDialog");
  const gistIdInput = document.getElementById("gistIdInput");
  const gistTokenInput = document.getElementById("gistTokenInput");
  const offlineCodeBox = document.getElementById("offlineCodeBox");
  const syncFeedback = document.getElementById("syncFeedback");

  document.getElementById("openSyncBtn")?.addEventListener("click", () => {
    const creds = loadCreds();
    gistIdInput.value = creds.gistId || "";
    gistTokenInput.value = creds.token || "";
    syncFeedback.textContent = "";
    syncDialog?.showModal();
  });
  document.getElementById("closeSyncBtn")?.addEventListener("click", () => syncDialog?.close());

  function mergeSyncedPayload(data) {
    state.mastered = { ...(state.mastered || {}), ...(data.mastered || {}) };
    state.mistakes = { ...(state.mistakes || {}), ...(data.mistakes || {}) };
    state.mcqAnswers = { ...(state.mcqAnswers || {}), ...(data.mcqAnswers || {}) };
    state.notes = { ...(state.notes || {}), ...(data.notes || {}) };
    state.assessments = { ...(state.assessments || {}), ...(data.assessments || {}) };
    saveState();
    renderAll();
  }

  document.getElementById("gistPushBtn")?.addEventListener("click", async () => {
    const token = gistTokenInput.value.trim();
    const gistId = gistIdInput.value.trim();
    syncFeedback.textContent = "正在上传到云端...";
    try {
      const newId = await window.CalcSync.pushToGist({ token, gistId, state });
      gistIdInput.value = newId;
      saveCreds({ token, gistId: newId });
      syncFeedback.textContent = `上传成功！你的身份码为：${newId}（已在本地记住）`;
    } catch (err) {
      syncFeedback.textContent = err.message;
    }
  });

  document.getElementById("gistPullBtn")?.addEventListener("click", async () => {
    const token = gistTokenInput.value.trim();
    const gistId = gistIdInput.value.trim();
    syncFeedback.textContent = "正在从云端拉取...";
    try {
      const data = await window.CalcSync.pullFromGist({ token, gistId });
      saveCreds({ token, gistId });
      mergeSyncedPayload(data);
      syncFeedback.textContent = "拉取并合并进度成功！";
    } catch (err) {
      syncFeedback.textContent = err.message;
    }
  });

  document.getElementById("genOfflineBtn")?.addEventListener("click", async () => {
    const code = window.CalcSync.encodeSyncCode(state);
    offlineCodeBox.value = code;
    try {
      await navigator.clipboard.writeText(code);
      syncFeedback.textContent = "已生成同步码并复制到剪贴板，发给平板粘贴导入即可！";
    } catch {
      syncFeedback.textContent = "已生成同步码，请手动全选复制。";
    }
  });

  document.getElementById("importOfflineBtn")?.addEventListener("click", () => {
    try {
      const data = window.CalcSync.decodeSyncCode(offlineCodeBox.value);
      mergeSyncedPayload(data);
      syncFeedback.textContent = "离线同步码导入成功！全部做题进度与笔记已恢复。";
    } catch (err) {
      syncFeedback.textContent = err.message;
    }
  });

  // Counters & Motion
  function updateCounters() {
    const all = getAllProblems();
    const doneCount = all.filter((p) => state.mastered[p.id]).length;
    globalProgressText.textContent = `${doneCount} / ${all.length}`;
    window.MD3Motion?.renderWavyProgress(document.getElementById("wavyProgressSvg"), all.length ? doneCount / all.length : 0);

    const mCount = Object.keys(state.mistakes).filter((id) => state.mistakes[id]).length;
    mistakeCountBadge.textContent = mCount;
  }

  function renderModeTabs() {
    document.querySelectorAll(".mode-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });
    requestAnimationFrame(() => window.MD3Motion?.updateLiquidPill(modeTabsEl));
  }

  function renderSidebar() {
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.filter === state.sidebarFilter);
    });
    sidebarList.innerHTML = "";

    if (state.mode === "units") {
      sidebarTitle.textContent = "10 个核心单元（300题）";
      sidebarFilterWrap.style.display = "flex";
      ALL_UNITS.forEach((u) => {
        const unitProbs = [...u.assessment, ...u.practice];
        const done = unitProbs.filter((p) => state.mastered[p.id]).length;
        const assess = state.assessments[u.id];
        const hasWeak = assess && assess.weakSubskills && assess.weakSubskills.length > 0;

        if (state.sidebarFilter === "weak" && !hasWeak) return;
        if (state.sidebarFilter === "todo" && done === unitProbs.length) return;

        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.className = `nav-item-btn ${state.activeUnitId === u.id ? "active" : ""}`;
        btn.innerHTML = `
          <span>${u.title}</span>
          <span class="nav-pill-stat tabular">${done}/${unitProbs.length}</span>
        `;
        btn.addEventListener("click", () => {
          state.activeUnitId = u.id;
          state.practiceSubskillFilter = "all";
          saveState();
          renderAll();
          closeDrawer();
        });
        li.appendChild(btn);
        sidebarList.appendChild(li);
      });
    } else if (state.mode === "ppt30") {
      sidebarTitle.textContent = "30 道课堂例题";
      sidebarFilterWrap.style.display = "none";
      (window.PPT30_PROBLEMS || []).forEach((p) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.className = `nav-item-btn ${state.activePptId === p.id ? "active" : ""}`;
        btn.innerHTML = `<span>${p.title}</span><span class="nav-pill-stat">${state.mastered[p.id] ? "✓" : ""}</span>`;
        btn.addEventListener("click", () => {
          state.activePptId = p.id;
          saveState();
          renderAll();
          closeDrawer();
        });
        li.appendChild(btn);
        sidebarList.appendChild(li);
      });
    } else if (state.mode === "formulas") {
      sidebarTitle.textContent = "口袋公式目录";
      sidebarFilterWrap.style.display = "none";
      (window.FORMULA_SECTIONS || []).forEach((sec, idx) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.className = "nav-item-btn";
        btn.innerHTML = `<span>${sec.title}</span>`;
        btn.addEventListener("click", () => {
          document.getElementById(`formula-sec-${idx}`)?.scrollIntoView({ behavior: "smooth" });
          closeDrawer();
        });
        li.appendChild(btn);
        sidebarList.appendChild(li);
      });
    } else {
      sidebarTitle.textContent = "错题本清单";
      sidebarFilterWrap.style.display = "none";
      const mList = getAllProblems().filter((p) => state.mistakes[p.id]);
      if (mList.length === 0) {
        sidebarList.innerHTML = `<li style="padding:10px;font-size:13px;color:var(--md-sys-color-on-surface-variant);">暂无错题，保持加油！</li>`;
      } else {
        mList.forEach((p) => {
          const li = document.createElement("li");
          const btn = document.createElement("button");
          btn.className = "nav-item-btn";
          btn.innerHTML = `<span>${p.title || p.stem.slice(0, 22)}</span><span class="nav-pill-stat">${p.subskill || p.kind}</span>`;
          btn.addEventListener("click", () => {
            document.getElementById(`prob-${p.id}`)?.scrollIntoView({ behavior: "smooth" });
            closeDrawer();
          });
          li.appendChild(btn);
          sidebarList.appendChild(li);
        });
      }
    }
  }

  function renderNoteWidget(targetId, placeholder) {
    const val = state.notes[targetId] || "";
    const hasNote = val.trim().length > 0;
    return `
      <div class="note-box ${hasNote ? "open" : ""}" id="note-box-${targetId}">
        <textarea class="md3-textarea" rows="2" data-note-id="${targetId}" placeholder="${placeholder}">${val}</textarea>
      </div>
    `;
  }

  function renderProblemCard(p, options = {}) {
    const isDone = !!state.mastered[p.id];
    const isMistake = !!state.mistakes[p.id];
    const isWeak = !!options.isWeak;
    const solHtml = Array.isArray(p.sol) ? p.sol.map((l) => `<div style="margin-bottom:6px;">${l}</div>`).join("") : p.sol;

    return `
      <article class="problem-card ${isWeak ? "weak-highlight" : ""}" id="prob-${p.id}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
          <div>
            <div class="badge-row">
              ${p.badge ? `<span class="md3-badge primary">${p.badge}</span>` : ""}
              ${p.subskill ? `<span class="md3-badge">${p.subskill}</span>` : ""}
              ${isWeak ? `<span class="md3-badge warn">薄弱考点推荐加练</span>` : ""}
            </div>
            <h3 style="margin:0;font-size:17px;">${p.title || "真题/加练"}</h3>
          </div>
          <div class="btn-row">
            <button class="md3-btn ${isDone ? "filled" : "tonal"}" data-toggle-done="${p.id}">
              ${isDone ? "✓ 已掌握" : "标记已掌握"}
            </button>
            <button class="md3-btn ${isMistake ? "danger-tonal" : "outlined"}" data-toggle-mistake="${p.id}">
              ${isMistake ? "★ 错题本" : "加错题"}
            </button>
          </div>
        </div>

        <div class="problem-stem">${p.stem}</div>

        <div class="btn-row">
          ${p.hint ? `<button class="md3-btn tonal" data-toggle-panel="hint-${p.id}">破题思路</button>` : ""}
          <button class="md3-btn filled" data-toggle-panel="sol-${p.id}">完整解答</button>
          <button class="md3-btn outlined" data-toggle-note="${p.id}">写笔记</button>
        </div>

        ${p.hint ? `<div class="disclosure-panel" id="hint-${p.id}"><strong>破题思路：</strong>${p.hint}</div>` : ""}
        <div class="disclosure-panel" id="sol-${p.id}">
          <strong>解析：</strong>
          <div style="margin-top:6px;">${solHtml}</div>
          ${p.warn ? `<div class="pitfall-box">易错提醒：${p.warn}</div>` : ""}
        </div>

        ${renderNoteWidget(p.id, "在这里写下你的解题心得、卡壳点或易错步骤（自动保存并可跨端同步）...")}
      </article>
    `;
  }

  function renderMain() {
    if (state.mode === "units") {
      const unit = ALL_UNITS.find((u) => u.id === state.activeUnitId) || ALL_UNITS[0];
      const assessRecord = state.assessments[unit.id];
      const weakSet = new Set((assessRecord && assessRecord.weakSubskills) || []);

      let bodyHtml = "";

      if (state.unitSubtab === "lessons") {
        bodyHtml = unit.lessons.map((les) => `
          <section class="lesson-card">
            <h3>${les.title}</h3>
            <div>${les.body}</div>
            ${les.examples.map((ex) => `
              <div class="example-box">
                <div style="font-weight:700;margin-bottom:4px;">${ex.stem}</div>
                <div style="font-size:14.5px;">${ex.steps}</div>
              </div>
            `).join("")}
            ${les.pitfall ? `<div class="pitfall-box"><strong>易错陷阱：</strong>${les.pitfall}</div>` : ""}
          </section>
        `).join("") + `
          <section class="md3-card">
            <h3 style="margin:0 0 8px;">本单元个人笔记本</h3>
            <textarea class="md3-textarea" rows="3" data-note-id="unit-${unit.id}" placeholder="记录本单元的核心公式、自己总结的规律或老师补充内容...">${state.notes[`unit-${unit.id}`] || ""}</textarea>
          </section>
        `;
      } else if (state.unitSubtab === "assess") {
        const isSubmitted = !!(assessRecord && assessRecord.submitted);
        let reportHtml = "";
        if (isSubmitted) {
          const statsHtml = unit.subskills.map((sk) => {
            const items = unit.assessment.filter((q) => q.subskill === sk);
            const right = items.filter((q) => state.mcqAnswers[q.id] === q.answerIndex).length;
            const pct = items.length ? Math.round((right / items.length) * 100) : 100;
            const isW = weakSet.has(sk);
            return `
              <div class="subskill-bar-card">
                <div style="font-weight:700;font-size:14px;">${sk}</div>
                <div class="tabular" style="font-size:13px;margin:4px 0;">正确率：${right}/${items.length} (${pct}%)</div>
                <span class="md3-badge ${isW ? "warn" : "primary"}">${isW ? "薄弱 · 建议加练" : "已达标"}</span>
              </div>
            `;
          }).join("");

          reportHtml = `
            <div class="diag-report">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                <div>
                  <h2 style="margin:0;font-size:19px;">本单元评估得分：${assessRecord.score} / ${unit.assessment.length}</h2>
                  <p style="margin:4px 0 0;font-size:14px;">${weakSet.size > 0 ? `系统检测到 ${weakSet.size} 个薄弱考点：${[...weakSet].join("、")}，已为你标记对应加练题！` : "全部考点达标！可自由选择加练拔高。"}</p>
                </div>
                <div class="btn-row">
                  ${weakSet.size > 0 ? `<button class="md3-btn filled" id="goWeakPracticeBtn">前往薄弱点定向加练 →</button>` : ""}
                  <button class="md3-btn outlined" id="resetAssessBtn">重测本单元</button>
                </div>
              </div>
              <div class="subskill-bars">${statsHtml}</div>
            </div>
          `;
        }

        const qsHtml = unit.assessment.map((q, idx) => {
          const chosen = state.mcqAnswers[q.id];
          return `
            <article class="problem-card">
              <div class="badge-row">
                <span class="md3-badge primary">评估第 ${idx + 1} 题</span>
                <span class="md3-badge">${q.subskill}</span>
              </div>
              <div class="problem-stem">${q.stem}</div>
              <div class="mcq-options">
                ${q.options.map((opt, oIdx) => {
                  let cls = "mcq-opt";
                  if (isSubmitted) {
                    if (oIdx === q.answerIndex) cls += " correct";
                    else if (oIdx === chosen) cls += " wrong";
                  } else if (oIdx === chosen) {
                    cls += " selected";
                  }
                  return `<button class="${cls}" data-assess-q="${q.id}" data-opt-idx="${oIdx}">${opt}</button>`;
                }).join("")}
              </div>
              ${isSubmitted ? `<div class="disclosure-panel open"><strong>解析：</strong>${q.sol}</div>` : ""}
            </article>
          `;
        }).join("");

        bodyHtml = `
          ${reportHtml}
          ${qsHtml}
          <div style="display:flex;justify-content:center;padding:8px 0;">
            <button class="md3-btn filled" style="padding:12px 28px;font-size:15px;" id="submitAssessBtn">
              ${isSubmitted ? "重新评分并更新薄弱点诊断" : "提交 10 题评估，生成薄弱点诊断"}
            </button>
          </div>
        `;
      } else {
        // Practice tab (20 problems + subskill filter + weak recommendation)
        let list = unit.practice;
        if (state.practiceSubskillFilter === "weak") {
          list = list.filter((p) => weakSet.has(p.subskill));
        } else if (state.practiceSubskillFilter !== "all") {
          list = list.filter((p) => p.subskill === state.practiceSubskillFilter);
        }

        const filterPills = `
          <div class="md3-card" style="padding:16px 22px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <strong>题型加练筛选（本单元共 ${unit.practice.length} 题）：</strong>
              <div class="btn-row">
                <button class="filter-chip ${state.practiceSubskillFilter === "all" ? "active" : ""}" data-pfilter="all">全部 (${unit.practice.length})</button>
                ${weakSet.size > 0 ? `<button class="filter-chip ${state.practiceSubskillFilter === "weak" ? "active" : ""}" data-pfilter="weak">仅看薄弱点</button>` : ""}
                ${unit.subskills.map((sk) => `
                  <button class="filter-chip ${state.practiceSubskillFilter === sk ? "active" : ""}" data-pfilter="${sk}">${sk}</button>
                `).join("")}
              </div>
            </div>
          </div>
        `;

        bodyHtml = filterPills + (list.length ? list.map((p) => renderProblemCard(p, { isWeak: weakSet.has(p.subskill) })).join("") : `<div class="md3-card">当前筛选下没有题目，切换“全部”试试。</div>`);
      }

      mainContent.innerHTML = `
        <section class="md3-card">
          <div class="badge-row">
            <span class="md3-badge primary">Unit ${unit.num} / 10</span>
            <span class="md3-badge">含 10 题评估 + 20 题加练</span>
          </div>
          <h1 style="margin:0 0 6px;font-size:24px;">${unit.title}</h1>
          <p style="margin:0;color:var(--md-sys-color-on-surface-variant);">${unit.subtitle}</p>
          <div class="md3-subtabs">
            <button class="subtab-btn ${state.unitSubtab === "lessons" ? "active" : ""}" data-subtab="lessons">1. 知识点精讲与例题</button>
            <button class="subtab-btn ${state.unitSubtab === "assess" ? "active" : ""}" data-subtab="assess">2. 10题能力评估</button>
            <button class="subtab-btn ${state.unitSubtab === "practice" ? "active" : ""}" data-subtab="practice">3. 题库加练（20题）</button>
          </div>
        </section>
        ${bodyHtml}
      `;
    } else if (state.mode === "ppt30") {
      const list = window.PPT30_PROBLEMS || [];
      const idx = Math.max(0, list.findIndex((p) => p.id === state.activePptId));
      const p = list[idx];
      mainContent.innerHTML = `
        <section class="md3-card" style="padding:18px 24px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div><strong>课堂 30 道经典例题</strong> <span style="color:var(--md-sys-color-on-surface-variant);font-size:14px;">（按先不定积分、后定积分重排）</span></div>
            <span class="md3-badge primary tabular">${idx + 1} / ${list.length}</span>
          </div>
        </section>
        ${p ? renderProblemCard(p) : ""}
      `;
    } else if (state.mode === "formulas") {
      mainContent.innerHTML = `
        <section class="md3-card">
          <h1 style="margin:0 0 6px;font-size:24px;">口袋公式速查表</h1>
          <p style="margin:0;color:var(--md-sys-color-on-surface-variant);">考前高频必背公式汇总。</p>
        </section>
        <div class="formula-grid">
          ${(window.FORMULA_SECTIONS || []).map((sec, i) => `
            <section class="formula-card" id="formula-sec-${i}">
              <h3>${sec.title}</h3>
              ${sec.items.map((it) => `<div class="formula-item">${it}</div>`).join("")}
            </section>
          `).join("")}
        </div>
      `;
    } else {
      const mList = getAllProblems().filter((p) => state.mistakes[p.id]);
      mainContent.innerHTML = mList.length
        ? `<section class="md3-card"><h1 style="margin:0;font-size:22px;">我的错题本（共 ${mList.length} 题）</h1></section>` + mList.map((p) => renderProblemCard(p)).join("")
        : `<section class="md3-card" style="text-align:center;padding:48px;"><h2>错题本暂无题目</h2><p>在评估错题或点击“加错题”后会自动归集到这里。</p></section>`;
    }

    bindMainEvents();
    mainContent.querySelectorAll(".md3-card, .lesson-card, .problem-card, .formula-card").forEach((el) => {
      el.setAttribute("data-md3-enter", "");
    });
    window.MD3Motion?.animateStaggeredEntrance(mainContent);
    renderMath();
  }

  function bindMainEvents() {
    mainContent.querySelectorAll("[data-subtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.unitSubtab = btn.dataset.subtab;
        saveState();
        renderAll();
      });
    });

    mainContent.querySelectorAll("[data-pfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.practiceSubskillFilter = btn.dataset.pfilter;
        saveState();
        renderAll();
      });
    });

    mainContent.querySelectorAll("[data-assess-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mcqAnswers[btn.dataset.assessQ] = Number(btn.dataset.optIdx);
        saveState();
        renderMain();
      });
    });

    document.getElementById("submitAssessBtn")?.addEventListener("click", () => {
      const unit = ALL_UNITS.find((u) => u.id === state.activeUnitId);
      if (!unit) return;
      let score = 0;
      const weakSet = new Set();

      unit.assessment.forEach((q) => {
        const chosen = state.mcqAnswers[q.id];
        if (chosen === q.answerIndex) {
          score++;
          state.mastered[q.id] = true;
        } else {
          weakSet.add(q.subskill);
          state.mistakes[q.id] = true;
        }
      });

      state.assessments[unit.id] = {
        submitted: true,
        score,
        weakSubskills: [...weakSet]
      };
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("resetAssessBtn")?.addEventListener("click", () => {
      const unit = ALL_UNITS.find((u) => u.id === state.activeUnitId);
      if (!unit) return;
      unit.assessment.forEach((q) => delete state.mcqAnswers[q.id]);
      delete state.assessments[unit.id];
      saveState();
      renderAll();
    });

    document.getElementById("goWeakPracticeBtn")?.addEventListener("click", () => {
      state.unitSubtab = "practice";
      state.practiceSubskillFilter = "weak";
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    mainContent.querySelectorAll("[data-toggle-panel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.dataset.togglePanel)?.classList.toggle("open");
      });
    });

    mainContent.querySelectorAll("[data-toggle-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(`note-box-${btn.dataset.toggleNote}`)?.classList.toggle("open");
      });
    });

    mainContent.querySelectorAll("[data-note-id]").forEach((ta) => {
      ta.addEventListener("input", () => {
        state.notes[ta.dataset.noteId] = ta.value;
        saveState();
      });
    });

    mainContent.querySelectorAll("[data-toggle-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleDone;
        if (state.mastered[id]) delete state.mastered[id];
        else state.mastered[id] = true;
        saveState();
        renderAll();
      });
    });

    mainContent.querySelectorAll("[data-toggle-mistake]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleMistake;
        if (state.mistakes[id]) delete state.mistakes[id];
        else state.mistakes[id] = true;
        saveState();
        renderAll();
      });
    });
  }

  function renderMath() {
    if (window.renderMathInElement) {
      window.renderMathInElement(mainContent, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }
  window.CalcAppRenderMath = renderMath;

  function renderAll() {
    applyAppearance();
    renderModeTabs();
    updateCounters();
    renderSidebar();
    renderMain();
  }

  window.Scratchpad?.init();
  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", renderAll);
  } else {
    renderAll();
  }
  window.addEventListener("resize", () => window.MD3Motion?.updateLiquidPill(modeTabsEl));
  window.addEventListener("load", renderMath);
})();
