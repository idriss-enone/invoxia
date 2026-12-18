import {
  store,
  publicUser,
  persistStore,
  getActiveMockUser,
  generateId,
  formatDateToISO,
} from "./store";

const delay = (ms = 700) => new Promise((r) => setTimeout(r, ms));
const clone = (data) => JSON.parse(JSON.stringify(data));
const toNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const httpError = (status, message, details = undefined) => ({
  status,
  message,
  details,
});

export const mock = {
  /* ── Authentification ── */
  auth: {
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
        throw httpError(
          409,
          "Cette adresse e-mail est déjà associée à un compte.",
        );
      }

      const newUser = {
        id: generateId("user"),
        name: String(name ?? "").trim(),
        email: cleanEmail,
        password,
        created_at: formatDateToISO(),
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
  },

  /* ── Articles & Services ── */
  items: {
    async list() {
      await delay();
      return store.items
        .map(clone)
        .sort((a, b) => a.name.localeCompare(b.name));
    },

    async create(payload) {
      await delay();
      const item = {
        id: generateId("it"),
        name: String(payload.name ?? "").trim(),
        description: String(payload.description ?? "").trim(),
        rate: toNumber(payload.rate),
        unit: String(payload.unit ?? "").trim(),
      };
      store.items.push(item);
      persistStore();
      return clone(item);
    },

    async update(id, payload) {
      await delay();
      const item = store.items.find((i) => i.id === id);
      if (!item) throw httpError(404, "Article introuvable.");

      Object.assign(item, payload, {
        rate: payload.rate !== undefined ? toNumber(payload.rate) : item.rate,
      });
      persistStore();
      return clone(item);
    },

    async remove(id) {
      await delay();
      store.items = store.items.filter((item) => item.id !== id);
      persistStore();
      return { ok: true };
    },
  },
};
