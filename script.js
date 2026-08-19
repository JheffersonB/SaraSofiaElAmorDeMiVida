/* ============================================================
   script.js — Solo comportamiento. El contenido vive en index.html.

   Qué hace:
   1. Calcula los contadores de días (juntos y para el reencuentro).
   2. Anima las secciones al aparecer en pantalla.
   3. Controla los botones del carrusel de fotos.
   ============================================================ */

(function () {

  /* ---------- 1. Contadores ---------- */

  // Días hablando con el corazón (sigue subiendo día a día).
  // Cambia esta fecha (AAAA-MM-DD) si quieres ajustar desde cuándo cuenta.
  const FECHA_INICIO = "2025-08-18";

  // Días que faltan para volver a verse (baja día a día).
  // Cambia esta fecha por la fecha real en que ella llega.
  const FECHA_REENCUENTRO = "2026-12-15";

  function diasDesde(fechaStr) {
    const inicio = new Date(fechaStr + "T00:00:00");
    const hoy = new Date();
    const ms = hoy - inicio;
    return Math.max(0, Math.floor(ms / (1000 * 60 * 60 * 24)));
  }

  function diasHasta(fechaStr) {
    const objetivo = new Date(fechaStr + "T00:00:00");
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const ms = objetivo - hoy;
    return Math.ceil(ms / (1000 * 60 * 60 * 24));
  }

  const diasJuntos = diasDesde(FECHA_INICIO).toLocaleString("es-CO");
  const metaDias = document.getElementById("meta-dias");
  if (metaDias) metaDias.textContent = diasJuntos;

  const diasFaltan = diasHasta(FECHA_REENCUENTRO);
  const counterDias = document.getElementById("counter-dias");
  const counterLabel = document.getElementById("counter-label");
  if (counterDias) {
    if (diasFaltan > 0) {
      counterDias.textContent = diasFaltan.toLocaleString("es-CO");
      if (counterLabel) counterLabel.textContent = "Días para volver a verte";
    } else if (diasFaltan === 0) {
      counterDias.textContent = "Hoy";
      if (counterLabel) counterLabel.textContent = "¡Por fin nos vemos!";
    } else {
      counterDias.textContent = "♥";
      if (counterLabel) counterLabel.textContent = "Ya estamos juntas de nuevo";
    }
  }

  /* ---------- 2. Animaciones al hacer scroll ---------- */
  const revealTargets = document.querySelectorAll(".reveal, .event, .map");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -60px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- 3. Carrusel de fotos ---------- */
  const track = document.getElementById("carousel-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");

  function scrollByCard(direction) {
    if (!track) return;
    const card = track.querySelector(".slide");
    if (!card) return;
    const gap = 18; // debe aproximar el "gap" definido en el CSS del track
    const distance = card.getBoundingClientRect().width + gap;
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => scrollByCard(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => scrollByCard(1));
  /* ---------- 4. Música de fondo ---------- */
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");

  if (audio && musicBtn) {
    let started = false;

    function tryPlay() {
      audio.volume = 0.55;
      audio.play().then(() => { started = true; }).catch(() => {
        // El navegador lo bloqueó: sonará en cuanto la persona toque la página.
      });
    }

     tryPlay(); // lo intenta de una vez, apenas carga la página

    // Cualquiera de estos eventos cuenta como una interacción real para el navegador.
    function unlockOnFirstInteraction() {
      if (!started) tryPlay();
      window.removeEventListener("pointerdown", unlockOnFirstInteraction);
      window.removeEventListener("touchstart", unlockOnFirstInteraction);
      window.removeEventListener("keydown", unlockOnFirstInteraction);
      window.removeEventListener("click", unlockOnFirstInteraction);
    }
    window.addEventListener("pointerdown", unlockOnFirstInteraction, { once: true });
    window.addEventListener("touchstart", unlockOnFirstInteraction, { once: true });
    window.addEventListener("keydown", unlockOnFirstInteraction, { once: true });
    window.addEventListener("click", unlockOnFirstInteraction, { once: true });

    musicBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play();
        musicBtn.classList.remove("is-muted");
        musicBtn.textContent = "♪";
      } else {
        audio.pause();
        musicBtn.classList.add("is-muted");
        musicBtn.textContent = "♪̶";
      }
    });
  }
})();