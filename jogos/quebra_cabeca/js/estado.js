const state = {
  pieceIndex: 0,
  customItem: null,
  img: new Image(),
  rows: 4,
  cols: 4,
  boardW: 600,
  boardH: 450,
  cellW: 150,
  cellH: 112.5,
  tabSize: 24,
  edges: [], // [top, right, bottom, left] por célula: 0 = borda, 1 = pino, -1 = fenda
  pieces: [],
  lockedCount: 0,
  filter: "all",
  guideVisible: false,
  seconds: 0,
  timerId: null,
  started: false,
  finished: false
};

const el = {
  pieceSelect: document.getElementById("pieceSelect"),
  diffSelect: document.getElementById("diffSelect"),
  guideBtn: document.getElementById("guideBtn"),
  previewBtn: document.getElementById("previewBtn"),
  restartBtn: document.getElementById("restartBtn"),
  fileInput: document.getElementById("fileInput"),
  countStat: document.getElementById("countStat"),
  timeStat: document.getElementById("timeStat"),
  boardStage: document.getElementById("boardStage"),
  gridCanvas: document.getElementById("gridCanvas"),
  guideCanvas: document.getElementById("guideCanvas"),
  previewCanvas: document.getElementById("previewCanvas"),
  trayGrid: document.getElementById("trayGrid"),
  filterAll: document.getElementById("filterAll"),
  filterEdges: document.getElementById("filterEdges"),
  modal: document.getElementById("infoModal"),
  modalTitle: document.getElementById("modalTitle"),
  modalTime: document.getElementById("modalTime"),
  modalImg: document.getElementById("modalImg"),
  modalYear: document.getElementById("modalYear"),
  modalOrigin: document.getElementById("modalOrigin"),
  modalMaterial: document.getElementById("modalMaterial"),
  modalCategory: document.getElementById("modalCategory"),
  modalCuriosity: document.getElementById("modalCuriosity"),
  modalReplay: document.getElementById("modalReplay"),
  modalNextDiff: document.getElementById("modalNextDiff"),
  modalNextPiece: document.getElementById("modalNextPiece")
};

function currentItem() {
  return state.customItem || ACERVO[state.pieceIndex];
}

function populateSelect() {
  el.pieceSelect.innerHTML = ACERVO.map((item, idx) =>
    `<option value="${idx}">${item.titulo}</option>`
  ).join("");
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function startTimer() {
  if (state.timerId || state.finished) return;
  state.started = true;
  state.timerId = setInterval(() => {
    state.seconds += 1;
    el.timeStat.textContent = formatTime(state.seconds);
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerId);
  state.timerId = null;
}

function svgToDataUrl(svg) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
