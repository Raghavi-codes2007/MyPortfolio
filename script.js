const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const passwordInput = document.getElementById("password");
const showPasswordButton = document.getElementById("show-password");
if (passwordInput && showPasswordButton) {
  showPasswordButton.addEventListener("click", () => {
    const showing = passwordInput.type === "text";
    passwordInput.type = showing ? "password" : "text";
    showPasswordButton.textContent = showing ? "SHOW" : "HIDE";
    showPasswordButton.setAttribute("aria-label", showing ? "Show password" : "Hide password");
  });
}

const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");
if (loginForm && loginMessage) {
  loginForm.addEventListener("submit", event => {
    event.preventDefault();
    loginMessage.textContent = "This is a portfolio sign-in demo. Secure account authentication has not been connected.";
  });
}
