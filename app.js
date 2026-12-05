import { renderAuth } from './components/Auth.js';

renderAuth(document.getElementById('app'), {
  onLogin: ({ username, password, remember }) => {
    console.log('Logging in', username, remember);
  },
  onSignUp: ({ username, email, password }) => {
    console.log('Signing up', username, email);
  },
});