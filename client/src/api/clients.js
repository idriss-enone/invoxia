import { apiClient } from "@/api/client";
import { API_PATHS } from "@/lib/apiPaths";
import { mock } from "@/mock/api";

// Activé par VITE_USE_MOCK=true dans .env (jamais en production)
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export const clientApi = {
    list(filters = {}) {
        if (USE_MOCK) return mock.clients.list(filters);
        return apiClient
            .get(API_PATHS.CLIENTS.LIST, { params: filters })
            .then((res) => res.data.clients);
    },

    get(id) {
        if (USE_MOCK) return mock.clients.get(id);
        return apiClient.get(API_PATHS.CLIENTS.GET(id)).then((res) => res.data);
    },

    create(payload) {
        if (USE_MOCK) return mock.clients.create(payload);
        return apiClient
            .post(API_PATHS.CLIENTS.CREATE, payload)
            .then((res) => res.data.client);
    },

    update(id, payload) {
        if (USE_MOCK) return mock.clients.update(id, payload);
        return apiClient
            .patch(API_PATHS.CLIENTS.UPDATE(id), payload)
            .then((res) => res.data.client);
    },

    remove(id) {
        if (USE_MOCK) return mock.clients.remove(id);
        return apiClient
            .delete(API_PATHS.CLIENTS.DELETE(id))
            .then((res) => res.data);
    },
};