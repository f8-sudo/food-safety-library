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

const filterButtons = [...document.querySelectorAll('[data-filter]')];
const materials = [...document.querySelectorAll('.material')];
const results = document.querySelector('#results');
const numberFormat = new Intl.NumberFormat('ar-SA');
const activeClass = 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20';
const idleClass = 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-emerald-900/10 dark:border-emerald-400/15 hover:bg-emerald-50 dark:hover:bg-slate-800';

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    for (const filter of filterButtons) {
      const selected = filter === button;
      filter.setAttribute('aria-pressed', String(selected));
      filter.classList.remove(...(selected ? idleClass : activeClass).split(' '));
      filter.classList.add(...(selected ? activeClass : idleClass).split(' '));
    }
    let visible = 0;
    for (const material of materials) {
      material.hidden = button.dataset.filter !== 'all' && material.dataset.group !== button.dataset.filter;
      visible += Number(!material.hidden);
    }
    results.textContent = visible === 2 ? 'عرض ملفين تدريبيين' : 'عرض ' + numberFormat.format(visible) + ' ملفات تدريبية';
  });
}
