import React, { useEffect, useState } from 'react';
import Navbar from '../layout/Navbar';
import { storeAPI } from '../../services/api';
import { Rating, Store } from '../../types';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '../ui/card';
import { Star, Users, Mail, MapPin } from 'lucide-react';

const StoreDashboard: React.FC = () => {
    const [store, setStore] = useState<Store | null>(null);
    const [ratings, setRatings] = useState<Rating[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await storeAPI.getDashboard();
                setStore(res.store);
                setRatings(res.ratings);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const avg = store?.averageRating ?? 0;
    const totalRaters = ratings.length;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-100">
            <Navbar />
            <div className="container mx-auto px-4 py-8 space-y-8">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Store Owner Dashboard</h1>
                    <p className="text-muted-foreground">
                        See how users rate your store and understand your audience.
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-16">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
                    </div>
                ) : !store ? (
                    <p className="text-muted-foreground">No store associated with this account.</p>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Card className="md:col-span-2">
                                <CardHeader>
                                    <CardTitle className="text-2xl">{store.name}</CardTitle>
                                    <CardDescription>Your public store information</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-2 text-sm">
                                    <div className="flex items-center gap-2">
                                        <Mail className="h-4 w-4 text-muted-foreground" />
                                        <span>{store.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4 text-muted-foreground" />
                                        <span>{store.address}</span>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Rating Overview</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center gap-2">
                                        <Star className="h-6 w-6 text-yellow-400 fill-yellow-400" />
                                        <span className="text-3xl font-bold">{Number(avg).toFixed(1)}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Users className="h-4 w-4" />
                                        <span>{totalRaters} user{totalRaters !== 1 && 's'} rated</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Recent Ratings</CardTitle>
                                <CardDescription>Users who submitted ratings for your store</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {ratings.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">
                                        No ratings yet. Encourage users to rate your store.
                                    </p>
                                ) : (
                                    <div className="space-y-3">
                                        {ratings.map((r) => (
                                            <div
                                                key={r.id}
                                                className="flex justify-between items-center border-b last:border-b-0 pb-2"
                                            >
                                                <div>
                                                    <p className="font-medium">{r.User?.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {r.User?.email}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                                                    <span className="font-semibold">{r.rating}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </>
                )}
            </div>
        </div>
    );
};

export default StoreDashboard;
