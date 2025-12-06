export interface DashboardStats {
    totalUsers: number;
    totalStores: number;
    totalRatings: number;
}

export interface StoreWithRating {
    id: number;
    name: string;
    email: string;
    address: string;
    averageRating: number;
    userRating?: number;
}
