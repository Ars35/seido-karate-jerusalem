'use strict';
// Add another entry here to introduce a new logo and theme.
const themes = [
  { name: 'blue', logo: 'logo-1.webp', color: '#102c63' },
  { name: 'mono', logo: 'logo-2.webp', color: '#22252a' },
  { name: 'minimal', logo: 'logo-3.webp', color: '#e6e1d8' },
  { name: 'crest', logo: 'logo-4.webp', color: '#285b80' },
  { name: 'gold', logo: 'logo-5.webp', color: '#1b1916' },
  { name: 'sport', logo: 'logo-6.webp', color: '#1456c5' }
];
const logo = document.getElementById('club-logo');
const switchButton = document.getElementById('theme-switch');
const meta = document.querySelector('meta[name="theme-color"]');
const storageKey = 'seido-jerusalem-last-theme';
let last = -1;
try {
  const saved = sessionStorage.getItem(storageKey);
  if (saved !== null) last = Number(saved);
} catch (_) { /* Private browsing may disable storage. */ }
let active = -1;
function setTheme(index) {
  const theme = themes[index];
  if (!theme) return;
  active = index;
  document.documentElement.dataset.theme = theme.name;
  logo.src = `assets/logos/${theme.logo}`;
  meta.content = theme.color;
  try { sessionStorage.setItem(storageKey, String(index)); } catch (_) {}
}
function randomExcept(previous) {
  const choices = themes.map((_, i) => i).filter(i => i !== previous);
  return choices[Math.floor(Math.random() * choices.length)];
}
// Keep the first load random, and avoid repeating the previous theme in the same tab.
setTheme(randomExcept(last));
switchButton.hidden = false;
switchButton.addEventListener('click', () => setTheme((active + 1) % themes.length));
