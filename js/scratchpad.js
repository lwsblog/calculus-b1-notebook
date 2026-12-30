// Tablet-friendly Canvas Scratchpad (Draggable, Resizable, Maximize, Touch/Pencil/Mouse)
(function () {
  let drawer, canvas, ctx;
  let drawing = false;
  let tool = "pen";
  let penColor = "#146c2e";
  let lastX = 0, lastY = 0;

  function resizeCanvas() {
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.floor(rect.width * dpr);
    const targetH = Math.floor(rect.height * dpr);
    if (canvas.width === targetW && canvas.height === targetH) return;

    let snapshot = null;
    if (canvas.width > 0 && canvas.height > 0) {
      snapshot = document.createElement("canvas");
      snapshot.width = canvas.width;
      snapshot.height = canvas.height;
      snapshot.getContext("2d").drawImage(canvas, 0, 0);
    }

    canvas.width = targetW;
    canvas.height = targetH;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (snapshot) {
      ctx.drawImage(snapshot, 0, 0, snapshot.width / dpr, snapshot.height / dpr);
    }
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function initDragAndResize() {
    const dragHandle = document.getElementById("scratchDragHandle");
    const resizeHandle = document.getElementById("scratchResizeHandle");
    const maxBtn = document.getElementById("scratchMaxBtn");

    if (dragHandle && drawer) {
      let dragging = false;
      let startX = 0, startY = 0, origLeft = 0, origTop = 0;

      dragHandle.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button") || drawer.classList.contains("maximized")) return;
        e.preventDefault();
        dragHandle.setPointerCapture(e.pointerId);
        dragging = true;
        const rect = drawer.getBoundingClientRect();
        drawer.style.left = `${rect.left}px`;
        drawer.style.top = `${rect.top}px`;
        drawer.style.right = "auto";
        drawer.style.bottom = "auto";
        origLeft = rect.left;
        origTop = rect.top;
        startX = e.clientX;
        startY = e.clientY;
      });

      dragHandle.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const maxLeft = Math.max(0, window.innerWidth - drawer.offsetWidth);
        const maxTop = Math.max(0, window.innerHeight - drawer.offsetHeight);
        drawer.style.left = `${Math.max(0, Math.min(maxLeft, origLeft + dx))}px`;
        drawer.style.top = `${Math.max(0, Math.min(maxTop, origTop + dy))}px`;
      });

      const stopDrag = () => { dragging = false; };
      dragHandle.addEventListener("pointerup", stopDrag);
      dragHandle.addEventListener("pointercancel", stopDrag);
    }

    if (resizeHandle && drawer) {
      let resizing = false;
      let startX = 0, startY = 0, origW = 0, origH = 0;

      resizeHandle.addEventListener("pointerdown", (e) => {
        if (drawer.classList.contains("maximized")) return;
        e.preventDefault();
        e.stopPropagation();
        resizeHandle.setPointerCapture(e.pointerId);
        resizing = true;
        const rect = drawer.getBoundingClientRect();
        drawer.style.left = `${rect.left}px`;
        drawer.style.top = `${rect.top}px`;
        drawer.style.right = "auto";
        drawer.style.bottom = "auto";
        origW = rect.width;
        origH = rect.height;
        startX = e.clientX;
        startY = e.clientY;
      });

      resizeHandle.addEventListener("pointermove", (e) => {
        if (!resizing) return;
        const newW = Math.max(300, Math.min(window.innerWidth - 16, origW + (e.clientX - startX)));
        const newH = Math.max(260, Math.min(window.innerHeight - 16, origH + (e.clientY - startY)));
        drawer.style.width = `${newW}px`;
        drawer.style.height = `${newH}px`;
        resizeCanvas();
      });

      const stopResize = () => { resizing = false; };
      resizeHandle.addEventListener("pointerup", stopResize);
      resizeHandle.addEventListener("pointercancel", stopResize);
    }

    if (maxBtn && drawer) {
      maxBtn.addEventListener("click", () => {
        const isMax = drawer.classList.toggle("maximized");
        maxBtn.textContent = isMax ? "还原" : "全屏";
        setTimeout(resizeCanvas, 30);
      });
    }
  }

  function initScratchpad() {
    drawer = document.getElementById("scratchDrawer");
    canvas = document.getElementById("scratchCanvas");
    if (!canvas || !drawer) return;
    ctx = canvas.getContext("2d");

    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      const p = getPos(e);
      lastX = p.x;
      lastY = p.y;
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      e.preventDefault();
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(p.x, p.y);
      if (tool === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 24;
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = penColor;
        ctx.lineWidth = e.pointerType === "pen" ? Math.max(1.5, (e.pressure || 0.5) * 4) : 2.5;
      }
      ctx.stroke();
      lastX = p.x;
      lastY = p.y;
    });

    const stop = () => { drawing = false; };
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);

    document.getElementById("scratchPenBtn")?.addEventListener("click", () => {
      tool = "pen";
      updateToolBtns();
    });
    document.getElementById("scratchEraserBtn")?.addEventListener("click", () => {
      tool = "eraser";
      updateToolBtns();
    });
    document.getElementById("scratchClearBtn")?.addEventListener("click", () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });
    document.querySelectorAll("[data-pen-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        penColor = btn.dataset.penColor;
        tool = "pen";
        updateToolBtns();
      });
    });

    initDragAndResize();

    if (window.ResizeObserver && canvas.parentElement) {
      new ResizeObserver(() => {
        if (drawer.classList.contains("open")) resizeCanvas();
      }).observe(canvas.parentElement);
    }
    window.addEventListener("resize", () => {
      if (drawer.classList.contains("open")) resizeCanvas();
    });
  }

  function updateToolBtns() {
    document.getElementById("scratchPenBtn")?.classList.toggle("active", tool === "pen");
    document.getElementById("scratchEraserBtn")?.classList.toggle("active", tool === "eraser");
  }

  window.Scratchpad = {
    init: initScratchpad,
    open: () => {
      drawer?.classList.add("open");
      setTimeout(resizeCanvas, 50);
    },
    close: () => {
      drawer?.classList.remove("open");
    }
  };
})();
