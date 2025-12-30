import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api', // Hardcoded for now
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to attach the token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token'); // Using localStorage for simplicity
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle token refresh (optional/advanced, skipping for now)

export default api;
