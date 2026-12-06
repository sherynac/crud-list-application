export class ConfirmModal {
  constructor({
    message = "Are you sure?",
    icon, // image path for the circle, e.g. "assets/logout-modal.png"
    confirmText = "Confirm",
    cancelText = "Cancel",
    onConfirm,
  } = {}) {
    this.message = message;
    this.icon = icon;
    this.confirmText = confirmText;
    this.cancelText = cancelText;
    this.onConfirm = onConfirm;

    this.initializeElements();
    this.setAttributes();
    this.appendElements();
    this.addEventListeners();
  }

  // Step 1: Create elements
  initializeElements() {
    this.container = document.createElement("dialog");
    this.closeBtn = document.createElement("button");
    this.iconCircle = document.createElement("div");
    this.iconImg = document.createElement("img");
    this.text = document.createElement("p");
    this.error = document.createElement("p");
    this.actions = document.createElement("div");
    this.cancelBtn = document.createElement("button");
    this.confirmBtn = document.createElement("button");
  }

  // Step 2: Set attributes
  setAttributes() {
    this.container.className = "modal";
    this.container.setAttribute("aria-label", this.message);

    this.closeBtn.type = "button";
    this.closeBtn.className = "modal-close";
    this.closeImg = document.createElement("img");

    this.closeBtn.type = "button";
    this.closeBtn.className = "modal-close";
    this.closeBtn.setAttribute("aria-label", "Close");

    this.closeImg.src = "../assets/close-modal.png";
    this.closeImg.alt = "";

    this.iconCircle.className = "modal-icon";
    this.iconImg.src = this.icon || "";
    this.iconImg.alt = "";

    this.text.className = "modal-text";
    this.text.textContent = this.message;

    this.error.className = "form-error";
    this.error.setAttribute("role", "alert");
    this.error.hidden = true;

    this.actions.className = "modal-actions";

    this.cancelBtn.type = "button";
    this.cancelBtn.className = "modal-btn modal-cancel";
    this.cancelBtn.textContent = this.cancelText;

    this.confirmBtn.type = "button";
    this.confirmBtn.className = "modal-btn modal-confirm";
    this.confirmBtn.textContent = this.confirmText;
  }

  // Step 3: Build the DOM
  appendElements() {
    this.container.append(this.closeBtn);
    this.closeBtn.append(this.closeImg);
    this.container.append(this.iconCircle);
    if (this.icon) this.iconCircle.append(this.iconImg);
    this.container.append(this.text);
    this.container.append(this.error);
    this.container.append(this.actions);
    this.actions.append(this.cancelBtn);
    this.actions.append(this.confirmBtn);
  }

  // Step 4: Behavior
  addEventListeners() {
    this.closeBtn.addEventListener("click", () => this.close());
    this.cancelBtn.addEventListener("click", () => this.close());
    this.confirmBtn.addEventListener("click", () => this.confirm());

    // Clicking the dark backdrop closes it
    this.container.addEventListener("click", (e) => {
      if (e.target === this.container) this.close();
    });

    // Remove from the DOM after closing (also runs on Esc)
    this.container.addEventListener("close", () => this.container.remove());
  }

  open() {
    document.body.append(this.container);
    this.container.showModal();
    this.cancelBtn.focus();
  }

  close() {
    this.container.close();
  }

  async confirm() {
    this.error.hidden = true;
    this.confirmBtn.disabled = true;
    try {
      await this.onConfirm?.();
      this.close();
    } catch (err) {
      this.error.textContent = err.message || "Something went wrong.";
      this.error.hidden = false;
    } finally {
      this.confirmBtn.disabled = false;
    }
  }
}
