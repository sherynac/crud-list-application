
// services/authService.js

const LOGIN_URL = "https://dummyjson.com/auth/login";
const SIGNUP_URL = "https://dummyjson.com/users/add";

const SESSION_KEY = "session";
const SESSION_MINUTES = 60;

export const authService = {
  // Log in an existing user
  async login({ username, password, remember }) {
    let res;

    try {
      res = await fetch(LOGIN_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
          expiresInMins: SESSION_MINUTES,
        }),
      });
    } catch {
      throw new Error("Could not reach the server. Check your connection.");
    }

    if (res.status === 400) {
      throw new Error("Invalid username or password.");
    }

    if (!res.ok) {
      throw new Error("Login failed. Please try again.");
    }

    const data = await res.json();

    const session = {
      username: data.username,
      firstName: data.firstName,
      image: data.image,
      accessToken: data.accessToken ?? data.token,
      expiresAt: Date.now() + SESSION_MINUTES * 60 * 1000,
    };

    const store = remember ? localStorage : sessionStorage;

    store.setItem(SESSION_KEY, JSON.stringify(session));

    return session;
  },

  // Register a new user
  async signup({ firstName, lastName, age, username, password }) {
    let res;

    try {
      res = await fetch(SIGNUP_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName,
          lastName,
          age,
          username,
          password,
        }),
      });
    } catch {
      throw new Error("Could not reach the server. Check your connection.");
    }

    if (!res.ok) {
      throw new Error("Registration failed. Please try again.");
    }

    const data = await res.json();

    return data;
  },

  // Log out the current user
  logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  },

  // Retrieve the current session
  getCurrentUser() {
    const raw =
      sessionStorage.getItem(SESSION_KEY) ||
      localStorage.getItem(SESSION_KEY);

    if (!raw) return null;

    try {
      const session = JSON.parse(raw);

      if (session.expiresAt && session.expiresAt < Date.now()) {
        this.logout();
        return null;
      }

      return session;
    } catch {
      this.logout();
      return null;
    }
  },
};
