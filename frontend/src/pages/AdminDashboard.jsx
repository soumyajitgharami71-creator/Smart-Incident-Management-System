import { useEffect, useState } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/tickets/stats');
                setStats(data);
            } catch (error) {
                console.error('Error fetching stats', error);
            } finally {
                setLoading(false);
            }
        };

        if (user && user.role === 'Admin') {
            fetchStats();
        }
    }, [user]);

    if (!user || user.role !== 'Admin') {
        return <div className="p-6 text-red-600">Access Denied: Admins Only</div>;
    }

    if (loading) return <div>Loading Analytics...</div>;

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Admin Analytics Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-blue-600 text-white p-6 rounded shadow">
                    <h3 className="text-lg">Total Tickets</h3>
                    <p className="text-4xl font-bold">{stats?.totalTickets}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="text-xl font-semibold mb-4 border-b pb-2">By Status</h3>
                    <ul>
                        {stats?.statusStats.map(stat => (
                            <li key={stat._id} className="flex justify-between py-2">
                                <span>{stat._id}</span>
                                <span className="font-bold">{stat.count}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-white p-6 rounded shadow">
                    <h3 className="text-xl font-semibold mb-4 border-b pb-2">By Category</h3>
                    <ul>
                        {stats?.categoryStats.map(stat => (
                            <li key={stat._id} className="flex justify-between py-2">
                                <span>{stat._id}</span>
                                <span className="font-bold">{stat.count}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-white p-6 rounded shadow">
                    <h3 className="text-xl font-semibold mb-4 border-b pb-2">By Priority</h3>
                    <ul>
                        {stats?.priorityStats.map(stat => (
                            <li key={stat._id} className="flex justify-between py-2">
                                <span>{stat._id}</span>
                                <span className="font-bold">{stat.count}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
