// 1. Mobile menu: add or remove the "open" class
const menuButton = document.querySelector('#menu');
const links = document.querySelector('#links');
menuButton.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', links.classList.toggle('open'));
});
links.addEventListener('click', () => {
  links.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
});
document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#form');
const statusText = document.querySelector('#status');

// Company slider: each arrow click moves exactly one name
const track = document.querySelector('.logos');
function slide(direction) {
  const step = track.firstElementChild.offsetWidth + 16; // card width + gap
  const end = track.scrollWidth - track.clientWidth;
  let target = track.scrollLeft + direction * step;
  if (direction > 0 && track.scrollLeft >= end - 5) target = 0; // back to start
  if (direction < 0 && track.scrollLeft <= 5) target = end; // jump to end
  track.scrollTo({ left: target, behavior: 'smooth' });
}
document.querySelector('#prev').addEventListener('click', () => slide(-1));
document.querySelector('#next').addEventListener('click', () => slide(1));

// 2. Send the form to the backend. The browser first checks required fields and email.
form.addEventListener('submit', async (event) => {
  event.preventDefault(); // stay on the page
  const button = form.querySelector('button');
  button.disabled = true;
  statusText.textContent = 'Sending...';
  try {
    // fetch() is how the frontend talks to the backend
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const result = await response.json();
    statusText.textContent = result.message;
    if (response.ok) form.reset();
  } catch (error) {
    statusText.textContent = 'Message not sent. Please try WhatsApp.';
  }
  button.disabled = false;
});

// Hide the loading logo once the whole page has loaded
window.addEventListener('load', () => document.querySelector('#loader').classList.add('done'));
