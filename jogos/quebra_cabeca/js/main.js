// Eventos UI
el.pieceSelect.addEventListener("change", () => {
  state.customItem = null;
  state.pieceIndex = Number(el.pieceSelect.value);
  loadCurrentPiece();
});

el.diffSelect.addEventListener("change", () => initGame({ preview: false }));
el.restartBtn.addEventListener("click", () => initGame({ preview: true }));
el.previewBtn.addEventListener("click", () => showPreview(2200));

el.guideBtn.addEventListener("click", () => {
  state.guideVisible = !state.guideVisible;
  el.guideCanvas.classList.toggle("visible", state.guideVisible);
  el.guideBtn.classList.toggle("active", state.guideVisible);
});

el.filterAll.addEventListener("click", () => {
  state.filter = "all";
  el.filterAll.classList.add("active");
  el.filterEdges.classList.remove("active");
  renderTray();
});
el.filterEdges.addEventListener("click", () => {
  state.filter = "edges";
  el.filterEdges.classList.add("active");
  el.filterAll.classList.remove("active");
  renderTray();
});

// el.fileInput.addEventListener("change", (e) => {
//   const file = e.target.files?.[0];
//   if (!file) return;
//   const reader = new FileReader();
//   reader.onload = () => {
//     state.customItem = {
//       titulo: file.name.replace(/\.[^.]+$/, ""),
//       ano: "Registro local",
//       origem: "Enviada pelo visitante",
//       material: "Imagem digital",
//       categoria: "Prévia",
//       curiosidade: "Peça carregada localmente para teste de proporção e recorte.",
//       src: reader.result
//     };
//     loadCurrentPiece();
//   };
//   reader.readAsDataURL(file);
// });

// ao fechar a ficha (botões ou tecla Esc) o tamanduá vai embora
// el.modal.addEventListener("close", pararMascote);

el.modal.addEventListener("close", () => window.dispatchEvent(new Event("muira:descansar")));

el.modalReplay.addEventListener("click", () => {
  el.modal.close();
  initGame({ preview: true });
});
el.modalNextDiff.addEventListener("click", () => {
  el.modal.close();
  const opts = [...el.diffSelect.options];
  const next = (el.diffSelect.selectedIndex + 1) % opts.length;
  el.diffSelect.selectedIndex = next;
  initGame({ preview: true });
});
el.modalNextPiece.addEventListener("click", () => {
  el.modal.close();
  state.customItem = null;
  state.pieceIndex = (state.pieceIndex + 1) % ACERVO.length;
  el.pieceSelect.value = String(state.pieceIndex);
  loadCurrentPiece();
});

window.addEventListener("resize", () => {
  if (!state.img.naturalWidth) return;
  computeBoardDimensions();
  drawBackgroundLayers();
  // Reposiciona peças já encaixadas no novo tamanho
  const pad = state.tabSize;
  for (const p of state.pieces) {
    p.targetX = p.col * state.cellW - pad;
    p.targetY = p.row * state.cellH - pad;
    if (p.locked && p.el) {
      p.el.style.width = (state.cellW + pad * 2) + "px";
      p.el.style.height = (state.cellH + pad * 2) + "px";
      p.el.style.left = p.targetX + "px";
      p.el.style.top = p.targetY + "px";
    }
  }
});

populateSelect();
loadCurrentPiece();
