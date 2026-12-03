import { store, publicUser, persistStore, getActiveMockUser } from "./store";

const delay = (ms = 700) => new Promise((r) => setTimeout(r, ms));
const clone = (obj) => JSON.parse(JSON.stringify(obj));

const httpError = (status, message, details = undefined) => ({
  status,
  message,
  details,
});

export const mock = {
  async me() {
    await delay(350);
    const activeUser = getActiveMockUser();
    if (!activeUser) throw httpError(401, "Non authentifié.");
    return { user: clone(publicUser(activeUser)) };
  },

  async login(payload = {}) {
    await delay();
    const email = String(payload.email ?? "").trim().toLowerCase();
    const found = store.users.find((u) => u.email === email);
    if (!found || found.password !== payload.password) {
      throw httpError(401, "E-mail ou mot de passe incorrect.");
    }
    persistStore(found.id);
    return { user: clone(publicUser(found)) };
  },

  async register({ name, email, password } = {}) {
    await delay(800);
    const cleanEmail = String(email ?? "").trim().toLowerCase();

    if (store.users.some((u) => u.email === cleanEmail)) {
      throw httpError(409, "Cette adresse e-mail est déjà associée à un compte.");
    }

    const newUser = {
      id: `user_${Date.now()}`,
      name: String(name ?? "").trim(),
      email: cleanEmail,
      password,
      created_at: new Date().toISOString(),
    };

    store.users.push(newUser);
    persistStore(newUser.id);
    return { user: clone(publicUser(newUser)) };
  },

  async logout() {
    await delay(300);
    persistStore(null);
    return { success: true };
  },

  async updateProfile(payload = {}) {
    await delay(500);
    const activeUser = getActiveMockUser();
    if (!activeUser) throw httpError(401, "Non authentifié.");

    if (payload.name) activeUser.name = String(payload.name).trim();

    persistStore();
    return { user: clone(publicUser(activeUser)) };
  },

  async changePassword({ currentPassword, newPassword } = {}) {
    await delay(600);
    const activeUser = getActiveMockUser();
    if (!activeUser) throw httpError(401, "Non authentifié.");

    if (activeUser.password !== currentPassword) {
      throw httpError(400, "Le mot de passe actuel est incorrect.");
    }

    activeUser.password = newPassword;
    persistStore();
    return { message: "Mot de passe mis à jour avec succès." };
  },
};