import { formatNow, itemsPhrase, namesList } from './messages.js';

const localeEl = document.getElementById('locale');
const countEl = document.getElementById('count');
const pluralOut = document.getElementById('plural-out');
const listOut = document.getElementById('list-out');
const dateOut = document.getElementById('date-out');

const NAMES = {
  en: ['pin', 'map', 'guide'],
  ru: ['булавка', 'карта', 'гид'],
  ar: ['دبوس', 'خريطة', 'دليل'],
};

function render() {
  const locale = localeEl.value;
  const count = Number(countEl.value) || 0;
  document.documentElement.lang = locale;
  pluralOut.textContent = itemsPhrase(locale, count);
  listOut.textContent = namesList(locale, NAMES[locale] ?? NAMES.en);
  dateOut.textContent = formatNow(locale);
}

localeEl.addEventListener('change', render);
countEl.addEventListener('input', render);
render();