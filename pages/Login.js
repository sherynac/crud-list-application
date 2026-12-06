import { PasswordField } from "../components/PasswordField.js";

export class Login {
  constructor({ onLogin, onShowSignUp } = {}) {
    this.onLogin = onLogin;
    this.onShowSignUp = onShowSignUp;

    this.initializeElements();
    this.setAttributes();
    this.appendElements();
    this.addEventListeners();
  }

  // Step 1: Create elements
  initializeElements() {
    this.container = document.createElement("div");
    this.title = document.createElement("h1");
    this.form = document.createElement("div");

    this.usernameBox = document.createElement("div");
    this.usernameLabel = document.createElement("label");
    this.usernameInput = document.createElement("input");

    this.password = new PasswordField({ id: "login-password", label: "Password"});

    this.rememberBox = document.createElement("div");
    this.rememberInput = document.createElement("input");
    this.rememberLabel = document.createElement("label");

    this.loginBtn = document.createElement("button");

    this.signupBox = document.createElement("div");
    this.signupDivider = document.createElement("div");
    this.signupText = document.createElement("p");
    this.signupBtn = document.createElement("button");

    this.usernameError = document.createElement("p");
    this.formError = document.createElement("p");
  }

  // Step 2: Set attributes
  setAttributes() {
    this.container.className = "right-container";

    this.title.textContent = "Login";

    this.form.id = "login-form";

    this.usernameBox.className = "username-container";
    this.usernameLabel.htmlFor = "username";
    this.usernameLabel.className = "visually-hidden";
    this.usernameLabel.textContent = "Username";
    this.usernameInput.id = "username";
    this.usernameInput.name = "username";
    this.usernameInput.type = "text";
    this.usernameInput.placeholder = "Enter username";
    this.usernameInput.autocomplete = "username";
    this.usernameInput.required = true;

    this.rememberBox.className = "remember-container";
    this.rememberInput.type = "checkbox";
    this.rememberInput.id = "remember-me";
    this.rememberInput.name = "rememberMe";
    this.rememberLabel.htmlFor = "remember-me";
    this.rememberLabel.textContent = "Remember Me";

    this.loginBtn.id = "login-btn";
    this.loginBtn.type = "button";
    this.loginBtn.textContent = "Login";

    this.signupBox.className = "signup-container";
    this.signupDivider.className = "signup-divider";
    this.signupText.textContent = "New Shopper?";
    this.signupBtn.id = "signup-btn";
    this.signupBtn.type = "button";
    this.signupBtn.textContent = "Sign Up";

    this.usernameError.className = "field-error";
    this.usernameError.id = "username-error";
    this.usernameError.hidden = true;
    this.usernameInput.setAttribute("aria-describedby", "username-error");

    this.formError.className = "form-error";
    this.formError.setAttribute("role", "alert");
    this.formError.hidden = true;
  }

  // Step 3: Build the DOM
  appendElements() {
    this.container.append(this.title);

    this.container.append(this.form);
    this.form.append(this.usernameBox);
    this.usernameBox.append(this.usernameLabel);
    this.usernameBox.append(this.usernameInput);
    this.usernameBox.append(this.usernameError);   // after usernameInput

    this.form.append(this.password.container);
    this.form.append(this.formError);  

    this.form.append(this.rememberBox);
    this.rememberBox.append(this.rememberInput);
    this.rememberBox.append(this.rememberLabel);

    this.form.append(this.loginBtn);

    this.container.append(this.signupBox);
    this.signupBox.append(this.signupDivider);
    this.signupDivider.append(this.signupText);
    this.signupBox.append(this.signupBtn);
  }

  // Step 4: Behavior
  addEventListeners() {
    this.loginBtn.addEventListener("click", () => this.submit());
    this.form.addEventListener("keydown", (e) => {
      if (e.key === "Enter") this.submit();
    });
    this.signupBtn.addEventListener("click", () => {
      if (this.onShowSignUp) this.onShowSignUp();
    });

    this.usernameInput.addEventListener("input", () => this.clearUsernameError());
    this.password.input.addEventListener("input", () => this.clearFormError());
    this.usernameInput.addEventListener("input", () => this.clearFormError());
  }

  async submit() {
    this.clearFormError();
    let valid = true;
  
    if (!this.usernameInput.value.trim()) {
      this.setUsernameError("Please enter your username");
      valid = false;
    }
    if (!this.password.input.value) {
      this.password.setError("Please enter your password");
      valid = false;
    }
    if (!valid) return;
  
    this.loginBtn.disabled = true;
    try {
      await this.onLogin?.({
        username: this.usernameInput.value.trim(),
        password: this.password.input.value,
        remember: this.rememberInput.checked,
      });
    } catch (err) {
      // e.g. "Invalid username or password" thrown by authService
      this.formError.textContent = err.message;
      this.formError.hidden = false;
      this.usernameBox.classList.add("invalid");
      this.password.container.classList.add("invalid");
    } finally {
      this.loginBtn.disabled = false;
    }
  }
  
  setUsernameError(message) {
    this.usernameBox.classList.add("invalid");
    this.usernameInput.setAttribute("aria-invalid", "true");
    this.usernameError.textContent = message;
    this.usernameError.hidden = false;
  }
  
  clearUsernameError() {
    this.usernameBox.classList.remove("invalid");
    this.usernameInput.removeAttribute("aria-invalid");
    this.usernameError.textContent = "";
    this.usernameError.hidden = true;
  }
  
  clearFormError() {
    this.formError.textContent = "";
    this.formError.hidden = true;
    this.usernameBox.classList.remove("invalid");
    this.password.container.classList.remove("invalid");
  }
}