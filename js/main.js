// Mobile menu
const menu = document.getElementById("menu");
menu.addEventListener("click", () => {
  const open = document.getElementById("nav").classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form opens the visitor's email app
const form = document.getElementById("contact");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent("Message from " + data.get("name"));
    const body = encodeURIComponent(data.get("message"));
    location.href = `mailto:hello@cappuccinocafe.net?subject=${subject}&body=${body}`;
  });
}
