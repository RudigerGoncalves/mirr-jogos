// // Tamanduá-mirim que aparece em cantos aleatórios enquanto a ficha de conclusão está aberta
// const MASCOTE_IMG = "imagens/acervo/tamandua.png";
// const mascote = { el: null, timer: null, ultimoLado: -1 };

// // "fora" = escondido além da borda; "dentro" = espiando na tela (pos vai de 0 a 1 ao longo da borda)
// const LADOS = [
//   pos => ({ css: { bottom: "0", left: pos * 75 + "vw" },  fora: "translateY(105%)",                dentro: "translateY(8%)" }),
//   pos => ({ css: { top: "0", left: pos * 75 + "vw" },     fora: "translateY(-105%) rotate(180deg)", dentro: "translateY(-10%) rotate(180deg)" }),
//   pos => ({ css: { left: "0", top: pos * 60 + "vh" },     fora: "translateX(-105%) rotate(20deg)",  dentro: "translateX(-10%) rotate(20deg)" }),
//   pos => ({ css: { right: "0", top: pos * 60 + "vh" },    fora: "translateX(105%) scaleX(-1) rotate(20deg)", dentro: "translateX(10%) scaleX(-1) rotate(20deg)" })
// ];

// function iniciarMascote() {
//   pararMascote();
//   if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

//   const img = document.createElement("img");
//   img.src = MASCOTE_IMG;
//   img.alt = "";
//   img.className = "mascote";
//   el.modal.appendChild(img); // dentro do modal para ficar por cima dele
//   mascote.el = img;
//   mascote.timer = setTimeout(aparecerMascote, 700);
// }

// function aparecerMascote() {
//   let lado;
//   do { lado = Math.floor(Math.random() * LADOS.length); } while (lado === mascote.ultimoLado);
//   mascote.ultimoLado = lado;

//   const { css, fora, dentro } = LADOS[lado](Math.random());
//   const img = mascote.el;
//   Object.assign(img.style, { top: "auto", bottom: "auto", left: "auto", right: "auto" }, css);

//   // entra, balança como quem está farejando e volta a se esconder
//   img.animate([
//     { transform: fora, visibility: "visible" },
//     { transform: dentro, offset: 0.2 },
//     { transform: dentro + " rotate(-6deg)", offset: 0.4 },
//     { transform: dentro + " rotate(5deg)", offset: 0.6 },
//     { transform: dentro, offset: 0.78 },
//     { transform: fora, visibility: "visible" }
//   ], { duration: 3200, easing: "ease-in-out" });

//   mascote.timer = setTimeout(aparecerMascote, 3800 + Math.random() * 3000);
// }

// function pararMascote() {
//   clearTimeout(mascote.timer);
//   mascote.el?.remove();
//   mascote.el = null;
// }
