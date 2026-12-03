import { apiClient } from "@/lib/api/api.client";
import { API_PATHS } from "@/constants/api.constants";
import { mock } from "@/mock/api";

// Activé par VITE_USE_MOCK=true dans client/.env (jamais en production)
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export class AuthService {
  async login(payload) {
    // payload = { email, password, remember }
    if (USE_MOCK) return mock.login(payload);
    const res = await apiClient.post(API_PATHS.AUTH.LOGIN, payload);
    return res.data;
  }

  async register(payload) {
    // payload = { name, email, password }
    if (USE_MOCK) return mock.register(payload);
    const res = await apiClient.post(API_PATHS.AUTH.REGISTER, payload);
    return res.data;
  }

  async getMe() {
    if (USE_MOCK) return mock.me();
    const res = await apiClient.get(API_PATHS.AUTH.ME);
    return res.data;
  }

  async updateProfile(payload) {
    if (USE_MOCK) return mock.updateProfile(payload);
    const res = await apiClient.patch(API_PATHS.AUTH.PROFILE, payload);
    return res.data;
  }

  async changePassword(payload) {
    // payload = { currentPassword, newPassword }
    if (USE_MOCK) return mock.changePassword(payload);
    const res = await apiClient.post(API_PATHS.AUTH.CHANGE_PASSWORD, payload);
    return res.data;
  }

  async logout() {
    if (USE_MOCK) return mock.logout();
    const res = await apiClient.post(API_PATHS.AUTH.LOGOUT);
    return res.data;
  }
}

export const authService = new AuthService();