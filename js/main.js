'use strict';

function createCard({ title, description, image, url }) {
  const li = document.createElement('li');
  li.className = 'project-card';

  const a = document.createElement('a');
  a.href = url;

  const img = document.createElement('img');
  img.src = image;
  img.alt = `${title} – előnézet`;
  img.loading = 'lazy';

  const body = document.createElement('div');
  body.className = 'project-body';
  const h2 = document.createElement('h2');
  h2.textContent = title;
  const p = document.createElement('p');
  p.textContent = description;
  body.append(h2, p);

  a.append(img, body);
  li.append(a);
  return li;
}

document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('projects');
  (window.PROJECTS || []).forEach((p, i) => {
    const card = createCard(p);
    card.style.animationDelay = `${i * 80}ms`;
    list.append(card);
  });
});
