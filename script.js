// WITTYWREN TECHNOLOGIES — navigation and lightweight page interactions
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const updatesForm = document.getElementById("updatesForm");
const formNote = document.getElementById("formNote");
updatesForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!updatesForm.reportValidity()) return;
  formNote.textContent = "Thanks for your interest! This preview form is not connected to an email service yet. Please check back for WITTYWREN announcements.";
  formNote.classList.add("form-feedback");
  updatesForm.reset();
});
