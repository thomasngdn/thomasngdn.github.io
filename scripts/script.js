/* page active en surbrillance (Navbar) */
const page = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".navbar .nav-link").forEach(link => {
  if (link.getAttribute("href") === page) {
    link.classList.add("active", "fw-semibold");
    link.setAttribute("aria-current", "page");
  }
});

/* ombre de la navbar au scroll */
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
});

/* fermeture du menu mobile au clic sur un lien */
document.querySelectorAll(".navbar .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("menu");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

/* année actuelle dans le footer */
document.getElementById("year").textContent = new Date().getFullYear();

/* validation du formulaire de contact */
const form = document.getElementById("contactForm");
if (form) {
  /* compteur de caractères du message (limite fixée par maxlength) */
  const message = document.getElementById("message");
  const counter = document.getElementById("messageLength");
  const updateCounter = () => {
    counter.textContent = message.value.length;
    counter.classList.toggle("text-danger", message.value.length >= message.maxLength);
  };
  message.addEventListener("input", updateCounter);

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }
    document.getElementById("formSuccess").classList.remove("d-none");
    form.reset();
    updateCounter();
    form.classList.remove("was-validated");
  });
}

/* gestion du thème clair/sombre */
const html = document.documentElement;
const themeBtn = document.getElementById("themeToggle");

function updateIcon() {
  const dark = html.getAttribute("data-bs-theme") === "dark";
  themeBtn.innerHTML = dark ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
}

themeBtn.addEventListener("click", () => {
  const next = html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-bs-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
  updateIcon();
});

updateIcon();
