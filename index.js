// Auto year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// 🌙 Dark Mode Toggle
(function () {
  const KEY = 'color-scheme';
  const btn = document.getElementById('toggleTheme');
  btn.addEventListener('click', () => {
    const root = document.documentElement;
    const isDark = root.classList.toggle('dark');
    localStorage.setItem(KEY, isDark ? 'dark' : 'light');
  });
})();

// ✉️ Custom Form Validation
(function () {
  const form = document.getElementById('contactForm');
  const fields = ['name', 'email'].map(id => document.getElementById(id));

  function setError(input, message = '') {
    const errorId = input.dataset.errorTarget;
    const errorEl = errorId ? document.getElementById(errorId) : null;
    input.setCustomValidity(message);
    if (errorEl) {
      if (message) {
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
        input.classList.add('ring-2', 'ring-red-500', 'border-red-500');
      } else {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
        input.classList.remove('ring-2', 'ring-red-500', 'border-red-500');
      }
    }
  }

  function validateName() {
    const input = document.getElementById('name');
    const value = input.value.trim();
    if (!value) return setError(input, 'Please enter your name.');
    if (value.length < 2) return setError(input, 'Name must be at least 2 characters.');
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' \-]{2,}$/.test(value))
      return setError(input, 'Only letters, spaces, hyphens, and apostrophes allowed.');
    setError(input);
  }

  function validateEmail() {
    const input = document.getElementById('email');
    const value = input.value.trim();
    if (!value) return setError(input, 'Please enter your email address.');
    if (!input.checkValidity())
      return setError(input, 'Enter a valid email (e.g. name@example.com).');
    setError(input);
  }

  document.getElementById('name').addEventListener('input', validateName);
  document.getElementById('name').addEventListener('blur', validateName);
  document.getElementById('email').addEventListener('input', validateEmail);
  document.getElementById('email').addEventListener('blur', validateEmail);

  form.addEventListener('submit', e => {
    validateName();
    validateEmail();
    const invalid = fields.find(f => !f.checkValidity());
    if (invalid) {
      e.preventDefault();
      invalid.reportValidity();
      invalid.focus();
      return;
    }
    e.preventDefault();
    const success = document.getElementById('formSuccess');
    success.textContent = '✅ Thanks! Your message was validated successfully.';
    success.classList.remove('hidden');
    form.reset();
    fields.forEach(f => setError(f));
  });
})();
