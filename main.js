// Placeholder for interactive behavior (e.g. form submission, button actions)
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    console.log('Button clicked:', btn.textContent.trim());
  });
});
