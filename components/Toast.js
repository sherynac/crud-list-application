// components/Toast.js
export class Toast {
    constructor(message, { variant = "success", duration = 3000 } = {}) {
      this.message = message;
      this.variant = variant;
      this.duration = duration;
  
      this.initializeElements();
      this.setAttributes();
      this.appendElements();
      this.show();
    }
  
    // Convenience: Toast.show("Saved")
    static show(message, options) {
      return new Toast(message, options);
    }
  
    // Step 1: Create elements
    initializeElements() {
      // One shared region holds every toast, so several can stack
      this.region = document.getElementById("toast-region");
      if (!this.region) {
        this.region = document.createElement("div");
        this.region.id = "toast-region";
        document.body.append(this.region);
      }
  
      this.container = document.createElement("div");
      this.text = document.createElement("span");
    }
  
    // Step 2: Set attributes
    setAttributes() {
      this.container.className = `toast ${this.variant}`;
      this.container.setAttribute("role", this.variant === "error" ? "alert" : "status");
      this.text.textContent = this.message;
    }
  
    // Step 3: Build the DOM
    appendElements() {
      this.container.append(this.text);
      this.region.append(this.container);
    }
  
    // Step 4: Behavior
    show() {
      setTimeout(() => this.hide(), this.duration);
    }
  
    hide() {
      this.container.classList.add("leaving");
      this.container.addEventListener("transitionend", () => this.container.remove(), { once: true });
      // Fallback in case the transition never fires (e.g. reduced motion)
      setTimeout(() => this.container.remove(), 500);
    }
  }