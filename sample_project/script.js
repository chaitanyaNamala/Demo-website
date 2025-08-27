/* ================================
   SETTINGS (replace email below)
=================================== */
const TO_EMAIL = "your.email@example.com"; // <-- put your real address here

/* ========== Utilities ========== */
function setCookie(name, value, days = 365) {
  const d = new Date();
  d.setTime(d.getTime() + days*24*60*60*1000);
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${d.toUTCString()};path=/;SameSite=Lax`;
}
function getCookie(name) {
  return document.cookie.split("; ").reduce((acc, c) => {
    const [k, v] = c.split("=");
    acc[k] = decodeURIComponent(v || "");
    return acc;
  }, {})[name];
}
function $(sel) { return document.querySelector(sel); }

/* ========== Theme (cookie) ========== */
function applyTheme(theme) {
  const dark = theme === "dark";
  document.body.classList.toggle("dark", dark);
  const toggle = $("#themeToggle");
  if (toggle) toggle.checked = dark;
}
function initTheme() {
  const saved = getCookie("theme") || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(saved);
  const toggle = $("#themeToggle");
  if (toggle) {
    toggle.addEventListener("change", (e) => {
      const theme = e.target.checked ? "dark" : "light";
      applyTheme(theme);
      setCookie("theme", theme);
    });
  }
}

/* ========== Accessibility (localStorage) ========== */
function initA11y() {
  const sizeSel = $("#fontSize");
  const colorInput = $("#fontColor");

  const savedSize = localStorage.getItem("a11y_fontSize") || "100";
  const savedColor = localStorage.getItem("a11y_fontColor") || "";

  document.documentElement.style.setProperty("--base-size", savedSize + "%");
  document.documentElement.style.setProperty("--custom-text", savedColor);

  if (sizeSel) {
    sizeSel.value = savedSize;
    sizeSel.addEventListener("change", () => {
      document.documentElement.style.setProperty("--base-size", sizeSel.value + "%");
      localStorage.setItem("a11y_fontSize", sizeSel.value);
    });
  }
  if (colorInput) {
    if (savedColor) colorInput.value = savedColor;
    document.body.classList.add("text-custom");
    colorInput.addEventListener("input", () => {
      document.documentElement.style.setProperty("--custom-text", colorInput.value);
      localStorage.setItem("a11y_fontColor", colorInput.value);
    });
  }
}

/* ========== Blog (localStorage) ========== */
const LS_KEY = "portfolio_blog_posts";

function readPosts() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; }
  catch { return []; }
}
function writePosts(posts) {
  localStorage.setItem(LS_KEY, JSON.stringify(posts));
}
function renderPosts() {
  const wrap = $("#posts");
  if (!wrap) return;
  const posts = readPosts();
  wrap.innerHTML = "";
  posts.forEach(p => {
    const el = document.createElement("article");
    el.className = "post";
    el.innerHTML = `
      <h3>${p.title}</h3>
      <div class="meta">${new Date(p.createdAt).toLocaleString()}</div>
      <p>${p.content.replace(/\n/g, "<br>")}</p>
    `;
    wrap.appendChild(el);
  });
}
function initBlogPage() {
  const form = $("#blogForm");
  if (!form) return;
  renderPosts();
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = $("#postTitle").value.trim();
    const content = $("#postContent").value.trim();
    if (!title || !content) return;

    const posts = readPosts();
    // Unshift so newest is at the TOP
    posts.unshift({ title, content, createdAt: Date.now() });
    writePosts(posts);
    $("#postTitle").value = "";
    $("#postContent").value = "";
    renderPosts();
  });
}

/* ========== Contact (mailto) ========== */
function initContactPage() {
  const form = $("#contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cName").value.trim();
    const fromEmail = $("#cEmail").value.trim();
    const subject = $("#cSubject").value.trim();
    const message = $("#cMessage").value.trim();

    // Build the email body
    const body =
      `Name: ${name}\nEmail: ${fromEmail}\n\n${message}`;

    const mailto = `mailto:${encodeURIComponent(TO_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    // Open the user's default mail app with pre-filled fields
    window.location.href = mailto;
  });
}

/* ========== Common ========== */
function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initA11y();
  setYear();

  const page = document.body.dataset.page;
  if (page === "blog") initBlogPage();
  if (page === "contact") initContactPage();
});
