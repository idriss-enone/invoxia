// Constantes & configuration
const INITIAL_SEED = 987654321;
const MAX_DOMAIN_SLUG_LENGTH = 14;
const MOBILE_PREFIXES = [65, 67, 68, 69]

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
const CLIENT_NAMES = [ 
  "Tech Connect Group","Nova Dev Studio","Horizon Logistics & Co.",
  "Apex Fitness Club","Pulse Digital Media","Vortex Cyber Security","Nexus Data Analytics",
  "Nexa Design","Prime Legal","Aliva Capital Partners","Afrik Tech Labs","Meridian Health",
];

const CITIES = ["Douala","Yaoundé","Bafoussam","Garoua","Bamenda","Kribi","Limbé","Buéa"];
const STREETS = ["Rue Joss","Avenue Ahmadou Ahidjo","Boulevard de l'Indépendance","Rue du Lamidat","Sonac Street","Rue du Port","Church Street","Molyko Main Road"];

// Générateur pseudo-aléatoire déterministe (Mulberry32)
let seed = INITIAL_SEED;
function random() {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}


function getDateDaysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

let _id = 1;
export const generateId = (prefix) => `${prefix}_${Date.now()}_${_id++}`;
const randomInt = (maxExclusive) => Math.floor(random() * maxExclusive);
const randomIntInclusive = (min, max) => min + randomInt(max - min + 1);
const pickRandom = (items) => items[randomInt(items.length)];
export const formatDateToISO = (date = new Date()) => date.toISOString();


function slug(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, MAX_DOMAIN_SLUG_LENGTH);
}

function cleanCompanyName(name) {
  return name.replace(/ (Group|Studios?|Co\.?|Partners|Labs|Club|Design)$/i, "");
}

function formatPhoneNumber() {
  const prefix = pickRandom(MOBILE_PREFIXES);
  const pairs = Array.from({ length: 3 }, () => randomIntInclusive(10, 99)).join(" ");
  return `+237 ${prefix} ${pairs}`;
}

export function roundToTwoDecimals(value) {
  const numericValue = Number(value) || 0;
  return Math.round((numericValue + Number.EPSILON) * 100) / 100;
}










function build() {
  const demoUser = {
    id: "user_demo",
    name: "Jean Dupont",
    email: "demo@invoxia.cm",
    password: "Demo1234!",
    created_at: formatDateToISO(getDateDaysAgo(120)),
  };

  const clients = CLIENT_NAMES.map((name,index) =>({
    id: generateId("cl"), name,
    email: `facturation@${slug(name)}.com`,
    company: cleanCompanyName(name),
    phone: formatPhoneNumber(),
    address: `${10 + randomInt(190)} ${pickRandom(STREETS)}, ${pickRandom(CITIES)}`,
    notes: "",
    created_at: formatDateToISO(getDateDaysAgo(100 - index * 3)),
  }));


  const items = CATALOGUE.map(([name, description, rate, unit]) => ({id: generateId("it"),name,description,rate,unit}));


  return { users: [demoUser], clients, invoices: [], items };
}


function loadStore() {
  const defaults = build();
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        users: parsed.users ?? defaults.users,
        clients: parsed.clients ?? defaults.clients,
        items: parsed.items ?? defaults.items,
        invoices: parsed.invoices ?? defaults.invoices,
      };
    }
  } catch {
    // Ignore les erreurs en mode privé strict
  }
  return defaults;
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
