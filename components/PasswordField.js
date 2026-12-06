let passwordFieldCount = 0;

export class PasswordField {
  constructor({
    id,
    label,
    placeholder = "Enter password",
    autocomplete = "current-password",
  } = {}) {
    this.fieldId = id || `password-${passwordFieldCount++}`;
    this.labelText = label;
    this.placeholder = placeholder;
    this.autocomplete = autocomplete;
    this.visible = false;

    this.initializeElements();
    this.setAttributes();
    this.appendElements();
    this.addEventListeners();
  }

  // Step 1: Create elements
  initializeElements() {
    this.container = document.createElement("div");
    this.label = document.createElement("label");
    this.wrapper = document.createElement("div");
    this.input = document.createElement("input");
    this.toggleBtn = document.createElement("button");
    this.toggleIcon = document.createElement("img");
    this.error = document.createElement("p");
  }

  // Step 2: Set attributes
  setAttributes() {
    this.container.className = "password-container";

    this.label.htmlFor = this.fieldId;
    this.label.textContent = this.labelText;
    this.label.className = "visually-hidden";

    this.wrapper.className = "password-input-wrapper";

    this.input.id = this.fieldId;
    this.input.name = this.fieldId;
    this.input.type = "password";
    this.input.placeholder = this.placeholder;
    this.input.autocomplete = this.autocomplete;
    this.input.required = true;

    this.toggleBtn.type = "button";
    this.toggleBtn.className = "toggle-password";
    this.toggleBtn.setAttribute("aria-label", "Show password");

    this.toggleIcon.src = "../assets/hide-icon.png";
    this.toggleIcon.alt = "";

    this.error.className = "field-error";
    this.error.id = `${this.fieldId}-error`;
    this.error.hidden = true;
    this.input.setAttribute("aria-describedby", this.error.id);
  }

  // Step 3: Build the DOM
  appendElements() {
    this.container.append(this.label);
    this.container.append(this.wrapper);
    this.wrapper.append(this.input);
    this.wrapper.append(this.toggleBtn);
    this.toggleBtn.append(this.toggleIcon);
    this.container.append(this.error);
  }

  // Step 4: Behavior
  addEventListeners() {
    this.toggleBtn.addEventListener("click", () => this.toggleVisibility());
    this.input.addEventListener("input", () => this.clearError());
  }

  toggleVisibility() {
    this.visible = !this.visible;
    this.input.type = this.visible ? "text" : "password";
    this.toggleBtn.setAttribute(
      "aria-label",
      this.visible ? "Hide password" : "Show password"
    );
    this.toggleIcon.src = this.visible
      ? "../assets/show-icon.png"
      : "../assets/hide-icon.png";
  }

  setError(message) {
    this.container.classList.add("invalid");
    this.input.setAttribute("aria-invalid", "true");
    this.error.textContent = message;
    this.error.hidden = false;
  }

  clearError() {
    this.container.classList.remove("invalid");
    this.input.removeAttribute("aria-invalid");
    this.error.textContent = "";
    this.error.hidden = true;
  }
}
