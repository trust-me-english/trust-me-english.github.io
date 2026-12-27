const STORAGE_KEY = 'language';
const PAGES = { ru: './', en: 'en.html', es: 'es.html' };
const RUSSIAN_READERS = ['ru', 'be', 'uk', 'kk', 'ky', 'uz', 'tg', 'hy', 'az', 'ka'];
const isSearchBot = /bot|crawl|spider/i.test(navigator.userAgent);

function preferredLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved in PAGES) return saved;
  const browserLanguage = navigator.language.split('-')[0];
  if (RUSSIAN_READERS.includes(browserLanguage)) return 'ru';
  return browserLanguage === 'es' ? 'es' : 'en';
}

const isMainPage = document.documentElement.lang === 'ru';
if (isMainPage && !isSearchBot && preferredLanguage() !== 'ru') {
  location.replace(PAGES[preferredLanguage()]);
}

document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('.languages');

  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (link) localStorage.setItem(STORAGE_KEY, link.hreflang);
  });
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') menu.open = false;
  });
});
