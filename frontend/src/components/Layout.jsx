import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div>
            <nav className="glass-nav p-4 text-white flex justify-between items-center shadow-lg sticky top-0 z-50">
                <Link to="/" className="text-xl font-bold">SIMS</Link>
                <div>
                    {user ? (
                        <div className="flex items-center gap-4">
                            <span>Hello, {user.name} ({user.role})</span>
                            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
                            {user.role === 'Admin' && <Link to="/admin" className="hover:underline">Admin Panel</Link>}
                            <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">Logout</button>
                        </div>
                    ) : (
                        <div className="flex gap-4">
                            <Link to="/login" className="hover:underline">Login</Link>
                            <Link to="/register" className="hover:underline">Register</Link>
                        </div>
                    )}
                </div>
            </nav>
            <main className="p-6">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
