import { Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateTicket from './pages/CreateTicket';

import AdminDashboard from './pages/AdminDashboard';
import TicketDetail from './pages/TicketDetail';
import { useEffect } from 'react';

// Component to handle background switching
const BackgroundController = () => {
    const location = useLocation();

    useEffect(() => {
        const body = document.body;
        // Check if path is login, register, or root
        if (['/', '/login', '/register'].includes(location.pathname)) {
            body.classList.remove('bg-dashboard');
            body.classList.add('bg-landing');
        } else {
            body.classList.remove('bg-landing');
            body.classList.add('bg-dashboard');
        }
    }, [location]);

    return null;
};

function App() {
    return (
        <AuthProvider>
            <BackgroundController />
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/" element={<Login />} />

                    <Route element={<ProtectedRoute />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/create-ticket" element={<CreateTicket />} />
                        <Route path="/ticket/:id" element={<TicketDetail />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                    </Route>

                </Route>
            </Routes>
        </AuthProvider>
    );
}

export default App;
