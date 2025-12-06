import axios, { AxiosError } from 'axios';
import { AuthResponse, User, Store, Rating, DashboardStats, ApiError } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiError>) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const authAPI = {
    signup: (data: {
        name: string;
        email: string;
        password: string;
        address: string;
    }): Promise<AuthResponse> =>
        api.post('/auth/signup', data).then((res) => res.data),

    login: (email: string, password: string): Promise<AuthResponse> =>
        api.post('/auth/login', { email, password }).then((res) => res.data),
};

export const adminAPI = {
    getDashboardStats: (): Promise<DashboardStats> =>
        api.get('/admin/dashboard').then((res) => res.data),

    createUser: (data: {
        name: string;
        email: string;
        password: string;
        address: string;
        role: string;
    }) => api.post('/admin/users', data).then((res) => res.data),

    createStore: (data: {
        name: string;
        email: string;
        address: string;
        ownerName: string;
        ownerEmail: string;
        ownerPassword: string;
        ownerAddress: string;
    }) => api.post('/admin/stores', data).then((res) => res.data),

    getStores: (params?: {
        sortBy?: string;
        order?: string;
        name?: string;
        email?: string;
        address?: string;
    }): Promise<Store[]> =>
        api.get('/admin/stores', { params }).then((res) => res.data),

    getUsers: (params?: {
        sortBy?: string;
        order?: string;
        name?: string;
        email?: string;
        address?: string;
        role?: string;
    }): Promise<User[]> =>
        api.get('/admin/users', { params }).then((res) => res.data),
};

export const userAPI = {
    getStores: (params?: {
        sortBy?: string;
        order?: string;
        name?: string;
        address?: string;
    }): Promise<Store[]> =>
        api.get('/user/stores', { params }).then((res) => res.data),

    submitRating: (storeId: number, rating: number) =>
        api.post('/user/ratings', { storeId, rating }).then((res) => res.data),
};

export const storeAPI = {
    getDashboard: (): Promise<{ store: Store; ratings: Rating[] }> =>
        api.get('/store/dashboard').then((res) => res.data),
};

export default api;
