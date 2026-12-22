import { apiClient } from "@/api/client";
import { API_PATHS } from "@/lib/apiPaths";
import { mock } from "@/mock/api";

// Activé par VITE_USE_MOCK=true dans .env (jamais en production)
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export const invoicesApi = {
  list(filters = {}) {
    if (USE_MOCK) return mock.invoices.list(filters);
    return apiClient
      .get(API_PATHS.INVOICES.LIST, { params: filters })
      .then((res) => res.data.invoices);
  },

  get(id) {
    if (USE_MOCK) return mock.invoices.get(id);
    return apiClient
      .get(API_PATHS.INVOICES.GET(id))
      .then((res) => res.data.invoice);
  },

  create(payload) {
    if (USE_MOCK) return mock.invoices.create(payload);
    return apiClient
      .post(API_PATHS.INVOICES.CREATE, payload)
      .then((res) => res.data.invoice);
  },

  update(id, payload) {
    if (USE_MOCK) return mock.invoices.update(id, payload);
    return apiClient
      .patch(API_PATHS.INVOICES.UPDATE(id), payload)
      .then((res) => res.data.invoice);
  },

  updateStatus(id, status) {
    if (USE_MOCK) return mock.invoices.updateStatus(id, status);
    return apiClient
      .patch(API_PATHS.INVOICES.STATUS(id), { status })
      .then((res) => res.data.invoice);
  },

  duplicate(id) {
    if (USE_MOCK) return mock.invoices.duplicate(id);
    return apiClient
      .post(API_PATHS.INVOICES.DUPLICATE(id))
      .then((res) => res.data.invoice);
  },

  remove(id) {
    if (USE_MOCK) return mock.invoices.remove(id);
    return apiClient
      .delete(API_PATHS.INVOICES.DELETE(id))
      .then((res) => res.data);
  },
};
