export class Toast {
  constructor(message, { variant = "success", duration = 3000 } = {}) {
    this.message = message;
    this.variant = variant;
    this.duration = duration;
    this.timer = null;

    this.initializeElements();
    this.setAttributes();
    this.appendElements();
    this.addEventListeners();
    this.startTimer();
  }

  static show(message, options) {
    return new Toast(message, options);
  }

  initializeElements() {
    this.region = document.getElementById("toast-region");
    if (!this.region) {
      this.region = document.createElement("div");
      this.region.id = "toast-region";
      document.body.append(this.region);
    }

    this.region.setAttribute("popover", "manual");

    this.container = document.createElement("div");
    this.icon = document.createElement("img");
    this.text = document.createElement("span");
    this.closeBtn = document.createElement("button");
    this.closeImg = document.createElement("img");
  }

  setAttributes() {
    this.container.className = `toast ${this.variant}`;
    this.container.setAttribute(
      "role",
      this.variant === "error" ? "alert" : "status"
    );

    this.icon.className = "toast-icon";
    this.icon.src =
      this.variant === "error"
        ? "assets/icons/toast-error.png"
        : "assets/icons/toast-success.png";
    this.icon.alt = "";

    this.text.className = "toast-text";
    this.text.textContent = this.message;

    this.closeBtn.type = "button";
    this.closeBtn.className = "toast-close";
    this.closeBtn.setAttribute("aria-label", "Dismiss");

    this.closeImg.src = "assets/icons/close-modal.png";
    this.closeImg.alt = "";
  }

  appendElements() {
    this.container.append(this.icon);
    this.container.append(this.text);
    this.container.append(this.closeBtn);
    this.closeBtn.append(this.closeImg);
    this.region.append(this.container);

    this.region.append(this.container);

    if (this.region.matches(":popover-open")) {
      this.region.hidePopover();
    }
    this.region.showPopover();
  }

  addEventListeners() {
    this.closeBtn.addEventListener("click", () => this.hide());
  }

  startTimer() {
    this.timer = setTimeout(() => this.hide(), this.duration);
  }

  setMessage(message) {
    this.text.textContent = message;
    clearTimeout(this.timer);
    this.startTimer();
  }

  hide() {
    clearTimeout(this.timer);
    this.container.classList.add("leaving");
    setTimeout(() => this.container.remove(), 300);
  }
}
