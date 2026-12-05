// Login.js
import { createPasswordField } from './PasswordField.js';

export function createLogin({ onLogin, onShowSignUp } = {}) {
  const right = document.createElement('div');
  right.className = 'right-container';

  const title = document.createElement('h1');
  title.textContent = 'Login';

  const form = document.createElement('div');
  form.id = 'login-form';

  // Username
  const usernameBox = document.createElement('div');
  usernameBox.className = 'username-container';

  const usernameLabel = document.createElement('label');
  usernameLabel.htmlFor = 'username';
  usernameLabel.className = 'visually-hidden';
  usernameLabel.textContent = 'Username';

  const usernameInput = document.createElement('input');
  usernameInput.id = 'username';
  usernameInput.name = 'username';
  usernameInput.type = 'text';
  usernameInput.placeholder = 'Enter username';
  usernameInput.autocomplete = 'username';
  usernameInput.required = true;

  usernameBox.append(usernameLabel, usernameInput);

  // Password
  const password = createPasswordField({ id: 'password' });

  // Remember me
  const rememberBox = document.createElement('div');
  rememberBox.className = 'remember-container';

  const rememberInput = document.createElement('input');
  rememberInput.type = 'checkbox';
  rememberInput.id = 'remember-me';
  rememberInput.name = 'rememberMe';

  const rememberLabel = document.createElement('label');
  rememberLabel.htmlFor = 'remember-me';
  rememberLabel.textContent = 'Remember Me';

  rememberBox.append(rememberInput, rememberLabel);

  // Login button
  const loginBtn = document.createElement('button');
  loginBtn.id = 'login-btn';
  loginBtn.type = 'button';
  loginBtn.textContent = 'Login';

  form.append(usernameBox, password.element, rememberBox, loginBtn);

  // Sign up link
  const signupBox = document.createElement('div');
  signupBox.className = 'signup-container';

  const signupDivider = document.createElement('div');
  signupDivider.className = 'signup-divider';

  const signupText = document.createElement('p');
  signupText.textContent = 'New Shopper?';
  signupDivider.appendChild(signupText);

  const signupBtn = document.createElement('button');
  signupBtn.id = 'signup-btn';
  signupBtn.type = 'button';
  signupBtn.textContent = 'Sign Up';

  signupBox.append(signupDivider, signupBtn);

  right.append(title, form, signupBox);

  // Behavior
  function submit() {
    if (!usernameInput.reportValidity() || !password.input.reportValidity()) return;
    if (onLogin) {
      onLogin({
        username: usernameInput.value.trim(),
        password: password.input.value,
        remember: rememberInput.checked,
      });
    }
  }

  loginBtn.addEventListener('click', submit);
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submit();
  });
  signupBtn.addEventListener('click', () => {
    if (onShowSignUp) onShowSignUp();
  });

  return right;
}