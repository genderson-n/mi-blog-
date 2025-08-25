// Carousel
let currentIndex = 0;
const items = document.querySelectorAll(".carousel-item");
const totalItems = items.length;

document.querySelector(".next").addEventListener("click", () => {
  items[currentIndex].classList.remove("active");
  currentIndex = (currentIndex + 1) % totalItems;
  items[currentIndex].classList.add("active");
});

document.querySelector(".prev").addEventListener("click", () => {
  items[currentIndex].classList.remove("active");
  currentIndex = (currentIndex - 1 + totalItems) % totalItems;
  items[currentIndex].classList.add("active");
});

// Formulario
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  const msg = document.getElementById("formMsg");

  if (nombre && email && mensaje) {
    msg.textContent = "¡Mensaje enviado correctamente!";
    msg.style.color = "green";
    this.reset();
  } else {
    msg.textContent = "Por favor, completa todos los campos.";
    msg.style.color = "red";
  }
});