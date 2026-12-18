// 1. Saved theme (remembered with localStorage)
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.setAttribute("data-theme", savedTheme);

const themeBtn = document.getElementById("theme-toggle");
if (themeBtn) {
  const label = () => {
    themeBtn.textContent = root.getAttribute("data-theme") === "dark" ? "Light mode" : "Dark mode";
  };
  label();
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    label();
  });
}

// 2. Mobile menu toggle
const menuBtn = document.getElementById("menu-toggle");
const menuList = document.getElementById("nav-list");
if (menuBtn && menuList) {
  menuBtn.addEventListener("click", () => {
    const open = menuList.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
}

// 3. Project filter
const filterButtons = document.querySelectorAll(".filters button");
const projects = document.querySelectorAll(".project");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    projects.forEach((p) => {
      p.hidden = !(type === "all" || p.dataset.type === type);
    });
  });
});

// 4. Contact form validation
const form = document.getElementById("contact-form");
if (form) {
  const showError = (input, message) => {
    const err = document.getElementById(input.id + "-error");
    err.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements["name"];
    const email = form.elements["email"];
    const message = form.elements["message"];
    const okName = showError(name, name.value.trim().length < 2 ? "Enter your name (at least 2 letters)." : "");
    const okEmail = showError(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? "" : "Enter a valid email, like you@example.com.");
    const okMsg = showError(message, message.value.trim().length < 10 ? "Write at least 10 characters." : "");
    const status = document.getElementById("form-status");
    if (okName && okEmail && okMsg) {
      status.textContent = "Thanks, " + name.value.trim() + ". Your message passed all the checks. (This practice form does not send email, so please use the email address above.)";
      form.reset();
    } else {
      status.textContent = "Fix the highlighted fields and try again.";
    }
  });
}
