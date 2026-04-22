const pages = document.querySelectorAll(".page");
const links = document.querySelectorAll("[data-page]");
const cards = document.querySelectorAll("[data-target]");
let current = "home";

function activateLink(id) {
  links.forEach((link) => {
    link.classList.toggle("active", link.dataset.page === id);
  });
}

function showPage(id) {
  if (!id || id === current) return;

  const oldPage = document.getElementById(current);
  const newPage = document.getElementById(id);

  if (!oldPage || !newPage) return;

  oldPage.classList.remove("visible");

  setTimeout(() => {
    oldPage.classList.remove("active");

    newPage.classList.add("active");

    requestAnimationFrame(() => {
      newPage.classList.add("visible");
    });

    current = id;
    activateLink(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 260);
}

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    showPage(link.dataset.page);
  });
});

cards.forEach((card) => {
  card.addEventListener("click", () => {
    showPage(card.dataset.target);
  });
});