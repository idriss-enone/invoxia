
const STORAGE_KEY = "invoxia_mock_store";
const SESSION_KEY = "invoxia_mock_user_id";

const CATALOGUE = [
  ["Sprint Design UI & Identité", "Mission design d'une semaine", 1800000, "projet"],
  ["Développement Frontend", "Développement React / TypeScript", 55000, "heure"],
  ["Développement API Backend", "Architecture Node / Postgres", 65000, "heure"],
  ["Forfait mensuel — Support", "Support continu et maintenance", 850000, "mois"],
  ["Consultation & Découverte", "Appel stratégique et cadrage", 85000, "heure"],
  ["Audit de performance", "Analyse complète des performances", 500000, "projet"],
  ["Étude de recherche UX", "Entretiens utilisateurs + synthèse", 1400000, "projet"],
  ["Développement application mobile", "Développement React Native", 70000, "heure"],
  ["Configuration DevOps & CI/CD", "Pipelines et infrastructure", 75000, "heure"],
  ["Optimisation SEO", "Audit et optimisation SEO technique", 450000, "projet"],
];



function getDateDaysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

let _id = 1;
export const generateId = (prefix) => `${prefix}_${Date.now()}_${_id++}`;
export const formatDateToISO = (date = new Date()) => date.toISOString();












function build() {
  const demoUser = {
    id: "user_demo",
    name: "Jean Dupont",
    email: "demo@invoxia.cm",
    password: "Demo1234!",
    created_at: formatDateToISO(getDateDaysAgo(120)),
  };


  const items = CATALOGUE.map(([name, description, rate, unit]) => ({
    id: generateId("it"),
    name,
    description,
    rate,
    unit
  }));


  return { users: [demoUser], items };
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
