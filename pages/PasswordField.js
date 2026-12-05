// PasswordField.js
let counter = 0;

export function createPasswordField({ id, placeholder = 'Enter password', autocomplete = 'current-password' } = {}) {
  const fieldId = id || `password-${counter++}`;

  const box = document.createElement('div');
  box.className = 'password-container';

  const label = document.createElement('label');
  label.htmlFor = fieldId;
  label.className = 'visually-hidden';
  label.textContent = placeholder;

  const wrapper = document.createElement('div');
  wrapper.className = 'password-input-wrapper';

  const input = document.createElement('input');
  input.id = fieldId;
  input.name = fieldId;
  input.type = 'password';
  input.placeholder = placeholder;
  input.autocomplete = autocomplete;
  input.required = true;

  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'toggle-password';
  toggleBtn.setAttribute('aria-label', 'Show password');

  const icon = document.createElement('img');
  icon.src = 'assets/hide-icon.png';
  icon.alt = '';
  toggleBtn.appendChild(icon);

  let visible = false;
  toggleBtn.addEventListener('click', () => {
    visible = !visible;
    input.type = visible ? 'text' : 'password';
    toggleBtn.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
    icon.src = visible ? 'assets/show-icon.png' : 'assets/hide-icon.png';
  });

  wrapper.append(input, toggleBtn);
  box.append(label, wrapper);

  return { element: box, input };
}