// Animação de conclusão: onda de luz nas peças, imagem revelada, confete, faixa e fanfarra
const festa = { timers: [], frame: null, camada: null };

function pararFesta() {
  window.dispatchEvent(new Event("muira:descansar"));
  festa.timers.forEach(clearTimeout);
  festa.timers = [];
  cancelAnimationFrame(festa.frame);
  festa.camada?.remove();
  festa.camada = null;
  el.boardStage.querySelector(".faixa-parabens")?.remove();
  el.boardStage.classList.remove("celebrate");
  el.previewCanvas.classList.remove("visible");
}

function depois(ms, fn) {
  festa.timers.push(setTimeout(fn, ms));
}

function iniciarFesta(aoTerminar) {
  pararFesta();
  el.boardStage.classList.add("celebrate");
  tocarFanfarra();
  window.dispatchEvent(new Event("muira:festejar"));

  // Onda diagonal: cada peça brilha um pouco depois da anterior
  for (const p of state.pieces) {
    p.el.style.animationDelay = (p.row + p.col) * 90 + "ms";
    p.el.classList.add("onda");
  }

  // Revela a imagem inteira, sem os recortes
  depois(1100, () => {
    clearTimeout(showPreview._t);
    el.previewCanvas.classList.add("visible");

    const faixa = document.createElement("div");
    faixa.className = "faixa-parabens";
    faixa.textContent = "Parabéns!";
    el.boardStage.appendChild(faixa);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) soltarConfete();
  });

  depois(3600, aoTerminar);
}

function soltarConfete() {
  const canvas = document.createElement("canvas");
  canvas.className = "confete";
  const w = window.innerWidth, h = window.innerHeight;
  canvas.width = w;
  canvas.height = h;
  document.body.appendChild(canvas);
  festa.camada = canvas;

  const ctx = canvas.getContext("2d");
  const cores = ["#2f5d50", "#b9975b", "#df9767", "#2b7a4b", "#f2d27a", "#b83227"];
  const r = el.boardStage.getBoundingClientRect();

  // Dois jatos, um de cada canto inferior do tabuleiro
  const papeis = Array.from({ length: 180 }, (_, i) => {
    const lado = i % 2 ? 1 : -1;
    return {
      x: lado > 0 ? r.left : r.right,
      y: r.bottom,
      vx: lado * (1 + Math.random() * 8),
      vy: -(8 + Math.random() * 11),
      tam: 6 + Math.random() * 7,
      giro: Math.random() * Math.PI,
      vGiro: (Math.random() - 0.5) * 0.3,
      cor: cores[i % cores.length]
    };
  });

  let anterior = performance.now();
  const inicio = anterior;
  const quadro = (agora) => {
    const passo = Math.min(3, (agora - anterior) / 16.7); // mesma velocidade em qualquer tela
    anterior = agora;
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = Math.max(0, Math.min(1, (3000 - (agora - inicio)) / 700));
    for (const p of papeis) {
      p.vy += 0.3 * passo;
      p.vx *= Math.pow(0.985, passo);
      p.vy *= Math.pow(0.985, passo);
      p.x += p.vx * passo;
      p.y += p.vy * passo;
      p.giro += p.vGiro * passo;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.giro);
      ctx.fillStyle = p.cor;
      ctx.fillRect(-p.tam / 2, -p.tam / 4, p.tam, p.tam / 2);
      ctx.restore();
    }
    if (agora - inicio < 3000) festa.frame = requestAnimationFrame(quadro);
    else canvas.remove();
  };
  festa.frame = requestAnimationFrame(quadro);
}
