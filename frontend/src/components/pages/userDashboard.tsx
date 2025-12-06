import React, { useEffect, useState } from 'react';
import { Store } from '../../types';
import { userAPI } from '../../services/api';
import Navbar from '../layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Star, Search } from 'lucide-react';

const UserDashboard: React.FC = () => {
    const [stores, setStores] = useState<Store[]>([]);
    const [searchName, setSearchName] = useState('');
    const [searchAddress, setSearchAddress] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [selectedRating, setSelectedRating] = useState<{ [key: number]: number }>({});

    useEffect(() => {
        fetchStores();
    }, []);

    const fetchStores = async () => {
        try {
            const data = await userAPI.getStores();
            setStores(data);
        } catch (error) {
            console.error('Error fetching stores:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = async () => {
        setIsLoading(true);
        try {
            const data = await userAPI.getStores({
                name: searchName,
                address: searchAddress,
            });
            setStores(data);
        } catch (error) {
            console.error('Error searching stores:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRating = async (storeId: number, rating: number) => {
        try {
            await userAPI.submitRating(storeId, rating);
            setSelectedRating({ ...selectedRating, [storeId]: rating });
            fetchStores();
        } catch (error) {
            console.error('Error submitting rating:', error);
        }
    };

    const renderStars = (storeId: number, currentRating?: number | string) => {
        const ratingNum = Number(currentRating || 0);
        return (
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        onClick={() => handleRating(storeId, star)}
                        className="transition-transform hover:scale-110"
                    >
                        <Star
                            className={`h-6 w-6 ${
                                star <= ratingNum
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300'
                            }`}
                        />
                    </button>
                ))}
            </div>
        );
    };


    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">Store Directory</h1>
                    <p className="text-muted-foreground">Browse and rate stores</p>
                </div>

                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Search className="h-5 w-5" />
                            Search Stores
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-4">
                            <Input
                                placeholder="Search by name..."
                                value={searchName}
                                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setSearchName(e.target.value)}
                                className="flex-1"
                            />
                            <Input
                                placeholder="Search by address..."
                                value={searchAddress}
                                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setSearchAddress(e.target.value)}
                                className="flex-1"
                            />
                            <Button onClick={handleSearch}>Search</Button>
                        </div>
                    </CardContent>
                </Card>

                {isLoading ? (
                    <div className="flex justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {stores.map((store) => (
                            <Card key={store.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <CardTitle className="text-xl">{store.name}</CardTitle>
                                    <p className="text-sm text-muted-foreground">{store.email}</p>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-sm">{store.address}</p>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium">Average Rating:</span>
                                            <div className="flex items-center gap-1">
                                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                                <span className="font-bold">
                                                    {Number(store.averageRating || 0).toFixed(1)}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="pt-2 border-t">
                                            <p className="text-sm font-medium mb-2">Your Rating:</p>
                                            {renderStars(store.id, store.userRating || undefined)}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {!isLoading && stores.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">No stores found</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserDashboard;
