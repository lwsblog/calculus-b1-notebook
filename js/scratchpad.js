// Tablet-friendly Canvas Scratchpad (Pointer Events: Touch / Apple Pencil / Mouse)
(function () {
  let canvas, ctx;
  let drawing = false;
  let tool = "pen"; // pen | eraser
  let penColor = "#15803d";
  let lastX = 0, lastY = 0;

  function resizeCanvas() {
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const prev = canvas.width > 0 ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.max(260, Math.floor(rect.height * dpr));
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (prev) {
      try { ctx.putImageData(prev, 0, 0); } catch {}
    }
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function initScratchpad() {
    canvas = document.getElementById("scratchCanvas");
    if (!canvas) return;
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
        ctx.lineWidth = 22;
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

    window.addEventListener("resize", () => {
      if (document.getElementById("scratchDrawer")?.classList.contains("open")) {
        resizeCanvas();
      }
    });
  }

  function updateToolBtns() {
    document.getElementById("scratchPenBtn")?.classList.toggle("active", tool === "pen");
    document.getElementById("scratchEraserBtn")?.classList.toggle("active", tool === "eraser");
  }

  window.Scratchpad = {
    init: initScratchpad,
    open: () => {
      document.getElementById("scratchDrawer")?.classList.add("open");
      setTimeout(resizeCanvas, 50);
    },
    close: () => {
      document.getElementById("scratchDrawer")?.classList.remove("open");
    }
  };
})();
