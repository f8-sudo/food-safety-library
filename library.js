const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.material')];
const count = document.querySelector('#results');
const empty = document.querySelector('#empty');
let group = 'all';

function update() {
  let visible = 0;
  for (const card of cards) {
    card.hidden = group !== 'all' && card.dataset.group !== group;
    visible += Number(!card.hidden);
  }
  count.textContent = visible === 1 ? 'ملف واحد' : visible === 0 ? 'لا توجد نتائج' : new Intl.NumberFormat('ar-SA').format(visible) + ' ملفات';
  empty.hidden = visible !== 0;
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    group = filter.dataset.filter;
    for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
    update();
  });
}
