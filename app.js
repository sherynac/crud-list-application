import { Auth } from "./pages/Auth.js";
import { Products } from "./pages/Products.js";
import { authService } from "./services/authService.js";
import { ConfirmModal } from "./components/ConfirmModal.js";

const root = document.getElementById("app");

function showAuth() {
  root.classList.remove("shop");

  const auth = new Auth(root, {
    onSignUp: async ({ username, password }) => {
      await authService.signUp({ username, password });
      auth.showLogin();
    },
    onLogin: async ({ username, password, remember }) => {
      await authService.login({ username, password, remember });
      showShop();
    },
  });
}

function showShop() {
  root.classList.add("shop");

  const user = authService.getCurrentUser();
  const page = new Products({
    username: user?.username,
    onLogout: () => {
      new ConfirmModal({
        title: "Log out?",
        icon: "./assets/logout-pic.png",
        message: "Are you sure you want to logout?",
        confirmText: "Logout",
        onConfirm: () => {
          authService.logout();
          showAuth();
        },
      }).open();
    },
    onAddProduct: () => console.log("Open add product form"),
  });

  root.replaceChildren(page.container);
}

// Skip the login screen if a session already exists
if (authService.getCurrentUser()) showShop();
else showAuth();