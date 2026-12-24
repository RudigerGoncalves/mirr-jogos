// Muirá: o mascote desenhado a partir da logo do MIRR, com fundo transparente.
// Uso: <div data-muira></div> + <script src="../animacao_infantil/muira.js"></script> (um por página).
// Para ele comemorar: window.dispatchEvent(new Event("muira:festejar"));
// Para encerrar a comemoração: window.dispatchEvent(new Event("muira:descansar"));
// Para ficar triste:  window.dispatchEvent(new Event("muira:triste"));
(() => {
  const alvo = document.querySelector("[data-muira]");
  if (!alvo) return;

  // pés grandes nas pontas do arco de baixo; entram nas mesmas camadas do corpo, sem emenda
  const dedosPe = [[282, 882], [295, 937], [355, 966]];
  const pe = (cor, borda) => `<g class="mu-patas">` + dedosPe.map(([x, y]) => `
    <path d="M430 850 L${x} ${y}" fill="none" stroke="${cor}" stroke-width="${32 + borda}" stroke-linecap="round"/>
    <circle cx="${x}" cy="${y}" r="${22 + borda / 2}" fill="${cor}"/>`).join("") + `</g>`;
  const pes = (cor, borda) => `${pe(cor, borda)}<g transform="matrix(-1 0 0 1 1027 0)">${pe(cor, borda)}</g>`;

  const contorno = "M425 640 C425 675 426 685 426 706 Q426 732 452 732 Q479 732 479 706 C479 682 509 672 509 640";
  const dedosMao = [[356, 754], [402, 824], [488, 808]];
  const espelho = (parte) => `${parte}<g transform="matrix(-1 0 0 1 1027 0)">${parte}</g>`;
  // branco, verde-escuro e verde: braço e dedos formam um contorno só
  const bracos = `<g class="mu-apoio">` + [["#fff", 30], ["#00481f", 18], ["#00913f", 0]].map(([cor, b]) => espelho(
    `<path d="${contorno}" fill="${b ? "none" : cor}" stroke="${b ? cor : "none"}" stroke-width="${b}" stroke-linejoin="round"/>` +
    dedosMao.map(([x, y]) => `
      <path d="M452 710 L${x} ${y}" fill="none" stroke="${cor}" stroke-width="${32 + b}" stroke-linecap="round"/>
      <circle cx="${x}" cy="${y}" r="${22 + b / 2}" fill="${cor}"/>`).join(""))).join("") + `</g>`;

  const erguido = [["#fff", 40], ["#00481f", 18], ["#00913f", 0]].map(([cor, b]) => `
    <path d="M215 480 Q140 420 145 305" fill="none" stroke="${cor}" stroke-width="${56 + b}" stroke-linecap="round"/>` +
    [[92, 255], [138, 212], [205, 228]].map(([x, y]) => `
    <path d="M145 305 L${x} ${y}" fill="none" stroke="${cor}" stroke-width="${32 + b}" stroke-linecap="round"/>
    <circle cx="${x}" cy="${y}" r="${22 + b / 2}" fill="${cor}"/>`).join("")).join("");
  const bracosNoAr = `<g class="mu-no-ar"><g class="mu-aceno">${erguido}</g></g>
    <g transform="matrix(-1 0 0 1 1027 0)"><g class="mu-no-ar"><g class="mu-aceno">${erguido}</g></g></g>`;

  alvo.innerHTML = `
    <style>
      /* primeiro plano, no canto inferior esquerdo da tela */
      [data-muira] {
        position: fixed; left: 8px; bottom: 6px; z-index: 60;
        width: clamp(100px, 15.5vw, 238px); margin: 0;
        transform: rotate(8deg);
        pointer-events: none; /* só o desenho recebe toque; o resto não atrapalha o jogo */
      }
      .mu-corpo { pointer-events: auto; }
      .mu-svg { display: block; width: 100%; height: auto; overflow: visible; cursor: pointer; }
      .mu-corpo { transform-origin: 513px 890px; animation: mu-respirar 2.4s ease-in-out infinite; }
      .mu-corpo.pulando { animation: mu-pular 1s cubic-bezier(.4, 0, .4, 1); }
      .mu-olho { transform-origin: 513.5px 325px; animation: mu-piscar 5s infinite; }
      .mu-iris { transition: transform .25s ease-out; }
      .mu-pupila { transform-origin: 513.5px 325px; transition: transform .3s; }
      /* expressões: data-humor = feliz | espanto | triste */
      .mu-expr { transform-origin: 513.5px 325px; transition: transform .25s cubic-bezier(.3, 1.8, .5, 1); }
      .mu-palpebra { transition: transform .25s ease-out; }
      .mu-baixo { transform: translateY(170px); }
      .mu-cima { transform: translateY(-240px); }
      [data-humor="feliz"] .mu-baixo { transform: none; }
      [data-humor="triste"] .mu-cima { transform: none; }
      [data-humor="espanto"] .mu-expr { transform: scale(1.12, 1.35); }
      [data-humor="espanto"] .mu-pupila { transform: scale(.55); }
      [data-humor="feliz"] .mu-pupila { transform: scale(1.2); }
      @keyframes mu-respirar { 50% { transform: scale(1.02, .97); } }
      @keyframes mu-pular {
        0%, 100% { transform: none; }
        18% { transform: scale(1.14, .8); }
        32% { transform: translateY(-90px) scale(.88, 1.16); }
        52% { transform: translateY(-170px) rotate(-5deg); }
        70% { transform: translateY(-60px) scale(.94, 1.08); }
        82% { transform: scale(1.14, .82); }
        92% { transform: scale(.96, 1.05); }
      }
      @keyframes mu-piscar { 0%, 44%, 50%, 88%, 94%, 100% { transform: scaleY(1); } 47%, 91%, 97% { transform: scaleY(0); } }
      /* comemoração: patas dianteiras para cima */
      .mu-no-ar { transform-origin: 215px 480px; transform: scale(0); transition: transform .3s cubic-bezier(.3, 1.7, .5, 1); }
      .festa .mu-no-ar { transform: none; }
      .festa .mu-apoio { display: none; }
      .festa .mu-aceno { transform-origin: 215px 480px; animation: mu-aceno .45s ease-in-out infinite alternate; }
      @keyframes mu-aceno { from { transform: rotate(-7deg); } to { transform: rotate(9deg); } }
      @media (prefers-reduced-motion: reduce) { .mu-svg * { animation: none !important; } }
    </style>
    <svg class="mu-svg" viewBox="60 120 907 960" role="button" tabindex="0" aria-label="Muirá, o mascote do museu. Toque para ele pular">
      <defs>
        <path id="mu-meio" d="M509 134 C370 138 255 225 182 331 C245 420 330 473 425 492 L425 618 L275 453
          C250 442 225 434 205 435 C160 437 140 475 140 530 C170 730 284 862 436 884 C480 886 481 817 437 815 C350 798 250 690 229 532 L430 760 L482 763 L509 727 L509 430 C420 425 340 390 284 334
          C340 265 420 222 509 218 Z"/>
        <path id="mu-olho-forma" d="M509 218 C420 222 340 265 284 334 C340 390 420 425 509 430
          L518 430 C607 425 687 390 743 334 C687 265 607 222 518 218 Z"/>
        <!-- profundidade do olho: tudo em degradê vetorial -->
        <radialGradient id="mu-globo" gradientUnits="userSpaceOnUse" cx="513" cy="335" r="235">
          <stop offset=".35" stop-color="#fff"/>
          <stop offset=".7" stop-color="#e3eee7"/>
          <stop offset="1" stop-color="#8fae9b"/>
        </radialGradient>
        <linearGradient id="mu-sombra" gradientUnits="userSpaceOnUse" x1="0" y1="218" x2="0" y2="315">
          <stop offset="0" stop-color="#00321a" stop-opacity=".55"/>
          <stop offset="1" stop-color="#00321a" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="mu-bola" cx=".5" cy=".62" r=".62">
          <stop offset="0" stop-color="#8ff0a8"/>
          <stop offset=".55" stop-color="#14a84f"/>
          <stop offset=".85" stop-color="#00733a"/>
          <stop offset="1" stop-color="#003d1c"/>
        </radialGradient>
        <clipPath id="mu-recorte"><use href="#mu-olho-forma"/></clipPath>
      </defs>
      <g class="mu-corpo">
        ${bracosNoAr}
        <g fill="none" stroke="#fff" stroke-width="40" stroke-linejoin="round">
          <use href="#mu-meio"/><use href="#mu-meio" transform="matrix(-1 0 0 1 1027 0)"/>
        </g>
        ${pes("#fff", 40)}
        <g fill="none" stroke="#00481f" stroke-width="18" stroke-linejoin="round">
          <use href="#mu-meio"/><use href="#mu-meio" transform="matrix(-1 0 0 1 1027 0)"/>
        </g>
        ${pes("#00481f", 18)}
        <g fill="#00913f">
          <use href="#mu-meio"/><use href="#mu-meio" transform="matrix(-1 0 0 1 1027 0)"/>
        </g>
        ${pes("#00913f", 0)}
        <!-- filetes de luz, como no relevo da logo original -->
        <g fill="none" stroke="#7fe0a0" stroke-width="10" stroke-linecap="round">
          <path d="M480 156 C390 164 290 230 214 322"/>
          <path d="M547 156 C637 164 737 230 813 322"/>
          <path d="M168 530 C170 488 184 462 210 457"/>
          <path d="M859 530 C857 488 843 462 817 457"/>
        </g>
        ${bracos}
        <g class="mu-expr">
        <!-- pálpebra fechada (aparece quando ele pisca) -->
        <use href="#mu-olho-forma" fill="#00913f"/>
        <path d="M290 332 Q513.5 372 737 332" fill="none" stroke="#005c28" stroke-width="12" stroke-linecap="round"/>
        <g class="mu-olho">
          <use href="#mu-olho-forma" fill="url(#mu-globo)" stroke="#00752f" stroke-width="10"/>
          <g clip-path="url(#mu-recorte)">
            <g class="mu-iris">
              <ellipse cx="513.5" cy="334" rx="101" ry="99" fill="#00321a" opacity=".16"/>
              <circle cx="513.5" cy="325" r="90" fill="url(#mu-bola)" stroke="#00331a" stroke-width="7"/>
              <circle class="mu-pupila" cx="513.5" cy="325" r="46" fill="#06140c"/>
              <ellipse cx="546" cy="290" rx="25" ry="19" transform="rotate(35 546 290)" fill="#fff"/>
            </g>
            <use href="#mu-olho-forma" fill="url(#mu-sombra)"/>
            <!-- pálpebras das expressões -->
            <path class="mu-palpebra mu-baixo" d="M270 470 V400 Q513.5 250 757 400 V470 Z" fill="#00913f" stroke="#005c28" stroke-width="10"/>
            <path class="mu-palpebra mu-cima" d="M270 120 H757 V325 Q513.5 255 270 325 Z" fill="#00913f" stroke="#005c28" stroke-width="10"/>
          </g>
        </g>
        </g>
      </g>
    </svg>`;

  const svg = alvo.querySelector("svg");
  const corpo = svg.querySelector(".mu-corpo");

  let fimHumor, proximoHumor;
  function expressar(humor, ms, depois) {
    clearTimeout(fimHumor);
    clearTimeout(proximoHumor);
    svg.dataset.humor = humor;
    fimHumor = setTimeout(() => delete svg.dataset.humor, ms);
    if (depois) proximoHumor = setTimeout(depois, ms);
  }

  function pular() {
    corpo.classList.remove("pulando");
    svg.getBoundingClientRect(); // reinicia a animação
    corpo.classList.add("pulando");
  }
  corpo.addEventListener("animationend", (e) => {
    if (e.animationName === "mu-pular") corpo.classList.remove("pulando");
  });

  // a cada toque ele pula com uma expressão diferente
  let toques = 0;
  function tocar() {
    pular();
    if (svg.classList.contains("festa")) return;
    expressar(["feliz", "espanto"][toques++ % 2], 1400);
  }

  svg.addEventListener("click", tocar);
  svg.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocar(); }
  });
  // vitória: primeiro se espanta, depois fica feliz
  // a comemoração só termina com "muira:descansar"
  let pulos;
  window.addEventListener("muira:festejar", () => {
    clearInterval(pulos);
    svg.classList.add("festa");
    pular();
    expressar("espanto", 900, () => { pular(); svg.dataset.humor = "feliz"; });
    pulos = setInterval(pular, 2500);
  });
  window.addEventListener("muira:descansar", () => {
    if (!svg.classList.contains("festa")) return;
    clearInterval(pulos);
    clearTimeout(fimHumor);
    clearTimeout(proximoHumor);
    svg.classList.remove("festa");
    delete svg.dataset.humor;
  });
  window.addEventListener("muira:triste", () => expressar("triste", 2200));

  // o olho segue o mouse ou o dedo; parado, ele olha em volta sozinho
  const iris = svg.querySelector(".mu-iris");
  const olhar = (x, y) => { iris.style.transform = `translate(${x}px, ${y}px)`; };
  let ultimoToque = 0;

  function seguir(e) {
    ultimoToque = Date.now();
    const r = svg.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height * 0.22);
    const perto = Math.min(1, Math.hypot(dx, dy) / 250);
    const ang = Math.atan2(dy, dx) - ((Number(alvo.dataset.giro) || 0) * Math.PI) / 180;
    olhar(Math.cos(ang) * 75 * perto, Math.sin(ang) * 26 * perto);
  }
  addEventListener("pointermove", seguir);
  addEventListener("pointerdown", seguir);

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      if (Date.now() - ultimoToque < 3000) return;
      olhar((Math.random() - 0.5) * 140, (Math.random() - 0.5) * 36);
    }, 1800);
  }
})();
