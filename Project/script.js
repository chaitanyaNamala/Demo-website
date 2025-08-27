const TO_EMAIL = "namalachaitanya9@gmail.com";

// Theme (dark/light)
let currentTheme =
  localStorage.getItem("portfolio-theme") ||
  (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");

function applyTheme() {
  document.documentElement.setAttribute("data-theme", currentTheme);
  const slider = document.getElementById("themeSlider");
  if (slider) slider.classList.toggle("dark", currentTheme === "dark");
}
function toggleTheme() {
  currentTheme = currentTheme === "light" ? "dark" : "light";
  localStorage.setItem("portfolio-theme", currentTheme);
  applyTheme();
}


// Accessibility Controls
function initA11y() {

  //const sizeSel = $("#fontSize");
  //const colorInput = $("#fontColor");

  const sizeSel = document.getElementById("fontSize");
  const colorInput = document.getElementById("fontColor");


  const savedSize = localStorage.getItem("a11y_fontSize") || "100";
  const savedColor = localStorage.getItem("a11y_fontColor") || "";

  document.documentElement.style.setProperty("--base-size", savedSize + "%");
  if(savedColor) {
    document.documentElement.style.setProperty("--custom-text", savedColor);
    document.body.classList.add("text-custom");
  }
  

  if (sizeSel) {
    sizeSel.value = savedSize;
    sizeSel.addEventListener("change", () => {
      document.documentElement.style.setProperty("--base-size", sizeSel.value + "%");
      localStorage.setItem("a11y_fontSize", sizeSel.value);
    });
  }
  if (colorInput) {
    if (savedColor) colorInput.value = savedColor;
    
    colorInput.addEventListener("input", () => {
      document.documentElement.style.setProperty("--custom-text", colorInput.value);
      document.body.classList.add("text-custom");
      localStorage.setItem("a11y_fontColor", colorInput.value);
    });
  }
}

//Blog Page
const LS_KEY = "portfolio_blog_posts";

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
}

function readPosts() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; }
  catch { return []; }
}
function writePosts(posts) {
  localStorage.setItem(LS_KEY, JSON.stringify(posts));
}

function renderPosts() {
  const wrap = document.getElementById("posts");
  if (!wrap) return;

  const posts = readPosts();
  if (posts.length === 0) {
    wrap.innerHTML = '<p>No blog posts yet. Create your post above!</p>';
    updateBlogStats(posts);
    return;
  }

  wrap.innerHTML = "";
  posts.forEach((p) => {
    const el = document.createElement("article");
    el.className = "blog-post";
    el.innerHTML = `
      <h3>${escapeHtml(p.title)}</h3>
      <div class="meta">Posted on ${new Date(p.createdAt).toLocaleString()}</div>
      <div class="content">${escapeHtml(p.content).replace(/\n/g, "<br>")}</div>
    `;
    wrap.appendChild(el);
  });

  updateBlogStats(posts);
}

function initBlogPage() {
  const form = document.getElementById("blogForm");
  if (!form) return;

  // initial render
  renderPosts();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("postTitle").value.trim();
    const content = document.getElementById("postContent").value.trim();
    if (!title || !content) return;

    const posts = readPosts();

    // NEWEST AT TOP:
    posts.unshift({ title, content, createdAt: Date.now() });

    writePosts(posts);
    form.reset();
    renderPosts();
    alert("Blog published successfully!");
  });
}

function updateBlogStats(posts = []) {
  const totalEl = document.getElementById("totalPosts");
  const recentEl = document.getElementById("recentPosts");
  if (totalEl) totalEl.textContent = posts.length;

  if (recentEl) {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    const count = posts.filter((p) => {
      const d = new Date(p.createdAt);
      return d.getMonth() === month && d.getFullYear() === year;
    }).length;
    recentEl.textContent = count;
  }
}

// Contact Page
function initContactPage() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const fromEmail = document.getElementById("cEmail").value.trim();
    const subject = document.getElementById("cSubject").value.trim();
    const message = document.getElementById("cMessage").value.trim();

    const body = `Name: ${name}\nEmail: ${fromEmail}\n\n${message}`;
    const mailto = `mailto:${encodeURIComponent(TO_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });
}

function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  // Theme
  applyTheme();
  const slider = document.getElementById("themeSlider");
  if (slider) slider.addEventListener("click", toggleTheme);

  // Accessibility
  initA11y();

  // Pages
  const page = document.body.dataset.page;
  if (page === "blog") initBlogPage();
  if (page === "contact") initContactPage();

  setYear();
});

