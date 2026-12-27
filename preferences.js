const root = document.documentElement;
const language = document.querySelector('#language');
const theme = document.querySelector('#theme');
const translations = document.querySelectorAll('[data-zh]');
const nav = document.querySelectorAll('nav a');
const projects = document.querySelector('#projects');
const englishTitle = document.title;

for (const item of translations) item.dataset.en = item.textContent;

function render(chinese, dark) {
  root.lang = chinese ? 'zh-CN' : 'en';
  document.title = chinese ? 'Hanqing Tong — 计算机视觉与语言模型' : englishTitle;
  language.lang = chinese ? 'en' : 'zh-CN';
  language.setAttribute('aria-label', chinese ? 'Switch to English' : '切换到中文');
  for (const item of translations) {
    item.textContent = chinese ? item.dataset.zh : item.dataset.en;
  }
  root.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
  theme.setAttribute('aria-label', chinese ? '深色模式' : 'Dark mode');
}

function update(chinese, dark) {
  render(chinese, dark);
  try {
    localStorage.setItem('homepage-language', root.lang);
    localStorage.setItem('homepage-theme', dark ? 'dark' : 'light');
  } catch {
    // The controls still work when the browser blocks storage.
  }
}

try {
  render(localStorage.getItem('homepage-language') === 'zh-CN',
    localStorage.getItem('homepage-theme') === 'dark');
} catch {
  render(false, false);
}
language.addEventListener('click', () => update(root.lang === 'en', root.classList.contains('dark')));
theme.addEventListener('click', () => update(root.lang !== 'en', !root.classList.contains('dark')));
document.querySelector('.options').hidden = false;

function highlightSection() {
  const inProjects = window.scrollY > 0 && projects.getBoundingClientRect().top < innerHeight / 2;
  nav[Number(!inProjects)].removeAttribute('aria-current');
  nav[Number(inProjects)].setAttribute('aria-current', 'location');
}
highlightSection();
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
