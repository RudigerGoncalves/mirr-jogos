function computeBoardDimensions() {
  const panelW = el.boardStage.parentElement.clientWidth - 28;
  const maxW = Math.max(280, Math.min(820, panelW));
  const maxH = Math.max(260, window.innerHeight - 210);
  const ratio = state.img.naturalWidth / state.img.naturalHeight || 4 / 3;

  let w = maxW;
  let h = w / ratio;
  if (h > maxH) {
    h = maxH;
    w = h * ratio;
  }
  state.boardW = Math.round(w);
  state.boardH = Math.round(h);
  state.cellW = state.boardW / state.cols;
  state.cellH = state.boardH / state.rows;
  state.tabSize = Math.round(Math.min(state.cellW, state.cellH) * 0.22);

  el.boardStage.style.width = state.boardW + "px";
  el.boardStage.style.height = state.boardH + "px";

  const dpr = window.devicePixelRatio || 1;
  for (const c of [el.gridCanvas, el.guideCanvas, el.previewCanvas]) {
    c.width = Math.round(state.boardW * dpr);
    c.height = Math.round(state.boardH * dpr);
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
}

function generateEdges() {
  const r = state.rows, c = state.cols;
  const grid = Array.from({ length: r }, () =>
    Array.from({ length: c }, () => [0, 0, 0, 0])
  );
  for (let row = 0; row < r; row++) {
    for (let col = 0; col < c; col++) {
      if (row > 0) grid[row][col][0] = -grid[row - 1][col][2];
      if (col < c - 1) grid[row][col][1] = Math.random() < 0.5 ? 1 : -1;
      if (row < r - 1) grid[row][col][2] = Math.random() < 0.5 ? 1 : -1;
      if (col > 0) grid[row][col][3] = -grid[row][col - 1][1];
    }
  }
  state.edges = grid;
}

// Traçado clássico com pinos e fendas em cada lado
function tracePiecePath(ctx, x, y, w, h, edges, pad) {
  const [top, right, bottom, left] = edges;
  const t = pad; // profundidade do encaixe

  ctx.beginPath();
  ctx.moveTo(x, y);

  // Topo
  if (top === 0) {
    ctx.lineTo(x + w, y);
  } else {
    const s = top;
    ctx.lineTo(x + w * 0.35, y);
    ctx.bezierCurveTo(x + w * 0.38, y - s * t * 0.4, x + w * 0.32, y - s * t, x + w * 0.5, y - s * t);
    ctx.bezierCurveTo(x + w * 0.68, y - s * t, x + w * 0.62, y - s * t * 0.4, x + w * 0.65, y);
    ctx.lineTo(x + w, y);
  }

  // Direita
  if (right === 0) {
    ctx.lineTo(x + w, y + h);
  } else {
    const s = right;
    ctx.lineTo(x + w, y + h * 0.35);
    ctx.bezierCurveTo(x + w + s * t * 0.4, y + h * 0.38, x + w + s * t, y + h * 0.32, x + w + s * t, y + h * 0.5);
    ctx.bezierCurveTo(x + w + s * t, y + h * 0.68, x + w + s * t * 0.4, y + h * 0.62, x + w, y + h * 0.65);
    ctx.lineTo(x + w, y + h);
  }

  // Baixo
  if (bottom === 0) {
    ctx.lineTo(x, y + h);
  } else {
    const s = bottom;
    ctx.lineTo(x + w * 0.65, y + h);
    ctx.bezierCurveTo(x + w * 0.62, y + h + s * t * 0.4, x + w * 0.68, y + h + s * t, x + w * 0.5, y + h + s * t);
    ctx.bezierCurveTo(x + w * 0.32, y + h + s * t, x + w * 0.38, y + h + s * t * 0.4, x + w * 0.35, y + h);
    ctx.lineTo(x, y + h);
  }

  // Esquerda
  if (left === 0) {
    ctx.lineTo(x, y);
  } else {
    const s = left;
    ctx.lineTo(x, y + h * 0.65);
    ctx.bezierCurveTo(x - s * t * 0.4, y + h * 0.62, x - s * t, y + h * 0.68, x - s * t, y + h * 0.5);
    ctx.bezierCurveTo(x - s * t, y + h * 0.32, x - s * t * 0.4, y + h * 0.38, x, y + h * 0.35);
    ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawBackgroundLayers() {
  const gCtx = el.gridCanvas.getContext("2d");
  gCtx.clearRect(0, 0, state.boardW, state.boardH);
  gCtx.strokeStyle = "rgba(47, 93, 80, 0.28)";
  gCtx.lineWidth = 1;
  gCtx.setLineDash([6, 6]);
  for (let r = 1; r < state.rows; r++) {
    const y = r * state.cellH;
    gCtx.beginPath(); gCtx.moveTo(0, y); gCtx.lineTo(state.boardW, y); gCtx.stroke();
  }
  for (let c = 1; c < state.cols; c++) {
    const x = c * state.cellW;
    gCtx.beginPath(); gCtx.moveTo(x, 0); gCtx.lineTo(x, state.boardH); gCtx.stroke();
  }

  const guCtx = el.guideCanvas.getContext("2d");
  guCtx.clearRect(0, 0, state.boardW, state.boardH);
  guCtx.drawImage(state.img, 0, 0, state.boardW, state.boardH);

  const pCtx = el.previewCanvas.getContext("2d");
  pCtx.clearRect(0, 0, state.boardW, state.boardH);
  pCtx.drawImage(state.img, 0, 0, state.boardW, state.boardH);
}

function showPreview(ms = 2000) {
  el.previewCanvas.classList.add("visible");
  clearTimeout(showPreview._t);
  showPreview._t = setTimeout(() => {
    el.previewCanvas.classList.remove("visible");
  }, ms);
}
