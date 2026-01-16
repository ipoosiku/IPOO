import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api/v1';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('admin_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Error handling interceptor
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export const authAPI = {
    login: (credentials) => apiClient.post('/auth/login', credentials),
    logout: () => {
        localStorage.removeItem('admin_token');
        return Promise.resolve();
    }
};

export const productsAPI = {
    getAll: (params) => apiClient.get('/products', { params }),
    getOne: (id) => apiClient.get(`/products/${id}`),
    create: (data) => apiClient.post('/products', data),
    update: (id, data) => apiClient.put(`/products/${id}`, data),
    delete: (id) => apiClient.delete(`/products/${id}`)
};

export const ordersAPI = {
    getAll: (params) => apiClient.get('/orders', { params }),
    getOne: (id) => apiClient.get(`/orders/${id}`),
    updateStatus: (id, status) => apiClient.patch(`/orders/${id}/status`, { status }),
    create: (data) => apiClient.post('/orders', data),
    update: (id, data) => apiClient.put(`/orders/${id}`, data),
    delete: (id) => apiClient.delete(`/orders/${id}`)
};

export const customersAPI = {
    getAll: (params) => apiClient.get('/customers', { params }),
    getOne: (id) => apiClient.get(`/customers/${id}`),
    create: (data) => apiClient.post('/customers', data),
    update: (id, data) => apiClient.put(`/customers/${id}`, data),
    delete: (id) => apiClient.delete(`/customers/${id}`),
    getAnalytics: () => apiClient.get('/customers/analytics/overview')
};

export const usersAPI = {
    getAll: (params) => apiClient.get('/users', { params }),
    getOne: (id) => apiClient.get(`/users/${id}`),
    create: (data) => apiClient.post('/users', data),
    update: (id, data) => apiClient.put(`/users/${id}`, data),
    delete: (id) => apiClient.delete(`/users/${id}`),
    updateRole: (id, role) => apiClient.patch(`/users/${id}/role`, { role })
};

export const inventoryAPI = {
    getAll: (params) => apiClient.get('/inventory', { params }),
    update: (id, data) => apiClient.put(`/inventory/${id}`, data),
    getAlerts: () => apiClient.get('/inventory/alerts')
};

export const categoriesAPI = {
    getAll: (params) => apiClient.get('/categories', { params }),
    getOne: (id) => apiClient.get(`/categories/${id}`),
    create: (data) => apiClient.post('/categories', data),
    update: (id, data) => apiClient.put(`/categories/${id}`, data),
    delete: (id) => apiClient.delete(`/categories/${id}`)
};

export const analyticsAPI = {
    getDashboard: (params) => apiClient.get('/analytics/dashboard', { params }),
    getOrders: (params) => apiClient.get('/analytics/orders', { params }),
    getRevenue: (params) => apiClient.get('/analytics/revenue', { params }),
    getCustomers: (params) => apiClient.get('/analytics/customers', { params }),
    getProducts: (params) => apiClient.get('/analytics/products', { params }),
    getTimeSeries: (params) => apiClient.get('/analytics/timeseries', { params })
};

export const notificationsAPI = {
    getAll: (params) => apiClient.get('/notifications', { params }),
    markAsRead: (id) => apiClient.patch(`/notifications/${id}/read`),
    markAllAsRead: () => apiClient.patch('/notifications/read-all'),
    delete: (id) => apiClient.delete(`/notifications/${id}`)
};

export default apiClient;

