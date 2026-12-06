import { Auth } from "./pages/Auth.js";
import { Products } from "./pages/Products.js";
import { authService } from "./services/authService.js";

const root = document.getElementById("app");

function showAuth() {
  root.classList.remove("shop");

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
        showShop();
      } catch (err) {
        alert(err.message);
      }
    },
  });
}

function showShop() {
  root.classList.add("shop");

  const user = authService.getCurrentUser();
  const page = new Products({
    username: user?.username,
    onLogout: () => {
      authService.logout();
      showAuth();
    },
    onAddProduct: () => console.log("Open add product form"),
  });

  root.replaceChildren(page.container);
}

// Skip the login screen if a session already exists
if (authService.getCurrentUser()) showShop();
else showAuth();