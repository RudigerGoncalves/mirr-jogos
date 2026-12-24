// Estado e regras da roleta
const el = {
  reels: [0, 1, 2].map(i => document.getElementById(`reel-${i}`)),
  btns: [0, 1, 2].map(i => document.getElementById(`btn-${i}`)),
  restartBtn: document.getElementById("restartBtn"),
  status: document.getElementById("status"),
  score: document.getElementById("score"),
  plays: document.getElementById("plays"),
  modal: document.getElementById("infoModal")
};

let faixas = [];
let acertos = 0;
let jogadas = 0;
let esperaFicha = null;

// ficha de conclusão: espera um pouco para a criança ver o animal completo
function abrirFicha(animal) {
  esperaFicha = setTimeout(() => {
    const campos = {
      modalTitle: animal.nome, modalScience: animal.cientifico, modalClass: animal.classe,
      modalFood: animal.alimentacao, modalHabitat: animal.habitat, modalCuriosity: animal.curiosidade
    };
    for (const [id, texto] of Object.entries(campos)) document.getElementById(id).textContent = texto;
    const img = document.getElementById("modalImg");
    img.src = animal.src;
    img.alt = animal.nome;
    el.modal.showModal();
  }, 2200);
}

function desenhar() {
  faixas.forEach((faixa, i) => {
    const animal = ANIMAIS[faixa.index];
    const reel = el.reels[i];

    reel.style.backgroundImage = `url("${animal.src}")`;
    reel.style.backgroundPosition = `0% ${POSICOES_FAIXA[i]}`;
    reel.classList.toggle("locked", faixa.locked);

    el.btns[i].disabled = faixa.locked;
    el.btns[i].textContent = faixa.locked ? "Travada" : `Travar ${i + 1}`;
  });
}

function mostrarStatus(texto, classe = "") {
  el.status.textContent = texto;
  el.status.className = `status ${classe}`.trim();
}

function novaRodada() {
  clearTimeout(esperaFicha);
  window.dispatchEvent(new Event("muira:descansar"));
  faixas.forEach(f => clearInterval(f.timer));

  faixas = [0, 1, 2].map(i => {
    const faixa = {
      index: Math.floor(Math.random() * ANIMAIS.length),
      locked: false,
      timer: null
    };
    faixa.timer = setInterval(() => {
      faixa.index = (faixa.index + 1) % ANIMAIS.length;
      desenhar();
    }, VELOCIDADES_MS[i]);
    return faixa;
  });

  mostrarStatus("Girando...");
  desenhar();
}

function travar(i) {
  const faixa = faixas[i];
  if (!faixa || faixa.locked) return;

  faixa.locked = true;
  clearInterval(faixa.timer);
  desenhar();

  if (faixas.every(f => f.locked)) {
    jogadas += 1;
    el.plays.textContent = jogadas;

    const primeiro = faixas[0].index;
    if (faixas.every(f => f.index === primeiro)) {
      acertos += 1;
      el.score.textContent = acertos;
      window.dispatchEvent(new Event("muira:festejar"));
      abrirFicha(ANIMAIS[primeiro]);
      mostrarStatus(`Acertou! ${ANIMAIS[primeiro].nome} completo.`, "ok");
    } else {
      mostrarStatus("Não alinhou desta vez. Tente outra rodada.", "err");
      window.dispatchEvent(new Event("muira:triste"));
    }
  }
}
