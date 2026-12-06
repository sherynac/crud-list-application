// services/authService.js
const LOGIN_URL = "https://dummyjson.com/auth/login";
const SESSION_KEY = "session";
const SESSION_MINUTES = 60;

export const authService = {
  async login({ username, password, remember }) {
    let res;
    try {
      res = await fetch(LOGIN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, expiresInMins: SESSION_MINUTES }),
      });
    } catch {
      throw new Error("Could not reach the server. Check your connection.");
    }

    if (res.status === 400) throw new Error("Invalid username or password");
    if (!res.ok) throw new Error("Login failed. Please try again.");

    const data = await res.json();
    const session = {
      username: data.username,
      firstName: data.firstName,
      image: data.image,
      accessToken: data.accessToken ?? data.token,
      expiresAt: Date.now() + SESSION_MINUTES * 60 * 1000,
    };

    // "Remember me" decides how long the session lasts
    const store = remember ? localStorage : sessionStorage;
    store.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser() {
    const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
    if (!raw) return null;

    try {
      const session = JSON.parse(raw);
      if (session.expiresAt && session.expiresAt < Date.now()) {
        this.logout();            // expired
        return null;
      }
      return session;
    } catch {
      this.logout();              // corrupted data
      return null;
    }
  },
};