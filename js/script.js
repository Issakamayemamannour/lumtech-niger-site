// Navigation mobile et formulaire de contact WhatsApp
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !service || !message) {
      alert("Veuillez remplir les champs obligatoires.");
      return;
    }

    const whatsappMessage = [
      "Bonjour LUMTECH NIGER,",
      "",
      `Je m'appelle : ${name}`,
      phone ? `Mon téléphone : ${phone}` : "",
      `Service souhaité : ${service}`,
      `Mon besoin : ${message}`,
      "",
      "Merci de me contacter."
    ].filter(Boolean).join("\n");

    const whatsappUrl = `https://wa.me/22792423776?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}
