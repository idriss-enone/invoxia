const STORAGE_KEY = "invoxia_mock_store";
const SESSION_KEY = "invoxia_mock_user_id";

const iso = (d) => d.toISOString();
const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
};

function build() {
  const demoUser = {
    id: "user_demo",
    name: "Jean Dupont",
    email: "demo@invoxia.cm",
    password: "Demo1234!",
    created_at: iso(daysAgo(120)),
  };

  return { users: [demoUser] };
}

function loadStore() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // Ignore les erreurs en mode privé strict
  }
  return build();
}

export const store = loadStore();

export const publicUser = ({ password, ...user }) => user;

export function persistStore(userId) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    if (userId === null) {
      sessionStorage.removeItem(SESSION_KEY);
    } else if (userId) {
      sessionStorage.setItem(SESSION_KEY, userId);
    }
  } catch {
    // Ignore les erreurs en mode privé strict
  }
}

export function getActiveMockUser() {
  try {
    const id = sessionStorage.getItem(SESSION_KEY);
    if (!id) return null;
    return store.users.find((u) => u.id === id) || null;
  } catch {
    return null;
  }
}
