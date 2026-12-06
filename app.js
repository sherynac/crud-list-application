import { Auth } from "./pages/Auth.js";
import { authService } from "./services/authService.js";

const root = document.getElementById("app");

const auth = new Auth(root, {
  onSignUp: ({ username, password }) => {
    try {
      authService.signUp({ username, password });
      auth.showLogin();
    } catch (err) {
      alert(err.message);
    }
  },
  onLogin: ({ username, password, remember }) => {
    try {
      authService.login({ username, password, remember });
      // render the shopping page here
    } catch (err) {
      alert(err.message);
    }
  },
});