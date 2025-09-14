// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle with persistence
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function applyTheme(theme){
  root.setAttribute('data-bs-theme', theme);
  localStorage.setItem('theme', theme);
  themeIcon.className = theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars';
}

const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme || 'light');

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-bs-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// Smooth scroll offset fix for fixed navbar
const navHeight = document.getElementById('mainNav').offsetHeight;
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    const targetId = this.getAttribute('href');
    if(targetId.length > 1){
      const el = document.querySelector(targetId);
      if(el){
        e.preventDefault();
        const y = el.getBoundingClientRect().top + window.pageYOffset - (navHeight - 1);
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  });
});





document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        status.textContent = "✅ Thanks! Your message has been sent.";
        status.style.color = "green";
        form.reset();
      } else {
        status.textContent = "❌ Oops! Something went wrong. Please try again.";
        status.style.color = "red";
      }
    } catch (error) {
      status.textContent = "⚠ Network error. Please check your connection and try again.";
      status.style.color = "red";
    }
  });
});