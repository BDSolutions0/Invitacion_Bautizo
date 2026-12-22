document.addEventListener("DOMContentLoaded", () => {
  const data = window.INVITACION;
  if (!data) return;

  document.querySelectorAll("[data-field]").forEach((element) => {
    const key = element.dataset.field;
    if (data[key] !== undefined) element.textContent = data[key];
  });

  document.getElementById("churchMap").href = data.churchMapsUrl || "#";
  document.getElementById("venueMap").href = data.venueMapsUrl || "#";

  const rsvp = document.getElementById("rsvpButton");
  const phone = (data.whatsappNumber || "").replace(/\D/g, "");
  const message = encodeURIComponent(data.whatsappMessage || "¡Hola! Confirmo mi asistencia.");
  if (phone && !phone.includes("X")) {
    rsvp.href = `https://wa.me/${phone}?text=${message}`;
  } else {
    rsvp.href = `https://wa.me/?text=${message}`;
  }

  Object.entries(data.photos || {}).forEach(([key, src]) => {
    const img = document.querySelector(`[data-image="${key}"]`);
    if (img && src) img.src = src;
  });

  // Cuenta regresiva
  const target = new Date(data.eventDate).getTime();
  const updateCountdown = () => {
    const now = Date.now();
    let distance = target - now;
    if (Number.isNaN(target)) return;
    if (distance <= 0) {
      ["days", "hours", "minutes", "seconds"].forEach(id => {
        document.getElementById(id).textContent = "00";
      });
      return;
    }
    const values = {
      days: Math.floor(distance / 86400000),
      hours: Math.floor((distance % 86400000) / 3600000),
      minutes: Math.floor((distance % 3600000) / 60000),
      seconds: Math.floor((distance % 60000) / 1000)
    };
    Object.entries(values).forEach(([id, value]) => {
      document.getElementById(id).textContent = String(value).padStart(2, "0");
    });
  };
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // La música inicia únicamente después de que la persona pulse el botón.
  const audio = document.getElementById("backgroundMusic");
  const musicButton = document.getElementById("musicButton");
  const musicLabel = document.getElementById("musicLabel");
  musicButton.addEventListener("click", async () => {
    try {
      if (audio.paused) {
        await audio.play();
        musicLabel.textContent = "Pausar";
        musicButton.setAttribute("aria-label", "Pausar música");
      } else {
        audio.pause();
        musicLabel.textContent = "Música";
        musicButton.setAttribute("aria-label", "Activar música");
      }
    } catch (error) {
      alert("Agrega tu archivo MP3 en assets/musica-instrumental.mp3 para activar la música.");
    }
  });

  // Animación discreta al aparecer cada sección.
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section, .event-card, .quote-section, .countdown-section").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
});
