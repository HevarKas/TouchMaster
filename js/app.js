const App = (() => {

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next    = current === "dark" ? "light" : "dark";
    applyTheme(next);
    Storage.update({ theme: next });
  }

  function navigate(page, params = {}) {
    const url = new URL(page, window.location.origin + window.location.pathname.replace(/[^/]*$/, ""));
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    window.location.href = url.toString();
  }

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}h ${m}m`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  }

  function formatNumber(n) {
    return n.toLocaleString();
  }

  function toast(message, type = "info", duration = 3000) {
    const container = document.getElementById("toast-container") || createToastContainer();
    const el = document.createElement("div");
    el.className = `toast toast-${type}`;
    el.textContent = message;
    container.appendChild(el);
    requestAnimationFrame(() => el.classList.add("toast-show"));
    setTimeout(() => {
      el.classList.remove("toast-show");
      el.addEventListener("transitionend", () => el.remove());
    }, duration);
  }

  function createToastContainer() {
    const c = document.createElement("div");
    c.id = "toast-container";
    document.body.appendChild(c);
    return c;
  }

  function init() {
    const data = Storage.load();
    applyTheme(data.theme);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => document.body.classList.add("theme-ready"));
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    const links = document.querySelectorAll(".nav-link");
    links.forEach(link => {
      if (link.href && window.location.pathname.endsWith(link.getAttribute("href").split("?")[0])) {
        link.classList.add("active");
      }
    });

    const startBtn    = document.getElementById("btn-start");
    const continueBtn = document.getElementById("btn-continue");

    if (startBtn) {
      startBtn.addEventListener("click", () => navigate("practice.html", { lesson: 1 }));
    }
    if (continueBtn) {
      if (data.completedLessons.length > 0) {
        continueBtn.style.display = "";
        continueBtn.addEventListener("click", () =>
          navigate("practice.html", { lesson: data.currentLesson })
        );
      } else {
        continueBtn.style.display = "none";
      }
    }
  }

  return { init, applyTheme, toggleTheme, navigate, getParam, formatTime, formatNumber, toast };
})();

document.addEventListener("DOMContentLoaded", App.init);
