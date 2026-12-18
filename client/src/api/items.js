import { apiClient } from "@/api/client";
import { API_PATHS } from "@/lib/apiPaths";
import { mock } from "@/mock/api";

// Activé par VITE_USE_MOCK=true dans .env (jamais en production)
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export const itemsApi = {
    list(filters = {}) {
        if (USE_MOCK) return mock.items.list(filters);
        return apiClient
            .get(API_PATHS.ITEMS.LIST, { params: filters })
            .then((res) => res.data.items);
    },

    create(payload) {
        if (USE_MOCK) return mock.items.create(payload);
        return apiClient
            .post(API_PATHS.ITEMS.CREATE, payload)
            .then((res) => res.data.item);
    },

    update(id, payload) {
        if (USE_MOCK) return mock.items.update(id, payload);
        return apiClient
            .patch(API_PATHS.ITEMS.UPDATE(id), payload)
            .then((res) => res.data.item);
    },

    remove(id) {
        if (USE_MOCK) return mock.items.remove(id);
        return apiClient
            .delete(API_PATHS.ITEMS.DELETE(id))
            .then((res) => res.data);
    },
};