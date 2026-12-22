function updateStats() {
  el.countStat.textContent = `${state.lockedCount}/${state.pieces.length}`;
}

function checkCompletion() {
  if (state.lockedCount !== state.pieces.length || state.finished) return;
  state.finished = true;
  stopTimer();

  iniciarFesta(() => {
    const item = currentItem();
    el.modalTitle.textContent = item.titulo;
    el.modalTime.textContent = `Concluído em ${formatTime(state.seconds)}`;
    el.modalImg.src = state.img.src;
    el.modalYear.textContent = item.ano;
    el.modalOrigin.textContent = item.origem;
    el.modalMaterial.textContent = item.material;
    el.modalCategory.textContent = item.categoria;
    el.modalCuriosity.textContent = item.curiosidade;
    el.modal.showModal();
    iniciarMascote();
  });
}

function initGame({ preview = true } = {}) {
  stopTimer();
  state.seconds = 0;
  state.started = false;
  state.finished = false;
  el.timeStat.textContent = "00:00";
  pararFesta();

  const n = Number(el.diffSelect.value);
  state.rows = n;
  state.cols = n;

  computeBoardDimensions();
  generateEdges();
  drawBackgroundLayers();
  buildPieces();
  if (preview) showPreview(2000);
}

function loadCurrentPiece() {
  const item = currentItem();
  state.img.onload = () => initGame({ preview: true });
  state.img.src = item.src || svgToDataUrl(item.svg);
}
