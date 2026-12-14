document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  menuButton?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '✕' : '☰';
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    if (menuButton) menuButton.textContent = '☰';
  }));
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const form = document.getElementById('enquiry-form');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      'Assalam-o-Alaikum Japan Electronics!',
      'Name: ' + data.get('name'),
      'Phone: ' + data.get('phone'),
      'Product/repair: ' + data.get('item'),
      'Details: ' + (data.get('message') || '')
    ].join('\n');
    window.open('https://wa.me/923005620802?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
    const success = document.getElementById('form-success');
    if (success) success.hidden = false;
  });
});