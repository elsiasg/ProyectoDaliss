const boton = document.getElementById("musica-btn");
const musica = document.getElementById("musica");

boton.addEventListener("click", () => {
  if (musica.paused) {
    musica.play();
    boton.textContent = "⏸️ Pausar";
  } else {
    musica.pause();
    boton.textContent = "🎵 Reproducir";
  }
});
