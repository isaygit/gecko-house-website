document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
  }

  // The enquiry form needs a real form endpoint before it can send messages.
  const form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      if (form.getAttribute('action') === '#') {
        event.preventDefault();
        const feedback = document.getElementById('form-feedback');
        feedback.textContent = 'This demo form is not connected yet. Please configure Formspree or your booking enquiry service before publishing.';
      }
    });
  }
});
