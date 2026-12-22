import {
  store,
  publicUser,
  persistStore,
  getActiveMockUser,
  getEffectiveInvoiceStatus,
  generateId,
  formatDateToISO,
  roundToTwoDecimals,
} from "./store";

const delay = (ms = 700) => new Promise((r) => setTimeout(r, ms));
const clone = (data) => JSON.parse(JSON.stringify(data));
const toNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const httpError = (status, message, details = undefined) => ({ status, message, details, });
const serializeClient = ({ created_at, ...client }, stats = {}) => ({
  ...client,
  createdAt: created_at,
  ...stats,
});

const serializeInvoice = ({
  client_id,
  invoice_number,
  issue_date,
  due_date,
  created_at,
  ...invoice
}) => ({
  ...invoice,
  clientId: client_id,
  invoiceNumber: invoice_number,
  issueDate: issue_date,
  dueDate: due_date,
  createdAt: created_at,
});

function serializeInvoiceList(invoice) {
  const client = findClientById(invoice.client_id);
  const { items, ...invoiceWithoutItems } = clone(invoice);

  return {
    ...serializeInvoice(invoiceWithoutItems),
    clientName: client?.name ?? null,
    clientCompany: client?.company ?? "",
    effectiveStatus: getEffectiveInvoiceStatus(invoice),
  };
}


function findClientById(clientId) {
  if (!clientId) return null;
  return store.clients?.find((c) => c.id === clientId) ?? null;
}

function findInvoiceById(invoiceId) {
  if (!invoiceId) return null;
  return store.invoices?.find((invoice) => invoice.id === invoiceId) || null;
}



function computeClientStats(invoices = []) {
  let count = 0;
  let totalBilled = 0;
  let outstanding = 0;

  for (const inv of invoices) {
    if (inv.status === "draft" || inv.status === "cancelled") continue;
    const total = toNumber(inv.total);
    count += 1;
    totalBilled += total;
    if (inv.status !== "paid") {
      outstanding += total;
    }
  }

  return {
    count,
    totalBilled: roundToTwoDecimals(totalBilled),
    outstanding: roundToTwoDecimals(outstanding),
  };
}


// Filtre par onglet de statut ("all", "overdue", "sent", "paid", "draft", etc.)
function matchesStatus(invoice, status) {
  if (!status || status === "all") return true;

  const effectiveStatus = getEffectiveInvoiceStatus(invoice);
  if (status === "overdue") return effectiveStatus === "overdue";
  if (status === "sent") {
    return invoice.status === "sent" && effectiveStatus !== "overdue";
  }
  return invoice.status === status;
}

// Filtre par recherche textuelle (numéro de facture ou nom du client)
function matchesSearch(invoice, query) {
  if (!query) return true;

  const normalizedQuery = String(query).trim().toLowerCase();
  if (!normalizedQuery) return true;

  const client = findClientById(invoice.client_id);
  const matchesNumber = invoice.invoice_number
    ?.toLowerCase()
    .includes(normalizedQuery);
  const matchesClient = client?.name?.toLowerCase().includes(normalizedQuery);

  return Boolean(matchesNumber || matchesClient);
}

// Compare deux factures selon le champ et l'ordre demandés
function compareInvoices(a, b, sort = "issue_date", order = "desc") {
  const direction = order === "asc" ? 1 : -1;

  if (sort === "total") {
    return (Number(a.total) - Number(b.total)) * direction;
  }

  const dateA = new Date(a[sort] || 0).getTime();
  const dateB = new Date(b[sort] || 0).getTime();
  return (dateA - dateB) * direction;
}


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
  /* ── Clients ── */
  clients: {
    async list(filters = {}) {
      await delay();
      const query = String(filters.search ?? filters.q ?? "")
        .trim()
        .toLowerCase();

      const allInvoices = store.invoices ?? [];
      return store.clients
        .filter((client) => {
          if (!query) return true;
          return (
            client.name?.toLowerCase().includes(query) ||
            client.company?.toLowerCase().includes(query) ||
            client.email?.toLowerCase().includes(query)
          );
        })
        .map((client) => {
          const clientInvoices = allInvoices.filter(
            (inv) => inv.client_id === client.id,
          );
          const stats = computeClientStats(clientInvoices);
          return serializeClient(clone(client), stats);
        })
        .sort((a, b) => a.name.localeCompare(b.name))

    },
    async get(id) {
      await delay();
      const client = findClientById(id);
      if (!client) throw httpError(404, "Client introuvable.");

      const clientInvoices = (store.invoices ?? [])
        .filter((inv) => inv.client_id === id)
        .map((inv) => serializeInvoice(clone(inv)))
        .sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate));

      console.log(clientInvoices)
      return {
        client: serializeClient(clone(client)),
        invoices: clientInvoices,
        stats: computeClientStats(clientInvoices),
      };
    },
    async create(payload = {}) {
      await delay();
      const name = String(payload.name ?? "").trim();
      if (!name) throw httpError(400, "Le nom du client est requis.");

      const newClient = {
        id: generateId("cl"),
        name,
        email: String(payload.email ?? "").trim(),
        company: String(payload.company ?? "").trim(),
        phone: String(payload.phone ?? "").trim(),
        address: String(payload.address ?? "").trim(),
        notes: String(payload.notes ?? "").trim(),
        created_at: formatDateToISO(),
      };

      store.clients.push(newClient);
      const stats = computeClientStats([]);
      persistStore();
      return serializeClient(clone(newClient), stats);
    },
    async update(id, payload = {}) {
      await delay();
      const client = findClientById(id);
      if (!client) throw httpError(404, "Client introuvable.");

      if (payload.name !== undefined && !String(payload.name).trim()) {
        throw httpError(400, "Le nom du client est requis.");
      }

      const fields = ["name", "email", "company", "phone", "address", "notes"];
      for (const field of fields) {
        if (payload[field] !== undefined) {
          client[field] = String(payload[field] ?? "").trim();
        }
      }

      persistStore();
      return serializeClient(clone(client));
    },
    async remove(id) {
      await delay();
      const exists = findClientById(id);
      if (!exists) throw httpError(404, "Client introuvable.");

      store.clients = store.clients.filter((c) => c.id !== id);

      // Dissocie les factures éventuelles sans les supprimer
      if (Array.isArray(store.invoices)) {
        store.invoices.forEach((inv) => {
          if (inv.client_id === id) inv.client_id = null;
        });
      }

      persistStore();
      return { ok: true };
    },


  },
  /* ── Invoices ── */
  invoices: {
    async list(params = {}) {
      await delay();
      const {
        status,
        client_id,
        search,
        sort = "issue_date",
        order = "desc",
      } = params;

      return (store.invoices ?? [])
        .filter((inv) => !client_id || inv.client_id === client_id)
        .filter((inv) => matchesStatus(inv, status))
        .filter((inv) => matchesSearch(inv, search))
        .sort((a, b) => compareInvoices(a, b, sort, order))
        .map(serializeInvoiceList);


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
