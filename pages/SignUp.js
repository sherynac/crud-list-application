import { PasswordField } from "../components/PasswordField.js";

export class SignUp {
  constructor({ onSignUp, onShowLogin } = {}) {
    this.onSignUp = onSignUp;
    this.onShowLogin = onShowLogin;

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

    this.row = document.createElement("div");

    this.usernameBox = document.createElement("div");
    this.usernameLabel = document.createElement("label");
    this.usernameInput = document.createElement("input");
    this.usernameError = document.createElement("p");

    this.password = new PasswordField({
      id: "signup-password",
      label: "Create Password",
      placeholder: "Create password",
      autocomplete: "new-password",
    });
    this.confirm = new PasswordField({
      id: "signup-confirm",
      label: "Confirm Password",
      placeholder: "Confirm password",
      autocomplete: "new-password",
    });

    this.submitBtn = document.createElement("button");

    this.loginBox = document.createElement("div");
    this.loginDivider = document.createElement("div");
    this.loginText = document.createElement("p");
    this.loginBtn = document.createElement("button");
  }

  // Step 2: Set attributes
  setAttributes() {
    this.container.className = "right-container";

    this.title.textContent = "Sign Up";

    this.form.id = "signup-form";

    this.row.className = "form-row";

    this.usernameBox.className = "username-container span-2";
    this.usernameLabel.htmlFor = "signup-username";
    this.usernameLabel.textContent = "Username";
    this.usernameInput.id = "signup-username";
    this.usernameInput.name = "username";
    this.usernameInput.type = "text";
    this.usernameInput.placeholder = "Choose a username";
    this.usernameInput.autocomplete = "username";
    this.usernameInput.setAttribute("aria-describedby", "signup-username-error");

    this.usernameError.className = "field-error";
    this.usernameError.id = "signup-username-error";
    this.usernameError.hidden = true;

    this.submitBtn.id = "signup-submit-btn";
    this.submitBtn.type = "button";
    this.submitBtn.textContent = "Sign Up";

    this.loginBox.className = "signup-container";
    this.loginDivider.className = "signup-divider";
    this.loginText.textContent = "Already have an account?";
    this.loginBtn.id = "back-to-login-btn";
    this.loginBtn.type = "button";
    this.loginBtn.textContent = "Login";
  }

  // Step 3: Build the DOM
  appendElements() {
    this.container.append(this.title);

    this.container.append(this.form);

    this.form.append(this.row);
    this.row.append(this.usernameBox);
    this.usernameBox.append(this.usernameLabel);
    this.usernameBox.append(this.usernameInput);
    this.usernameBox.append(this.usernameError);

    this.row.append(this.password.container);
    this.row.append(this.confirm.container);

    this.form.append(this.submitBtn);

    this.container.append(this.loginBox);
    this.loginBox.append(this.loginDivider);
    this.loginDivider.append(this.loginText);
    this.loginBox.append(this.loginBtn);
  }

  // Step 4: Behavior
  addEventListeners() {
    this.submitBtn.addEventListener("click", () => this.submit());
    this.form.addEventListener("keydown", (e) => {
      if (e.key === "Enter") this.submit();
    });
    this.loginBtn.addEventListener("click", () => {
      if (this.onShowLogin) this.onShowLogin();
    });

    // Clear each error as soon as the user edits that field
    this.usernameInput.addEventListener("input", () => this.clearUsernameError());
  }

  async submit() {
    this.clearUsernameError();
    this.password.clearError();
    this.confirm.clearError();
    let valid = true;

    if (!this.usernameInput.value.trim()) {
      this.setUsernameError("Please choose a username");
      valid = false;
    }
    if (this.password.input.value.length < 8) {
      this.password.setError("Password must be at least 8 characters");
      valid = false;
    }
    if (this.confirm.input.value !== this.password.input.value) {
      this.confirm.setError("Passwords do not match");
      valid = false;
    }
    if (!valid) return;

    this.submitBtn.disabled = true;
    try {
      await this.onSignUp?.({
        username: this.usernameInput.value.trim(),
        password: this.password.input.value,
      });
    } catch (err) {
      this.setUsernameError(err.message); // e.g. "Username already taken"
    } finally {
      this.submitBtn.disabled = false;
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
}