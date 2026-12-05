// SignUp.js
import { createPasswordField } from './PasswordField.js';

export function createSignUp({ onSignUp, onShowLogin } = {}) {
  const right = document.createElement('div');
  right.className = 'right-container';

  const title = document.createElement('h1');
  title.textContent = 'Sign Up';

  const form = document.createElement('div');
  form.id = 'signup-form';

  // Username
  const usernameBox = document.createElement('div');
  usernameBox.className = 'username-container';

  const usernameLabel = document.createElement('label');
  usernameLabel.htmlFor = 'signup-username';
  usernameLabel.className = 'visually-hidden';
  usernameLabel.textContent = 'Username';

  const usernameInput = document.createElement('input');
  usernameInput.id = 'signup-username';
  usernameInput.name = 'username';
  usernameInput.type = 'text';
  usernameInput.placeholder = 'Choose a username';
  usernameInput.autocomplete = 'username';
  usernameInput.required = true;

  usernameBox.append(usernameLabel, usernameInput);

  // Passwords
  const password = createPasswordField({
    id: 'signup-password',
    placeholder: 'Create password',
    autocomplete: 'new-password',
  });
  password.input.minLength = 8;

  const confirm = createPasswordField({
    id: 'signup-confirm',
    placeholder: 'Confirm password',
    autocomplete: 'new-password',
  });

  // Sign up button
  const signupBtn = document.createElement('button');
  signupBtn.id = 'signup-submit-btn';
  signupBtn.type = 'button';
  signupBtn.textContent = 'Sign Up';

  form.append(usernameBox, password.element, confirm.element, signupBtn);

  // Back to login
  const loginBox = document.createElement('div');
  loginBox.className = 'signup-container';

  const loginDivider = document.createElement('div');
  loginDivider.className = 'signup-divider';

  const loginText = document.createElement('p');
  loginText.textContent = 'Already have an account?';
  loginDivider.appendChild(loginText);

  const loginBtn = document.createElement('button');
  loginBtn.id = 'back-to-login-btn';
  loginBtn.type = 'button';
  loginBtn.textContent = 'Login';

  loginBox.append(loginDivider, loginBtn);

  right.append(title, form, loginBox);

  // Behavior
  function submit() {
    // Passwords must match
    confirm.input.setCustomValidity(
      confirm.input.value !== password.input.value ? 'Passwords do not match' : ''
    );

    const valid =
      usernameInput.reportValidity() &&
      password.input.reportValidity() &&
      confirm.input.reportValidity();
    if (!valid) return;

    if (onSignUp) {
      onSignUp({
        username: usernameInput.value.trim(),
        password: password.input.value,
      });
    }
  }

  signupBtn.addEventListener('click', submit);
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submit();
  });
  loginBtn.addEventListener('click', () => {
    if (onShowLogin) onShowLogin();
  });

  return right;
}