const search = document.querySelector('#search');
const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.material')];
const count = document.querySelector('#results');
const empty = document.querySelector('#empty');
let group = 'all';

function normalize(value) {
  return value.normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase();
}

function update() {
  const words = normalize(search.value.trim()).split(/\s+/);
  let visible = 0;
  for (const card of cards) {
    const matches = words.every(word => normalize(card.textContent).includes(word));
    card.hidden = !matches || (group !== 'all' && card.dataset.group !== group);
    visible += Number(!card.hidden);
  }
  count.textContent = visible === 1 ? 'ملف واحد' : visible === 0 ? 'لا توجد نتائج' : new Intl.NumberFormat('ar-SA').format(visible) + ' ملفات';
  empty.hidden = visible !== 0;
}

search.addEventListener('input', update);
for (const filter of filters) {
  filter.addEventListener('click', () => {
    group = filter.dataset.filter;
    for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
    update();
  });
}
