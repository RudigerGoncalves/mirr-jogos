function buildPieces() {
  // Remove peças antigas no tabuleiro
  el.boardStage.querySelectorAll(".piece-el").forEach(n => n.remove());
  state.pieces = [];
  state.lockedCount = 0;

  const pad = state.tabSize;
  const scaleX = state.img.naturalWidth / state.boardW;
  const scaleY = state.img.naturalHeight / state.boardH;

  for (let row = 0; row < state.rows; row++) {
    for (let col = 0; col < state.cols; col++) {
      const edges = state.edges[row][col];
      const targetX = col * state.cellW;
      const targetY = row * state.cellH;
      const cw = state.cellW + pad * 2;
      const ch = state.cellH + pad * 2;

      const canvas = document.createElement("canvas");
      // Resolução extra para as peças ficarem nítidas em telas densas
      const dpr = Math.max(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);

      ctx.save();
      tracePiecePath(ctx, pad, pad, state.cellW, state.cellH, edges, pad);
      ctx.clip();

      // Desenha a fatia correspondente da imagem original com folga para os pinos
      const sx = (targetX - pad) * scaleX;
      const sy = (targetY - pad) * scaleY;
      const sw = cw * scaleX;
      const sh = ch * scaleY;
      ctx.drawImage(state.img, sx, sy, sw, sh, 0, 0, cw, ch);
      ctx.restore();

      // Relevo: luz no canto superior esquerdo, sombra no inferior direito
      ctx.save();
      tracePiecePath(ctx, pad, pad, state.cellW, state.cellH, edges, pad);
      ctx.clip();
      ctx.lineWidth = 3;
      for (const [desloc, cor] of [[1.5, "rgba(255,255,255,0.55)"], [-1.5, "rgba(0,0,0,0.35)"]]) {
        tracePiecePath(ctx, pad + desloc, pad + desloc, state.cellW, state.cellH, edges, pad);
        ctx.strokeStyle = cor;
        ctx.stroke();
      }
      ctx.restore();

      // Contorno fino para separar peças de cores parecidas
      tracePiecePath(ctx, pad, pad, state.cellW, state.cellH, edges, pad);
      ctx.strokeStyle = "rgba(0,0,0,0.25)";
      ctx.lineWidth = 0.75;
      ctx.stroke();

      const isEdge = row === 0 || col === 0 || row === state.rows - 1 || col === state.cols - 1;
      const dataUrl = canvas.toDataURL();

      const piece = {
        id: `${row}-${col}`,
        row, col,
        targetX: targetX - pad,
        targetY: targetY - pad,
        cw, ch,
        isEdge,
        locked: false,
        inTray: true,
        dataUrl,
        el: null
      };

      const imgEl = document.createElement("img");
      imgEl.src = dataUrl;
      imgEl.className = "piece-el";
      imgEl.style.width = cw + "px";
      imgEl.style.height = ch + "px";
      imgEl.draggable = false;
      attachBoardDrag(imgEl, piece);

      piece.el = imgEl;
      state.pieces.push(piece);
    }
  }

  // Embaralha ordem da bandeja
  for (let i = state.pieces.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.pieces[i], state.pieces[j]] = [state.pieces[j], state.pieces[i]];
  }

  renderTray();
  updateStats();
}

function renderTray() {
  el.trayGrid.innerHTML = "";
  const list = state.pieces.filter(p =>
    p.inTray && (state.filter === "all" || p.isEdge)
  );

  for (const p of list) {
    const box = document.createElement("div");
    box.className = "tray-item";
    const thumb = document.createElement("img");
    thumb.src = p.dataUrl;
    box.appendChild(thumb);

    box.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      startTimer();

      // Move peça da bandeja para o tabuleiro sob o ponteiro
      p.inTray = false;
      renderTray();

      const rect = el.boardStage.getBoundingClientRect();
      const x = e.clientX - rect.left - p.cw / 2;
      const y = e.clientY - rect.top - p.ch / 2;

      p.el.style.left = x + "px";
      p.el.style.top = y + "px";
      p.el.classList.add("dragging");
      el.boardStage.appendChild(p.el);

      beginDragPointer(p, e.clientX - rect.left - x, e.clientY - rect.top - y);
    });

    el.trayGrid.appendChild(box);
  }
}

function attachBoardDrag(imgEl, piece) {
  imgEl.addEventListener("pointerdown", (e) => {
    if (piece.locked) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    startTimer();
    piece.el.classList.add("dragging");

    const rect = el.boardStage.getBoundingClientRect();
    const curX = parseFloat(piece.el.style.left) || 0;
    const curY = parseFloat(piece.el.style.top) || 0;
    beginDragPointer(piece, e.clientX - rect.left - curX, e.clientY - rect.top - curY);
  });
}

function beginDragPointer(piece, offsetX, offsetY) {
  const onMove = (ev) => {
    const rect = el.boardStage.getBoundingClientRect();
    const x = ev.clientX - rect.left - offsetX;
    const y = ev.clientY - rect.top - offsetY;
    piece.el.style.left = x + "px";
    piece.el.style.top = y + "px";
  };

  const onUp = (ev) => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    piece.el.classList.remove("dragging");

    const rect = el.boardStage.getBoundingClientRect();
    // Se soltou fora do tabuleiro (ex.: na bandeja), devolve para a bandeja
    const outside =
      ev.clientX < rect.left - 20 || ev.clientX > rect.right + 20 ||
      ev.clientY < rect.top - 20 || ev.clientY > rect.bottom + 20;

    if (outside) {
      piece.el.remove();
      piece.inTray = true;
      renderTray();
      return;
    }

    const x = parseFloat(piece.el.style.left) || 0;
    const y = parseFloat(piece.el.style.top) || 0;
    const dist = Math.hypot(x - piece.targetX, y - piece.targetY);
    const snapThreshold = Math.max(18, Math.min(state.cellW, state.cellH) * 0.24);

    if (dist <= snapThreshold) {
      piece.el.style.left = piece.targetX + "px";
      piece.el.style.top = piece.targetY + "px";
      piece.locked = true;
      piece.el.classList.add("locked");
      state.lockedCount += 1;
      playSnapSound();
      updateStats();
      checkCompletion();
    }
  };

  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
}
