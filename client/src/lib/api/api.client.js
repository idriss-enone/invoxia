import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const apiClient = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: { "Content-Type": "application/json" },
});


apiClient.interceptors.response.use(
    (response) => response,

    (error) => {
        const message =
            error.response?.data?.error?.message ||
            error.message ||
            "La requête a échoué";
        return Promise.reject({
            status: error.response?.status,
            message,
            details: error.response?.data?.error?.details,
            original: error,
        });
    }

);

