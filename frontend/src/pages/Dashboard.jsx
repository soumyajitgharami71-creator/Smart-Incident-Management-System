import { useEffect, useState } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const { data } = await api.get('/tickets');
                setTickets(data);
            } catch (error) {
                console.error('Error fetching tickets', error);
            } finally {
                setLoading(false);
            }
        };

        fetchTickets();
    }, []);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <Link to="/create-ticket" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    + New Ticket
                </Link>
            </div>

            {loading ? (
                <p>Loading tickets...</p>
            ) : tickets.length === 0 ? (
                <div className="text-center py-10  bg-white rounded shadow">
                    <p className="text-xl text-gray-600">No tickets found.</p>
                    <p className="text-gray-500">Create one to get started!</p>
                </div>
            ) : (
                <div className="overflow-x-auto glass-panel rounded-lg shadow-md">
                    <table className="min-w-full bg-transparent rounded-lg overflow-hidden">
                        <thead className="bg-gray-200">
                            <tr>
                                <th className="py-3 px-4 text-left">Title</th>
                                <th className="py-3 px-4 text-left">Category</th>
                                <th className="py-3 px-4 text-left">Status</th>
                                <th className="py-3 px-4 text-left">Priority</th>
                                <th className="py-3 px-4 text-left">Raised By</th>
                                <th className="py-3 px-4 text-left">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tickets.map(ticket => (
                                <tr key={ticket._id} className="border-b hover:bg-gray-50">
                                    <td className="py-3 px-4 font-medium">{ticket.title}</td>
                                    <td className="py-3 px-4">{ticket.category}</td>
                                    <td className="py-3 px-4">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold
                                            ${ticket.status === 'Open' ? 'bg-green-100 text-green-800' :
                                                ticket.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-gray-100 text-gray-800'}`}>
                                            {ticket.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold
                                            ${ticket.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                                                ticket.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                                                    'bg-blue-100 text-blue-800'}`}>
                                            {ticket.priority}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{ticket.createdBy?.name || 'Unknown'}</td>
                                    <td className="py-3 px-4">
                                        <Link to={`/ticket/${ticket._id}`} className="text-blue-600 hover:underline">View</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
