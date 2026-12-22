// Constantes & configuration
const INITIAL_SEED = 987654321;
const MAX_DOMAIN_SLUG_LENGTH = 14;
const MOBILE_PREFIXES = [65, 67, 68, 69];
const INVOICE_COUNT = 30;
const HISTORY_DAYS = 180;

const PAYMENT_TERMS_DAYS = [15, 30, 30, 45];

const MIN_ITEMS_PER_INVOICE = 1;
const MAX_ITEMS_PER_INVOICE = 3;

const HOURLY_UNIT = "heure";
const BILLABLE_HOURS_OPTIONS = [8, 12, 16, 24, 32, 40];

const TAX_PROBABILITY = 0.7;
const DEFAULT_TAX_RATE = 19.25;

const DISCOUNT_PROBABILITY = 0.15;
const DISCOUNT_AMOUNTS = [25000, 50000, 100000];

const PAID_STATUS_THRESHOLD = 0.6;
const SENT_STATUS_THRESHOLD = 0.85;

const MAX_PAYMENT_DELAY_DAYS = 35;

const CURRENCY = "XAF";
const DEFAULT_NOTES = "Merci pour votre confiance.";

const STORAGE_KEY = "invoxia_mock_store";
const SESSION_KEY = "invoxia_mock_user_id";


const INVOICE_STATUS = {
  DRAFT: "draft",
  SENT: "sent",
  PAID: "paid",
  OVERDUE: "overdue",
};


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
  "Tech Connect Group", "Nova Dev Studio", "Horizon Logistics & Co.",
  "Apex Fitness Club", "Pulse Digital Media", "Vortex Cyber Security", "Nexus Data Analytics",
  "Nexa Design", "Prime Legal", "Aliva Capital Partners", "Afrik Tech Labs", "Meridian Health",
];

const CITIES = ["Douala", "Yaoundé", "Bafoussam", "Garoua", "Bamenda", "Kribi", "Limbé", "Buéa"];
const STREETS = ["Rue Joss", "Avenue Ahmadou Ahidjo", "Boulevard de l'Indépendance", "Rue du Lamidat", "Sonac Street", "Rue du Port", "Church Street", "Molyko Main Road"];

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
const formatDateToYMD = (date) => date.toISOString().slice(0, 10);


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
function formatInvoiceNumber(sequenceNumber) {
  return `FAC-${String(sequenceNumber).padStart(4, "0")}`;
}

export function roundToTwoDecimals(value) {
  const numericValue = Number(value) || 0;
  return Math.round((numericValue + Number.EPSILON) * 100) / 100;
}

function randomInvoiceStatus() {
  const roll = random();
  if (roll < PAID_STATUS_THRESHOLD) return "paid";
  if (roll < SENT_STATUS_THRESHOLD) return "sent";
  return "draft";
}


// Détermine le statut réel (une facture "sent" dont l'échéance est passée devient "overdue")
export function getEffectiveInvoiceStatus(invoice) {
  if (invoice.status === INVOICE_STATUS.PAID) {
    return INVOICE_STATUS.PAID;
  }

  if (invoice.status === INVOICE_STATUS.SENT && invoice.due_date) {
    const todayYMD = formatDateToYMD(new Date());
    if (invoice.due_date < todayYMD) {
      return INVOICE_STATUS.OVERDUE;
    }
  }

  return invoice.status;
}

function normalizeLineItem(item, index) {
  const quantity = Number(item.quantity) || 0;
  const rate = Number(item.rate) || 0;

  return {
    id: item.id,
    description: (item.description || "").toString(),
    quantity,
    rate,
    amount: roundToTwoDecimals(quantity * rate),
    position: item.position ?? index,
  };
}

export function computeTotals(items, taxRate = 0, discount = 0) {
  const safeItems = items || [];
  const normalizedItems = safeItems.map(normalizeLineItem);

  const subtotal = roundToTwoDecimals(
    normalizedItems.reduce((sum, item) => sum + item.amount, 0)
  );
  const requestedDiscount = roundToTwoDecimals(Number(discount) || 0);
  const appliedDiscount = Math.min(requestedDiscount, subtotal);
  const taxableAmount = roundToTwoDecimals(subtotal - appliedDiscount);

  const safeTaxRate = Number(taxRate) || 0;
  const taxAmount = roundToTwoDecimals((taxableAmount * safeTaxRate) / 100);
  const total = roundToTwoDecimals(taxableAmount + taxAmount);

  return {
    items: normalizedItems,
    subtotal,
    discount: appliedDiscount,
    taxAmount,
    total,
  };

}









