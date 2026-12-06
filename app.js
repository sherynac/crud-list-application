import { Auth } from "./pages/Auth.js";

new Auth(document.getElementById("app"), {
  onLogin: ({ username, password, remember }) => {
    console.log("Logging in", username, remember);
  },
  onSignUp: ({ username, email, password }) => {
    console.log("Signing up", username);
  },
});