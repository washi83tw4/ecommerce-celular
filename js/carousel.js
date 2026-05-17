const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".dot");
const nextSlide = document.getElementById("nextSlide");
const prevSlide = document.getElementById("prevSlide");

let slideAtual = 0;

function mostrarSlide(index) {
  if (!slides.length) return;

  slides.forEach((slide) => {
    slide.classList.remove("active-slide");
  });

  dots.forEach((dot) => {
    dot.classList.remove("active-dot");
  });

  slides[index].classList.add("active-slide");
  dots[index].classList.add("active-dot");
}

function avancarSlide() {
  slideAtual++;

  if (slideAtual >= slides.length) {
    slideAtual = 0;
  }

  mostrarSlide(slideAtual);
}

function voltarSlide() {
  slideAtual--;

  if (slideAtual < 0) {
    slideAtual = slides.length - 1;
  }

  mostrarSlide(slideAtual);
}

if (nextSlide && prevSlide) {
  nextSlide.addEventListener("click", avancarSlide);
  prevSlide.addEventListener("click", voltarSlide);
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    slideAtual = Number(dot.dataset.slide);
    mostrarSlide(slideAtual);
  });
});

setInterval(avancarSlide, 5000);