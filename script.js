// Week 3: interactive portfolio features
const themeToggle = document.querySelector("#themeToggle");
const backToTop = document.querySelector("#backToTop");
const contactForm = document.querySelector("#contactForm");
const emailInput = document.querySelector("#email");
const formMessage = document.querySelector("#formMessage");

// Switch the page between its light and dark color themes.
themeToggle.addEventListener("click", () => {
  const darkModeOn = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = darkModeOn ? "dark" : "light";
  themeToggle.textContent = darkModeOn ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(darkModeOn));
});

// Display the back-to-top control only after the visitor scrolls down.
function updateBackToTop() {
  backToTop.hidden = window.scrollY < 300;
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();
backToTop.addEventListener("click", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
});

// Validate the email before allowing the contact form to open the email app.
contactForm.addEventListener("submit", (event) => {
  const email = emailInput.value.trim();
  const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  let error = "";

  if (!email) {
    error = "Please enter your email address.";
  } else if (!emailLooksValid) {
    error = "Please enter a valid email address, such as name@example.com.";
  } else if (!contactForm.elements.name.value.trim() || !contactForm.elements.message.value.trim()) {
    error = "Please complete your name and message before sending.";
  }

  if (error) {
    event.preventDefault();
    formMessage.textContent = error;
    formMessage.className = "form-message error";
    if (!email || !emailLooksValid) emailInput.focus();
    return;
  }

  formMessage.textContent = "Email looks valid. Opening your email app…";
  formMessage.className = "form-message success";
});

emailInput.addEventListener("input", () => {
  formMessage.textContent = "";
  formMessage.className = "form-message";
});
