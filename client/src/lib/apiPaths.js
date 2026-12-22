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
    INVOICES: {
        LIST: "/invoices",
        GET: (id) => `/invoices/${id}`,
        CREATE: "/invoices",
        UPDATE: (id) => `/invoices/${id}`,
        DELETE: (id) => `/invoices/${id}`,
        STATUS: (id) => `/invoices/${id}/status`,
        DUPLICATE: (id) => `/invoices/${id}/duplicate`,
    },
    PAYMENTS: {
        LIST: '/payments',
        CREATE: '/payments',
        DELETE: (id) => `/payments/${id}`
    },
    
}

