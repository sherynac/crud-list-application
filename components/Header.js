// components/Header.js
export class Header {
    constructor({ username = "Username", onLogout } = {}) {
      this.username = username;
      this.onLogout = onLogout;
  
      this.initializeElements();
      this.setAttributes();
      this.appendElements();
      this.addEventListeners();
    }
  
    // Step 1: Create elements
    initializeElements() {
      this.container = document.createElement("header");
  
      this.profileContainer = document.createElement("div");
      this.profileIcon = document.createElement("img");
      this.profileText = document.createElement("span");
  
      this.logoutBtn = document.createElement("button");
      this.logoutIcon = document.createElement("img");
      this.logoutText = document.createElement("span");
    }
  
    // Step 2: Set attributes
    setAttributes() {
      this.container.className = "header";
  
      this.profileContainer.className = "header-profile";
      this.profileIcon.src = "assets/user-icon.png";
      this.profileIcon.alt = "";
      this.profileText.textContent = this.username;
  
      this.logoutBtn.className = "header-logout";
      this.logoutBtn.type = "button";
      this.logoutIcon.src = "assets/logout.png";
      this.logoutIcon.alt = "";
      this.logoutText.textContent = "Logout";
    }
  
    // Step 3: Build the DOM
    appendElements() {
      this.container.append(this.profileContainer);
      this.profileContainer.append(this.profileIcon);
      this.profileContainer.append(this.profileText);
  
      this.container.append(this.logoutBtn);
      this.logoutBtn.append(this.logoutIcon);
      this.logoutBtn.append(this.logoutText);
    }
  
    // Step 4: Behavior
    addEventListeners() {
      this.logoutBtn.addEventListener("click", () => {
        if (this.onLogout) this.onLogout();
      });
    }
  }