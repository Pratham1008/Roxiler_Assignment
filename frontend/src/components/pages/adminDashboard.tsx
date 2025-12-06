import React, { useEffect, useState } from 'react';
import Navbar from '../layout/Navbar';
import { adminAPI } from '../../services/api';
import { DashboardStats, Store, User } from '../../types';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Search, Users, Store as StoreIcon, Star, Plus } from 'lucide-react';

interface NewUser {
    name: string;
    email: string;
    password: string;
    address: string;
    role: 'user' | 'admin' | 'store_owner';
}

interface NewStore {
    name: string;
    email: string;
    address: string;
    ownerName: string;
    ownerEmail: string;
    ownerPassword: string;
    ownerAddress: string;
}

const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [stores, setStores] = useState<Store[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [storeFilter, setStoreFilter] = useState({ name: '', email: '', address: '' });
    const [userFilter, setUserFilter] = useState({ name: '', email: '', address: '', role: '' });
    const [loading, setLoading] = useState(true);

    const [creatingUser, setCreatingUser] = useState(false);
    const [creatingStore, setCreatingStore] = useState(false);
    const [newUser, setNewUser] = useState<NewUser>({
        name: '',
        email: '',
        password: '',
        address: '',
        role: 'user',
    });
    const [newStore, setNewStore] = useState<NewStore>({
        name: '',
        email: '',
        address: '',
        ownerName: '',
        ownerEmail: '',
        ownerPassword: '',
        ownerAddress: '',
    });

    useEffect(() => {
        const load = async () => {
            try {
                const [statsRes, storesRes, usersRes] = await Promise.all([
                    adminAPI.getDashboardStats(),
                    adminAPI.getStores(),
                    adminAPI.getUsers(),
                ]);
                setStats(statsRes);
                setStores(storesRes);
                setUsers(usersRes);
            } catch (err) {
                console.error('Dashboard load error:', err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const handleStoreSearch = async () => {
        try {
            const res = await adminAPI.getStores(storeFilter);
            setStores(res);
        } catch (err) {
            console.error('Store search error:', err);
        }
    };

    const handleUserSearch = async () => {
        try {
            const res = await adminAPI.getUsers(userFilter);
            setUsers(res);
        } catch (err) {
            console.error('User search error:', err);
        }
    };

    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setCreatingUser(true);
            await adminAPI.createUser(newUser);

            const updatedUsers = await adminAPI.getUsers();
            setUsers(updatedUsers);

            setNewUser({
                name: '',
                email: '',
                password: '',
                address: '',
                role: 'user',
            });
        } catch (err) {
            console.error('Create user error:', err);
        } finally {
            setCreatingUser(false);
        }
    };

    const handleCreateStore = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setCreatingStore(true);
            await adminAPI.createStore(newStore);

            const updatedStores = await adminAPI.getStores();
            setStores(updatedStores);

            setNewStore({
                name: '',
                email: '',
                address: '',
                ownerName: '',
                ownerEmail: '',
                ownerPassword: '',
                ownerAddress: '',
            });
        } catch (err) {
            console.error('Create store error:', err);
        } finally {
            setCreatingStore(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-indigo-100">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-100">
            <Navbar />
            <div className="container mx-auto px-4 py-8 space-y-8">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
                    <p className="text-muted-foreground">
                        Manage users, stores and monitor overall platform activity.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium flex items-center gap-2">
                                <Users className="h-4 w-4" />
                                Total Users
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold">
                                {stats ? stats.totalUsers : '...'}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium flex items-center gap-2">
                                <StoreIcon className="h-4 w-4" />
                                Total Stores
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold">
                                {stats ? stats.totalStores : '...'}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium flex items-center gap-2">
                                <Star className="h-4 w-4" />
                                Total Ratings
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold">
                                {stats ? stats.totalRatings : '...'}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Plus className="h-5 w-5" />
                            Create User
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleCreateUser} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Name (20–60 chars)</Label>
                                <Input
                                    value={newUser.name}
                                    onChange={(e) => setNewUser(p => ({ ...p, name: e.target.value }))}
                                    required
                                    minLength={20}
                                    maxLength={60}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Email</Label>
                                <Input
                                    type="email"
                                    value={newUser.email}
                                    onChange={(e) => setNewUser(p => ({ ...p, email: e.target.value }))}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Password (8–16 chars)</Label>
                                <Input
                                    type="password"
                                    value={newUser.password}
                                    onChange={(e) => setNewUser(p => ({ ...p, password: e.target.value }))}
                                    required
                                    minLength={8}
                                    maxLength={16}
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label>Address (max 400 chars)</Label>
                                <Input
                                    value={newUser.address}
                                    onChange={(e) => setNewUser(p => ({ ...p, address: e.target.value }))}
                                    required
                                    maxLength={400}
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label>Role</Label>
                                <select
                                    className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    value={newUser.role}
                                    onChange={(e) => setNewUser(p => ({ ...p, role: e.target.value as NewUser['role'] }))}
                                >
                                    <option value="user">Normal User</option>
                                    <option value="admin">Admin</option>
                                    <option value="store_owner">Store Owner</option>
                                </select>
                            </div>
                            <div className="md:col-span-2 flex justify-end">
                                <Button type="submit" disabled={creatingUser} className="w-full md:w-auto">
                                    {creatingUser ? 'Creating...' : 'Create User'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Plus className="h-5 w-5" />
                            Create Store & Owner
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleCreateStore} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Store Name</Label>
                                <Input
                                    value={newStore.name}
                                    onChange={(e) => setNewStore(p => ({ ...p, name: e.target.value }))}
                                    required
                                    minLength={10}
                                    maxLength={60}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Store Email</Label>
                                <Input
                                    type="email"
                                    value={newStore.email}
                                    onChange={(e) => setNewStore(p => ({ ...p, email: e.target.value }))}
                                    required
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label>Store Address</Label>
                                <Input
                                    value={newStore.address}
                                    onChange={(e) => setNewStore(p => ({ ...p, address: e.target.value }))}
                                    required
                                    maxLength={400}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Owner Name</Label>
                                <Input
                                    value={newStore.ownerName}
                                    onChange={(e) => setNewStore(p => ({ ...p, ownerName: e.target.value }))}
                                    required
                                    minLength={10}
                                    maxLength={60}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Owner Email</Label>
                                <Input
                                    type="email"
                                    value={newStore.ownerEmail}
                                    onChange={(e) => setNewStore(p => ({ ...p, ownerEmail: e.target.value }))}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Owner Password</Label>
                                <Input
                                    type="password"
                                    value={newStore.ownerPassword}
                                    onChange={(e) => setNewStore(p => ({ ...p, ownerPassword: e.target.value }))}
                                    required
                                    minLength={8}
                                    maxLength={16}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Owner Address</Label>
                                <Input
                                    value={newStore.ownerAddress}
                                    onChange={(e) => setNewStore(p => ({ ...p, ownerAddress: e.target.value }))}
                                    required
                                    maxLength={400}
                                />
                            </div>
                            <div className="md:col-span-2 flex justify-end">
                                <Button type="submit" disabled={creatingStore} className="w-full md:w-auto">
                                    {creatingStore ? 'Creating...' : 'Create Store & Owner'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <StoreIcon className="h-5 w-5" />
                            Stores
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-col md:flex-row gap-3">
                            <Input
                                placeholder="Filter by name"
                                value={storeFilter.name}
                                onChange={(e) => setStoreFilter((p) => ({ ...p, name: e.target.value }))}
                            />
                            <Input
                                placeholder="Filter by email"
                                value={storeFilter.email}
                                onChange={(e) => setStoreFilter((p) => ({ ...p, email: e.target.value }))}
                            />
                            <Input
                                placeholder="Filter by address"
                                value={storeFilter.address}
                                onChange={(e) => setStoreFilter((p) => ({ ...p, address: e.target.value }))}
                            />
                            <Button onClick={handleStoreSearch} className="md:w-auto w-full">
                                <Search className="h-4 w-4 mr-1" />
                                Search
                            </Button>
                        </div>

                        <div className="overflow-x-auto rounded-md border bg-card">
                            <table className="w-full text-sm">
                                <thead className="bg-muted/50">
                                <tr>
                                    <th className="text-left px-4 py-2">Name</th>
                                    <th className="text-left px-4 py-2">Email</th>
                                    <th className="text-left px-4 py-2">Address</th>
                                    <th className="text-left px-4 py-2">Rating</th>
                                </tr>
                                </thead>
                                <tbody>
                                {stores.map((s) => (
                                    <tr key={s.id} className="border-t hover:bg-muted/40">
                                        <td className="px-4 py-2 font-medium">{s.name}</td>
                                        <td className="px-4 py-2">{s.email}</td>
                                        <td className="px-4 py-2 text-muted-foreground">{s.address}</td>
                                        <td className="px-4 py-2">
                        <span className="font-bold">
                          {s.averageRating?.toFixed(1) ?? '0.0'}
                        </span>
                                        </td>
                                    </tr>
                                ))}
                                {stores.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                                            No stores found.
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Users list */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Users className="h-5 w-5" />
                            Users
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-col md:flex-row gap-3">
                            <Input
                                placeholder="Filter by name"
                                value={userFilter.name}
                                onChange={(e) => setUserFilter((p) => ({ ...p, name: e.target.value }))}
                            />
                            <Input
                                placeholder="Filter by email"
                                value={userFilter.email}
                                onChange={(e) => setUserFilter((p) => ({ ...p, email: e.target.value }))}
                            />
                            <Input
                                placeholder="Filter by address"
                                value={userFilter.address}
                                onChange={(e) => setUserFilter((p) => ({ ...p, address: e.target.value }))}
                            />
                            <Input
                                placeholder="Role: admin/user/store_owner"
                                value={userFilter.role}
                                onChange={(e) => setUserFilter((p) => ({ ...p, role: e.target.value }))}
                            />
                            <Button onClick={handleUserSearch} className="md:w-auto w-full">
                                <Search className="h-4 w-4 mr-1" />
                                Search
                            </Button>
                        </div>

                        <div className="overflow-x-auto rounded-md border bg-card">
                            <table className="w-full text-sm">
                                <thead className="bg-muted/50">
                                <tr>
                                    <th className="text-left px-4 py-2">Name</th>
                                    <th className="text-left px-4 py-2">Email</th>
                                    <th className="text-left px-4 py-2">Address</th>
                                    <th className="text-left px-4 py-2">Role</th>
                                </tr>
                                </thead>
                                <tbody>
                                {users.map((u) => (
                                    <tr key={u.id} className="border-t hover:bg-muted/40">
                                        <td className="px-4 py-2 font-medium">{u.name}</td>
                                        <td className="px-4 py-2">{u.email}</td>
                                        <td className="px-4 py-2 text-muted-foreground">{u.address}</td>
                                        <td className="px-4 py-2">
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium capitalize">
                          {u.role.replace('_', ' ')}
                        </span>
                                        </td>
                                    </tr>
                                ))}
                                {users.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                                            No users found.
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default AdminDashboard;
