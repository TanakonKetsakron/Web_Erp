document.addEventListener('DOMContentLoaded', function() {
  const btn = document.querySelector('.nav-toggle');
  const body = document.body;

  if (!btn) return;

  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    body.classList.toggle('nav-open');
  });

  // Close when clicking a nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => body.classList.remove('nav-open'));
  });

  // Click outside to close
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar') && body.classList.contains('nav-open')) {
      body.classList.remove('nav-open');
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) {
      body.classList.remove('nav-open');
    }
  });
});
