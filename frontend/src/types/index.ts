export interface User {
    id: number;
    name: string;
    email: string;
    address: string;
    role: 'admin' | 'user' | 'store_owner';
    storeId?: number;
}

export interface Store {
    id: number;
    name: string;
    email: string;
    address: string;
    averageRating?: number;
    userRating?: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface Rating {
    id: number;
    userId: number;
    storeId: number;
    rating: number;
    User?: User;
    createdAt?: string;
}

export interface AuthResponse {
    message: string;
    token: string;
    user: User;
}

export interface DashboardStats {
    totalUsers: number;
    totalStores: number;
    totalRatings: number;
}

export interface ApiError {
    message: string;
    errors?: Array<{ msg: string; param: string }>;
}
