// services/authService.js
import { storage } from "./storage.js";

const USERS_KEY = "users";
const SESSION_KEY = "session";

export const authService = {
  signUp({ username, password }) {
    const users = storage.get(USERS_KEY, []);

    if (users.some((u) => u.username === username)) {
      throw new Error("Username already taken");
    }

    users.push({ username, password });
    storage.set(USERS_KEY, users);
  },

  login({ username, password, remember }) {
    const users = storage.get(USERS_KEY, []);
    const user = users.find((u) => u.username === username && u.password === password);

    if (!user) throw new Error("Invalid username or password");

    // "Remember me" decides whether the session survives closing the browser
    const store = remember ? localStorage : sessionStorage;
    store.setItem(SESSION_KEY, JSON.stringify({ username }));
    return { username };
  },

  logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser() {
    const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  },
};