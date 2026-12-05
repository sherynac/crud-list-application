// Auth.js
import { createLogin } from '../pages/Login.js';
import { createSignUp } from '../pages/SignUp.js';

export function renderAuth(container = document.getElementById('app'), { onLogin, onSignUp } = {}) {
  // Shared section + left container, created once
  const section = document.createElement('section');
  section.id = 'login';
  section.className = 'login';

  const left = document.createElement('div');
  left.className = 'left-container';

  const img = document.createElement('img');
  img.src = 'assets/login.gif';
  img.alt = '';
  left.appendChild(img);

  section.appendChild(left);
  container.replaceChildren(section);

  // Only the right side gets swapped
  let right = null;

  function show(newRight) {
    if (right) right.replaceWith(newRight);
    else section.appendChild(newRight);
    right = newRight;
  }

  function showLogin() {
    show(createLogin({ onLogin, onShowSignUp: showSignUp }));
  }

  function showSignUp() {
    show(createSignUp({ onSignUp, onShowLogin: showLogin }));
  }

  showLogin();

  return { showLogin, showSignUp };
}