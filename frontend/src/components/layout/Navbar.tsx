import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/button';
import { LogOut, Home } from 'lucide-react';

const Navbar: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getDashboardLink = () => {
        switch (user?.role) {
            case 'admin':
                return '/admin';
            case 'store_owner':
                return '/store';
            case 'user':
                return '/dashboard';
            default:
                return '/';
        }
    };

    return (
        <nav className="border-b bg-background">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to={getDashboardLink()} className="flex items-center space-x-2">
                    <Home className="h-6 w-6" />
                    <span className="text-xl font-bold">Store Rating Platform</span>
                </Link>

                {user && (
                    <div className="flex items-center space-x-4">
                        <div className="text-sm">
                            <p className="font-medium">{user.name}</p>
                            <p className="text-muted-foreground capitalize">{user.role.replace('_', ' ')}</p>
                        </div>
                        <Button variant="outline" onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4" />
                            Logout
                        </Button>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
