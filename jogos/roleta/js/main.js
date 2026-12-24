// Eventos UI
el.reels.forEach((reel, i) => {
  reel.addEventListener("click", () => travar(i));
  reel.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      travar(i);
    }
  });
});
el.btns.forEach((btn, i) => btn.addEventListener("click", () => travar(i)));
el.restartBtn.addEventListener("click", novaRodada);

// ficha de conclusão: ao fechar (botões ou Esc) o Muirá descansa
el.modal.addEventListener("close", () => window.dispatchEvent(new Event("muira:descansar")));
document.getElementById("modalClose").addEventListener("click", () => el.modal.close());
document.getElementById("modalReplay").addEventListener("click", () => {
  el.modal.close();
  novaRodada();
});

novaRodada();
