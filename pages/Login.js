
export function createLogin({ onLogin, onSignUp } = {}) {
    // ---------- Section ----------
    const section = document.createElement('section');
    section.id = 'login';
    section.className = 'login';
  
    // ---------- Left side ----------
    const left = document.createElement('div');
    left.className = 'left-container';
  
    const loginImg = document.createElement('img');
    loginImg.src = 'assets/login.gif';
    loginImg.alt = '';
    left.appendChild(loginImg);
  
    // ---------- Right side ----------
    const right = document.createElement('div');
    right.className = 'right-container';
  
    const title = document.createElement('h1');
    title.textContent = 'Login';
  
    const form = document.createElement('div');
    form.id = 'login-form';
  
    // Username
    const usernameBox = document.createElement('div');
    usernameBox.className = 'username-container';
  
    const usernameLabel = document.createElement('label');
    usernameLabel.htmlFor = 'username';
    usernameLabel.className = 'visually-hidden';
    usernameLabel.textContent = 'Username';
  
    const usernameInput = document.createElement('input');
    usernameInput.id = 'username';
    usernameInput.name = 'username';
    usernameInput.type = 'text';
    usernameInput.placeholder = 'Enter username';
    usernameInput.autocomplete = 'username';
    usernameInput.required = true;
  
    usernameBox.append(usernameLabel, usernameInput);
  
    // Password
    const passwordBox = document.createElement('div');
    passwordBox.className = 'password-container';
  
    const passwordLabel = document.createElement('label');
    passwordLabel.htmlFor = 'password';
    passwordLabel.className = 'visually-hidden';
    passwordLabel.textContent = 'Password';
  
    const passwordWrapper = document.createElement('div');
    passwordWrapper.className = 'password-input-wrapper';
  
    const passwordInput = document.createElement('input');
    passwordInput.id = 'password';
    passwordInput.name = 'password';
    passwordInput.type = 'password';
    passwordInput.placeholder = 'Enter password';
    passwordInput.autocomplete = 'current-password';
    passwordInput.required = true;
  
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.id = 'toggle-password';
    toggleBtn.setAttribute('aria-label', 'Show password');
  
    const toggleIcon = document.createElement('img');
    toggleIcon.src = 'assets/hide-icon.png';
    toggleIcon.alt = '';
    toggleBtn.appendChild(toggleIcon);
  
    passwordWrapper.append(passwordInput, toggleBtn);
    passwordBox.append(passwordLabel, passwordWrapper);
  
    // Remember me
    const rememberBox = document.createElement('div');
    rememberBox.className = 'remember-container';
  
    const rememberInput = document.createElement('input');
    rememberInput.type = 'checkbox';
    rememberInput.id = 'remember-me';
    rememberInput.name = 'rememberMe';
  
    const rememberLabel = document.createElement('label');
    rememberLabel.htmlFor = 'remember-me';
    rememberLabel.textContent = 'Remember Me';
  
    rememberBox.append(rememberInput, rememberLabel);
  
    // Login button
    const loginBtn = document.createElement('button');
    loginBtn.id = 'login-btn';
    loginBtn.type = 'button';
    loginBtn.textContent = 'Login';
  
    form.append(usernameBox, passwordBox, rememberBox, loginBtn);
  
    // Sign up
    const signupBox = document.createElement('div');
    signupBox.className = 'signup-container';
  
    const signupDivider = document.createElement('div');
    signupDivider.className = 'signup-divider';
  
    const signupText = document.createElement('p');
    signupText.textContent = 'New Shopper?';
    signupDivider.appendChild(signupText);
  
    const signupBtn = document.createElement('button');
    signupBtn.id = 'signup-btn';
    signupBtn.type = 'button';
    signupBtn.textContent = 'Sign Up';
  
    signupBox.append(signupDivider, signupBtn);
  
    // ---------- Assemble ----------
    right.append(title, form, signupBox);
    section.append(left, right);
  
    // ---------- Behavior ----------
    let passwordVisible = false;
  
    toggleBtn.addEventListener('click', () => {
      passwordVisible = !passwordVisible;
      passwordInput.type = passwordVisible ? 'text' : 'password';
      toggleBtn.setAttribute('aria-label', passwordVisible ? 'Hide password' : 'Show password');
      toggleIcon.src = passwordVisible ? 'assets/show-icon.png' : 'assets/hide-icon.png';
    });
  
    function submit() {
      if (!usernameInput.reportValidity() || !passwordInput.reportValidity()) return;
  
      if (onLogin) {
        onLogin({
          username: usernameInput.value.trim(),
          password: passwordInput.value,
          remember: rememberInput.checked,
        });
      }
    }
  
    loginBtn.addEventListener('click', submit);
  
    // Enter key submits, since this isn't a <form>
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submit();
    });
  
    signupBtn.addEventListener('click', () => {
      if (onSignUp) onSignUp();
    });
  
    return section;
  }
  
  export function renderLogin(container = document.getElementById('app'), options) {
    container.replaceChildren(createLogin(options));
  }