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

const bookStage = document.querySelector('.book-stage');
const angleButton = document.querySelector('.book-angle');
angleButton.addEventListener('click', () => {
  const showSpine = bookStage.toggleAttribute('data-spine');
  angleButton.setAttribute('aria-pressed', String(showSpine));
});
angleButton.hidden = false;

const sample = document.querySelector('.sample-card');
const sampleQuestion = sample.querySelector('.sample-question');
const sampleFallback = sample.querySelector('details');
const sampleAnswer = sampleFallback.querySelector('#sample-answer');
const reviewFaces = sample.querySelector('.review-faces');
const reviewButton = sample.querySelector('.review-button');

sampleAnswer.classList.add('review-face', 'review-back');
reviewFaces.append(sampleAnswer);
sample.setAttribute('data-enhanced', '');
sampleFallback.hidden = true;
reviewButton.hidden = false;

function showAnswer(visible) {
  sample.classList.toggle('is-flipped', visible);
  sampleQuestion.setAttribute('aria-hidden', String(visible));
  sampleAnswer.setAttribute('aria-hidden', String(!visible));
  reviewButton.setAttribute('aria-expanded', String(visible));
  reviewButton.textContent = visible ? 'أعد عرض السؤال' : 'اقلب البطاقة';
}

showAnswer(sampleFallback.open);
reviewButton.addEventListener('click', () => showAnswer(!sample.classList.contains('is-flipped')));