function build() {
  const demoUser = {
    id: "user_demo",
    name: "Jean Dupont",
    email: "demo@invoxia.cm",
    password: "Demo1234!",
    created_at: formatDateToISO(getDateDaysAgo(120)),
  };

  const clients = CLIENT_NAMES.map((name, index) => ({
    id: generateId("cl"), name,
    email: `facturation@${slug(name)}.com`,
    company: cleanCompanyName(name),
    phone: formatPhoneNumber(),
    address: `${10 + randomInt(190)} ${pickRandom(STREETS)}, ${pickRandom(CITIES)}`,
    notes: "",
    created_at: formatDateToISO(getDateDaysAgo(100 - index * 3)),
  }));


  const items = CATALOGUE.map(([name, description, rate, unit]) => ({ id: generateId("it"), name, description, rate, unit }));

  const invoices = [];
  let seq = 1;
  for (let i = 0; i < INVOICE_COUNT; i++) {
    const issueDaysAgo = randomInt(HISTORY_DAYS);
    const paymentTermDays = pickRandom(PAYMENT_TERMS_DAYS);
    const issueTimestamp = getDateDaysAgo(issueDaysAgo);

    const issueDate = formatDateToYMD(getDateDaysAgo(issueDaysAgo));
    const dueDate = formatDateToYMD(getDateDaysAgo(issueDaysAgo - paymentTermDays));

    const lineCount = randomIntInclusive(MIN_ITEMS_PER_INVOICE, MAX_ITEMS_PER_INVOICE);
    const rawItems = [];
    for (let j = 0; j < lineCount; j++) {
      const catalogItem = pickRandom(CATALOGUE);
      const quantity = catalogItem[3] === HOURLY_UNIT
        ? pickRandom(BILLABLE_HOURS_OPTIONS)
        : 1;
      rawItems.push({
        id: generateId("li"),
        description: catalogItem[0],
        quantity,
        rate: catalogItem[2],
      });
    }
    const taxRate = random() < TAX_PROBABILITY ? DEFAULT_TAX_RATE : 0;
    const discount = random() < DISCOUNT_PROBABILITY ? pickRandom(DISCOUNT_AMOUNTS) : 0;
    const totals = computeTotals(rawItems, taxRate, discount);

    const status = randomInvoiceStatus();
    let paidAt = null;
    if (status === "paid") {
      const maxDelay = Math.min(MAX_PAYMENT_DELAY_DAYS, issueDaysAgo + 1);
      const paidDaysAgo = Math.max(0, issueDaysAgo - randomInt(maxDelay));
      paidAt = formatDateToISO(getDateDaysAgo(paidDaysAgo));
    }
    invoices.push({
      id: generateId("inv"),
      client_id: pickRandom(clients).id,
      invoice_number: formatInvoiceNumber(seq),
      status,
      issue_date: issueDate,
      due_date: dueDate,
      currency: CURRENCY,
      tax_rate: taxRate,
      discount: totals.discount,
      subtotal: totals.subtotal,
      tax_amount: totals.taxAmount,
      total: totals.total,
      notes: DEFAULT_NOTES,
      terms: `Paiement dû sous ${paymentTermDays} jours.`,
      paid_at: paidAt,
      created_at: formatDateToISO(issueTimestamp),
      items: totals.items,

    });
    seq++;
  }

  const payments = invoices
    .filter((i) => i.status === "paid")
    .map((inv) => ({
      id: generateId("pay"),
      invoice_id: inv.id,
      amount: inv.total,
      method: pickRandom(["Virement bancaire", "Mobile Money", "Espèces", "Carte bancaire"]),
      paid_on: (inv.paid_at || formatDateToISO(new Date())).slice(0, 10),
      notes: "",
      created_at: inv.paid_at,
    }));

  return { users: [demoUser], clients, invoices, items, payments };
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
        payments: parsed.payments ?? defaults.payments,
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
