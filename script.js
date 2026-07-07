document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');

  if (!form) return;

  form.addEventListener('submit', (event) => {
    const email = document.getElementById('email').value.trim();
    const confirmEmail = document.getElementById('confirm-email').value.trim();

    if (email !== confirmEmail) {
      event.preventDefault();
      alert('Email addresses do not match. Please enter the same email in both fields.');
    }
  });
});
