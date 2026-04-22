// ==============================
// DESTACAR TARJETAS ESPECIALES
// ==============================
const fichas = document.querySelectorAll(".recomendada, .oferta");

if (fichas.length > 0) {
  fichas.forEach((ficha) => {
    ficha.addEventListener("click", () => {
      fichas.forEach((f) => f.classList.remove("activa"));
      ficha.classList.add("activa");
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".recomendada, .oferta")) {
      fichas.forEach((f) => f.classList.remove("activa"));
    }
  });
}

// ==============================
// CARRUSEL
// ==============================
const slides = document.getElementById("slides");
const imagenes = document.querySelectorAll("#slides img");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const indicadores = document.getElementById("indicadores");

if (slides && imagenes.length > 0 && prev && next && indicadores) {
  let indice = 0;
  let autoplay;

  // Crear indicadores
  function crearIndicadores() {
    indicadores.innerHTML = "";

    imagenes.forEach((_, i) => {
      const punto = document.createElement("button");
      punto.classList.add("punto");
      punto.type = "button";
      punto.setAttribute("aria-label", `Ir a la imagen ${i + 1}`);

      if (i === 0) {
        punto.classList.add("activo");
      }

      punto.addEventListener("click", () => {
        indice = i;
        actualizarCarrusel();
        reiniciarAutoplay();
      });

      indicadores.appendChild(punto);
    });
  }

  // Actualizar posición e indicadores
  function actualizarCarrusel() {
    slides.style.transform = `translateX(-${indice * 100}%)`;

    const puntos = indicadores.querySelectorAll(".punto");
    puntos.forEach((punto, i) => {
      punto.classList.toggle("activo", i === indice);
    });
  }

  // Ir a la siguiente imagen
  function siguienteImagen() {
    indice = (indice + 1) % imagenes.length;
    actualizarCarrusel();
  }

  // Ir a la imagen anterior
  function imagenAnterior() {
    indice = (indice - 1 + imagenes.length) % imagenes.length;
    actualizarCarrusel();
  }

  // Iniciar autoplay
  function iniciarAutoplay() {
    autoplay = setInterval(() => {
      siguienteImagen();
    }, 4000);
  }

  // Reiniciar autoplay cuando el usuario interactúa
  function reiniciarAutoplay() {
    clearInterval(autoplay);
    iniciarAutoplay();
  }

  // Eventos botones
  next.addEventListener("click", () => {
    siguienteImagen();
    reiniciarAutoplay();
  });

  prev.addEventListener("click", () => {
    imagenAnterior();
    reiniciarAutoplay();
  });

  // Pausar autoplay al pasar el ratón
  const carrusel = document.querySelector(".carrusel");

  if (carrusel) {
    carrusel.addEventListener("mouseenter", () => {
      clearInterval(autoplay);
    });

    carrusel.addEventListener("mouseleave", () => {
      iniciarAutoplay();
    });
  }

  // Navegación con teclado
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      siguienteImagen();
      reiniciarAutoplay();
    }

    if (e.key === "ArrowLeft") {
      imagenAnterior();
      reiniciarAutoplay();
    }
  });

  // Inicialización
  crearIndicadores();
  actualizarCarrusel();
  iniciarAutoplay();
}