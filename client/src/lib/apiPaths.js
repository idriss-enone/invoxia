export const API_PATHS = {
    AUTH: {
        REGISTER: '/auth/register',
        LOGIN: '/auth/login',
        LOGOUT: '/auth/logout',
        ME: '/auth/me',
        PROFILE: "/auth/profile",
        CHANGE_PASSWORD: "/auth/change-password",
    },
    ITEMS: {
        LIST: '/items',
        CREATE: '/items',
        UPDATE: (id) => `/items/${id}`,
        DELETE: (id) => `/items/${id}`
    },
    CLIENTS: {
        LIST: '/clients',
        CREATE: '/clients',
        GET: (id) => `/clients/${id}`,
        UPDATE: (id) => `/clients/${id}`,
        DELETE: (id) => `/clients/${id}`
    },
    
}

