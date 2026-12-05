import { renderLogin } from './pages/Login.js';

renderLogin(document.getElementById('app'), {
  onLogin: ({ username, password, remember }) => {
    console.log('Logging in', username, remember);
  },
  onSignUp: () => {
    console.log('Go to sign up');
  },
});