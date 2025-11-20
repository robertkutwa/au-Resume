document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle');
  const copyEmail = document.getElementById('copyEmail');
  const printBtn = document.getElementById('printBtn');
  const emailEl = document.getElementById('email');

  // Initialize theme from localStorage
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');

  function updateThemeIcons() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const moon = themeToggle.querySelector('.icon-moon');
    const sun = themeToggle.querySelector('.icon-sun');
    if (moon && sun) {
      if (isDark) {
        moon.classList.add('icon--hidden');
        sun.classList.remove('icon--hidden');
        themeToggle.setAttribute('aria-pressed', 'true');
        themeToggle.title = 'Switch to light mode';
      } else {
        moon.classList.remove('icon--hidden');
        sun.classList.add('icon--hidden');
        themeToggle.setAttribute('aria-pressed', 'false');
        themeToggle.title = 'Switch to dark mode';
      }
    }
  }
  updateThemeIcons();

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
    updateThemeIcons();
  });

  copyEmail.addEventListener('click', async () => {
    const text = emailEl ? emailEl.textContent.trim() : '';
    const clipIcon = copyEmail.querySelector('.icon-clipboard');
    const okIcon = copyEmail.querySelector('.icon-check');
    try {
      await navigator.clipboard.writeText(text);
      if (clipIcon && okIcon) {
        clipIcon.classList.add('icon--hidden');
        okIcon.classList.remove('icon--hidden');
        setTimeout(() => {
          okIcon.classList.add('icon--hidden');
          clipIcon.classList.remove('icon--hidden');
        }, 1500);
      }
    } catch (err) {
      console.error('Copy failed', err);
      alert('Copy failed — email: ' + text);
    }
  });

  printBtn.addEventListener('click', () => window.print());
});
