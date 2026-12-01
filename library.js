const themeButton = document.querySelector('#theme-toggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let choice;
try {
  choice = localStorage.getItem('fsl-theme');
} catch {
  // The system theme remains available when storage is disabled.
}

function applyTheme() {
  const dark = choice === 'dark' || (!choice && systemTheme.matches);
  document.documentElement.classList.toggle('dark', dark);
  themeButton.setAttribute('aria-pressed', String(dark));
}

themeButton.addEventListener('click', () => {
  choice = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
  applyTheme();
  try {
    localStorage.setItem('fsl-theme', choice);
  } catch {
    // The current page still reflects the selection.
  }
});
systemTheme.addEventListener('change', applyTheme);
applyTheme();
