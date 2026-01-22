import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    withCredentials: true,
});

// Track if we're currently refreshing the token
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

// Response interceptor for handling token refresh
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // If error is 401 and we haven't already tried to refresh
        if (error.response?.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                // If already refreshing, queue this request
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                }).then(() => {
                    return api(originalRequest);
                }).catch(err => {
                    return Promise.reject(err);
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                // Try to refresh the token
                await api.post('/auth/refresh/');
                processQueue(null);
                return api(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError);
                // Dispatch custom event for session expired
                window.dispatchEvent(new CustomEvent('session-expired'));
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    login: (credentials) => api.post('/auth/login/', credentials),
    logout: () => api.post('/auth/logout/'),
    refresh: () => api.post('/auth/refresh/'),
    me: () => api.get('/auth/me/'),
};

// Public API
export const publicAPI = {
    getProjects: (params) => api.get('/projects/', { params }),
    getProject: (id) => api.get(`/projects/${id}/`),
    getServices: () => api.get('/services/'),
    getSkills: () => api.get('/skills/'),
    getContactMethods: () => api.get('/contact-methods/'),
    getSiteSettings: () => api.get('/site-settings/'),
    submitContact: (data) => api.post('/contact/', data),
};

// Admin API
export const adminAPI = {
    // Dashboard
    getDashboardStats: () => api.get('/admin/dashboard/'),

    // Clients
    getClients: () => api.get('/admin/clients/'),
    getClient: (id) => api.get(`/admin/clients/${id}/`),
    createClient: (data) => api.post('/admin/clients/', data),
    updateClient: (id, data) => api.patch(`/admin/clients/${id}/`, data),
    deleteClient: (id) => api.delete(`/admin/clients/${id}/`),

    // Projects
    getProjects: () => api.get('/admin/projects/'),
    getProject: (id) => api.get(`/admin/projects/${id}/`),
    createProject: (data) => api.post('/admin/projects/', data),
    updateProject: (id, data) => api.patch(`/admin/projects/${id}/`, data),
    deleteProject: (id) => api.delete(`/admin/projects/${id}/`),

    // Services
    getServices: () => api.get('/admin/services/'),
    createService: (data) => api.post('/admin/services/', data),
    updateService: (id, data) => api.patch(`/admin/services/${id}/`, data),
    deleteService: (id) => api.delete(`/admin/services/${id}/`),

    // Messages
    getMessages: () => api.get('/admin/messages/'),
    getUnreadMessages: () => api.get('/admin/messages/unread/'),
    getMessageStats: () => api.get('/admin/messages/stats/'),
    markMessageRead: (id) => api.patch(`/admin/messages/${id}/mark_read/`),
    deleteMessage: (id) => api.delete(`/admin/messages/${id}/`),

    // Contact Methods
    getContactMethods: () => api.get('/admin/contact-methods/'),
    updateContactMethod: (id, data) => api.patch(`/admin/contact-methods/${id}/`, data),

    // Site Settings
    getSiteSettings: () => api.get('/admin/settings/'),
    updateSiteSettings: (data) => api.patch('/admin/settings/', data),
};

export default api;
