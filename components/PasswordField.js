// PasswordField.js
let passwordFieldCount = 0;

export class PasswordField {
  constructor({ id , label, placeholder = "Enter password", autocomplete = "current-password" } = {}) {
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
  }

  // Step 3: Build the DOM
  appendElements() {
    this.container.append(this.label);
    this.container.append(this.wrapper);
    this.wrapper.append(this.input);
    this.wrapper.append(this.toggleBtn);
    this.toggleBtn.append(this.toggleIcon);
  }

  // Step 4: Behavior
  addEventListeners() {
    this.toggleBtn.addEventListener("click", () => this.toggleVisibility());
  }

  toggleVisibility() {
    this.visible = !this.visible;
    this.input.type = this.visible ? "text" : "password";
    this.toggleBtn.setAttribute("aria-label", this.visible ? "Hide password" : "Show password");
    this.toggleIcon.src = this.visible ? "../assets/show-icon.png" : "../assets/hide-icon.png";
  }
}