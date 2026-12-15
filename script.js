// ADHITHYA DIGITAL site settings
// Add your WhatsApp number below in international format, digits only.
// Example for India: 919876543210 (do not include +, spaces or dashes).
const BUSINESS_EMAIL = "adhithyala2@gmail.com";
const WHATSAPP_NUMBER = ""; // REQUIRED: add your own number, e.g. 919876543210

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();

const whatsappLink = document.getElementById("whatsappLink");
function updateWhatsAppLink() {
  if (/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello ADHITHYA DIGITAL! I would like to enquire about your services.")}`;
    whatsappLink.removeAttribute("aria-disabled");
    whatsappLink.title = "Chat with ADHITHYA DIGITAL on WhatsApp";
  } else {
    whatsappLink.href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent("ADHITHYA DIGITAL enquiry")}&body=${encodeURIComponent("Hello, I would like to enquire about your services. Please share your WhatsApp contact.")}`;
    whatsappLink.title = "WhatsApp number not configured yet. Email to enquire.";
    whatsappLink.addEventListener("click", () => {
      alert("WhatsApp is not connected yet. Open script.js and add your WhatsApp number in international format, e.g. 919876543210.");
    });
  }
}
updateWhatsAppLink();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = `Project enquiry: ${data.get("service")}`;
  const body = [
    `Name: ${data.get("name")}`,
    `Customer email: ${data.get("email")}`,
    `Service: ${data.get("service")}`,
    "",
    "Project details:",
    data.get("message")
  ].join("\n");
  const mailto = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById("formStatus").textContent = "Opening your email app with the enquiry. Please press Send in your email app to submit it.";
  window.location.href = mailto;
});
