// Auth.js
import { Login } from "./Login.js";
import { SignUp } from "./SignUp.js";

export class Auth {
  constructor(root, { onLogin, onSignUp } = {}) {
    this.root = root;
    this.onLogin = onLogin;
    this.onSignUp = onSignUp;
    this.current = null; // the right-side view currently shown

    this.initializeElements();
    this.setAttributes();
    this.appendElements();
    this.showLogin();
  }

  // Step 1: Create the shared elements
  initializeElements() {
    this.container = document.createElement("section");
    this.leftContainer = document.createElement("div");
    this.leftImage = document.createElement("img");
  }

  // Step 2: Set attributes
  setAttributes() {
    this.container.id = "login";
    this.container.className = "login";

    this.leftContainer.className = "left-container";

    this.leftImage.src = "assets/login.gif";
    this.leftImage.alt = "";
  }

  // Step 3: Build the shared DOM (left side only, created once)
  appendElements() {
    this.container.append(this.leftContainer);
    this.leftContainer.append(this.leftImage);
    this.root.replaceChildren(this.container);
  }

  // Swap only the right container
  show(view) {
    if (this.current) this.current.container.replaceWith(view.container);
    else this.container.append(view.container);
    this.current = view;
  }

  showLogin() {
    this.show(new Login({
      onLogin: this.onLogin,
      onShowSignUp: () => this.showSignUp(),
    }));
  }

  showSignUp() {
    this.show(new SignUp({
      onSignUp: this.onSignUp,
      onShowLogin: () => this.showLogin(),
    }));
  }
}