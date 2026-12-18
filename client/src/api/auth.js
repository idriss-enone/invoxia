import { apiClient } from "@/api/client";
import { API_PATHS } from "@/lib/apiPaths";
import { mock } from "@/mock/api";

// Activé par VITE_USE_MOCK=true dans .env (jamais en production)
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export const authApi = {
  login(payload) {
    if (USE_MOCK) return mock.auth.login(payload);
    return apiClient
      .post(API_PATHS.AUTH.LOGIN, payload)
      .then((res) => res.data);
  },

  register(payload) {
    if (USE_MOCK) return mock.auth.register(payload);
    return apiClient
      .post(API_PATHS.AUTH.REGISTER, payload)
      .then((res) => res.data);
  },

  getMe() {
    if (USE_MOCK) return mock.auth.me();
    return apiClient.get(API_PATHS.AUTH.ME).then((res) => res.data);
  },

  updateProfile(payload) {
    if (USE_MOCK) return mock.auth.updateProfile(payload);
    return apiClient
      .patch(API_PATHS.AUTH.PROFILE, payload)
      .then((res) => res.data);
  },

  changePassword(payload) {
    if (USE_MOCK) return mock.auth.changePassword(payload);
    return apiClient
      .post(API_PATHS.AUTH.CHANGE_PASSWORD, payload)
      .then((res) => res.data);
  },

  logout() {
    if (USE_MOCK) return mock.auth.logout();
    return apiClient.post(API_PATHS.AUTH.LOGOUT).then((res) => res.data);
  },
};
