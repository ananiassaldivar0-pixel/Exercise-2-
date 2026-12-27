const button = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

button.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");

  button.setAttribute("aria-expanded", isOpen);
});


menu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
  });
});


document.getElementById("year").textContent =
  new Date().getFullYear();


const hero = document.querySelector(".hero");
const title = hero.querySelector("h1");
const intro = hero.querySelector("h1 + p");

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function move(x, y) {
  title.style.translate = `${x * 30}px ${y * 20}px`;
  intro.style.translate = `${x * 15}px ${y * 10}px`;
}

if (!reducedMotion) {
  hero.addEventListener("pointermove", event => {
    const box = hero.getBoundingClientRect();

    move(
      (event.clientX - box.left) / box.width - 0.5,
      (event.clientY - box.top) / box.height - 0.5
    );
  });

  hero.addEventListener("pointerleave", () => {
    move(0, 0);
  });
}
