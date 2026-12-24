// O Muirá espia pelas laterais da tela: primeiro a mão, depois a cabeça.
// Usa o desenho do muira.js, que deve ser carregado antes.
(async () => {
  const bicho = document.querySelector("#espiao");
  if (!bicho) return;
  const svg = bicho.querySelector("svg");
  svg.setAttribute("viewBox", "132 126 763 772"); // sem o espaço das patas

  // mão de sapo, com os dedos de ponta redonda, desenhada para a borda direita
  const dedos = (cor, grossura) => `
    <g stroke="${cor}" stroke-width="${grossura}" fill="none" stroke-linecap="round">
      <path d="M125 46 Q80 28 42 20"/><path d="M125 60 Q80 56 28 56"/><path d="M125 74 Q82 86 44 94"/>
    </g>
    <g fill="${cor}">
      <circle cx="42" cy="20" r="${grossura * 0.68}"/><circle cx="28" cy="56" r="${grossura * 0.68}"/>
      <circle cx="44" cy="94" r="${grossura * 0.68}"/>
    </g>`;
  const mao = document.createElement("div");
  mao.className = "espiao-mao";
  mao.setAttribute("aria-hidden", "true");
  mao.innerHTML = `<svg viewBox="0 0 110 114">${dedos("#fff", 24)}${dedos("#00481f", 19)}${dedos("#00913f", 14)}</svg>`;
  document.body.appendChild(mao);

  const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const mover = (el, de, para, ms, curva = "ease-in-out") =>
    el.animate([{ transform: de }, { transform: para }], { duration: ms, easing: curva, fill: "forwards" }).finished;

  // posição de cada lado; "d" = 1 na direita e -1 na esquerda
  function preparar(d) {
    const largura = bicho.offsetWidth;
    const altura = innerHeight * (0.25 + Math.random() * 0.45);
    bicho.dataset.giro = -60 * d; // o muira.js usa para o olho mirar certo
    Object.assign(bicho.style, { top: `${altura}px`, left: "", right: "" });
    Object.assign(mao.style, { top: `${altura + largura * 0.72}px`, left: "", right: "" });
    bicho.style[d > 0 ? "right" : "left"] = `${-largura / 2}px`;
    mao.style[d > 0 ? "right" : "left"] = "-6px";
    return {
      fora: `translateX(${110 * d}%) rotate(${-60 * d}deg)`,
      espiando: `translateX(${4 * d}%) rotate(${-60 * d}deg)`,
      maoFora: `translateX(${105 * d}%) scaleX(${d})`,
      maoDentro: `translateX(0%) scaleX(${d})`,
    };
  }

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const p = preparar(1);
    bicho.style.transform = p.espiando;
    mao.style.transform = p.maoDentro;
    bicho.style.visibility = mao.style.visibility = "visible";
    return;
  }

  let lado = 1;
  await esperar(800);
  for (;;) {
    const p = preparar(lado);
    bicho.style.visibility = mao.style.visibility = "visible";
    bicho.getAnimations().forEach((a) => a.cancel());
    bicho.style.transform = p.fora;

    await mover(mao, p.maoFora, p.maoDentro, 450, "cubic-bezier(.3, 1.6, .5, 1)");
    await esperar(600);
    await mover(bicho, p.fora, p.espiando, 900, "cubic-bezier(.3, 1.4, .5, 1)");
    await esperar(1600);
    svg.dataset.humor = "espanto";
    await esperar(800);
    svg.dataset.humor = "feliz";
    await esperar(1500);
    delete svg.dataset.humor;
    await mover(bicho, p.espiando, p.fora, 500, "cubic-bezier(.6, -0.3, .8, .6)");
    await esperar(300);
    await mover(mao, p.maoDentro, p.maoFora, 350);

    lado = -lado; // na próxima vez, aparece do outro lado
    await esperar(3000);
  }
})();
