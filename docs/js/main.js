'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const logo = document.getElementById('logo');
  if (logo) requestAnimationFrame(() => logo.classList.add('visible'));
});
