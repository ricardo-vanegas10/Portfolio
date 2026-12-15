"use strict";
const translations = [...document.querySelectorAll('[data-es]')];
translations.forEach(el => { el.dataset.en = el.textContent; });
function setLanguage(lang) {
  document.documentElement.lang = lang;
  translations.forEach(el => { el.textContent = el.dataset[lang]; });
  document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  document.title = lang === 'es' ? 'Ricardo Vanegas | Desarrollador Front-End Junior' : 'Ricardo Vanegas | Junior Front-End Developer';
}
document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
