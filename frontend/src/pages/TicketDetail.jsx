import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const TicketDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState('');
    const [resolution, setResolution] = useState('');

    useEffect(() => {
        const fetchTicket = async () => {
            try {
                const { data } = await api.get(`/tickets/${id}`);
                setTicket(data);
                setStatus(data.status);
                setResolution(data.resolution || '');
            } catch (error) {
                console.error('Error fetching ticket', error);
                alert('Error loading ticket');
                navigate('/dashboard');
            } finally {
                setLoading(false);
            }
        };

        fetchTicket();
    }, [id, navigate]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/tickets/${id}`, { status, resolution });
            const { data } = await api.get(`/tickets/${id}`);
            setTicket(data);
            alert('Ticket Updated Successfully');
        } catch (error) {
            console.error('Error updating ticket', error);
            alert('Failed to update ticket');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!ticket) return <div>Ticket not found</div>;

    const canEdit = user.role === 'Agent' || user.role === 'Admin';

    return (
        <div className="max-w-4xl mx-auto glass-panel p-8 rounded shadow">
            <button onClick={() => navigate('/dashboard')} className="mb-4 text-blue-600 hover:underline">&larr; Back to Dashboard</button>

            <div className="flex justify-between items-start mb-6 border-b pb-4">
                <div>
                    <h1 className="text-3xl font-bold mb-2">{ticket.title}</h1>
                    <span className="text-sm text-gray-500">Created by {ticket.createdBy?.name} on {new Date(ticket.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex gap-2">
                    <span className={`px-3 py-1 rounded text-sm font-semibold
                        ${ticket.status === 'Open' ? 'bg-green-100 text-green-800' :
                            ticket.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'}`}>
                        {ticket.status}
                    </span>
                    <span className={`px-3 py-1 rounded text-sm font-semibold
                        ${ticket.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                            ticket.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                                'bg-blue-100 text-blue-800'}`}>
                        {ticket.priority}
                    </span>
                    <span className="px-3 py-1 rounded text-sm font-semibold bg-indigo-100 text-indigo-800">
                        {ticket.category}
                    </span>
                </div>
            </div>

            <div className="mb-8">
                <h3 className="text-xl font-semibold mb-2">Description</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded whitespace-pre-wrap">{ticket.description}</p>
            </div>

            {/* Agent Action Area */}
            {canEdit && (
                <div className="bg-blue-50 p-6 rounded border border-blue-100 mb-8">
                    <h3 className="text-lg font-bold mb-4 text-blue-800">Agent Actions</h3>
                    <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700 mb-2">Update Status</label>
                            <select
                                className="w-full p-2 border rounded"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                                <option value="Closed">Closed</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-gray-700 mb-2">Resolution Note (Internal/Public)</label>
                            <textarea
                                className="w-full p-2 border rounded h-24"
                                value={resolution}
                                onChange={(e) => setResolution(e.target.value)}
                                placeholder="Steps taken to resolve..."
                            ></textarea>
                        </div>
                        <div>
                            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                                Update Ticket
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {!canEdit && ticket.resolution && (
                <div className="bg-green-50 p-6 rounded border border-green-100 mb-8">
                    <h3 className="text-lg font-bold mb-2 text-green-800">Resolution</h3>
                    <p>{ticket.resolution}</p>
                </div>
            )}

            <div>
                <h3 className="text-xl font-semibold mb-4">Activity Log</h3>
                <ul className="space-y-3">
                    {ticket.logs?.map((log, index) => (
                        <li key={index} className="text-sm text-gray-600 border-l-2 border-gray-300 pl-3">
                            <span className="font-semibold">{new Date(log.timestamp).toLocaleString()}</span>: {log.action}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default TicketDetail;
