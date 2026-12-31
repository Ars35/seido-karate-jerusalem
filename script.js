'use strict';

const root = document.documentElement;
const choices = document.querySelectorAll('[data-choice]');

function setTheme(choice) {
  root.dataset.theme = choice === 'gold' ? 'gold' : 'red';
  choices.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.choice === root.dataset.theme));
  });
}

setTheme(new URLSearchParams(location.search).get('theme'));
document.querySelector('.themes').hidden = false;
choices.forEach(button => button.addEventListener('click', () => {
  setTheme(button.dataset.choice);
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    const url = new URL(location.href);
    if (root.dataset.theme === 'red') url.searchParams.delete('theme');
    else url.searchParams.set('theme', 'gold');
    history.replaceState(null, '', url);
  }
}));

// Open the correct WhatsApp draft. The visitor decides whether to send it.
document.querySelectorAll('a[data-message]').forEach(link => {
  const url = new URL(link.href);
  url.searchParams.set('text', link.dataset.message);
  link.href = url.href;
});
