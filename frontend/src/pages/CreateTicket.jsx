import { useState } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';

const CreateTicket = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('General');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/tickets', { title, description, category });
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create ticket');
        }
    };

    return (
        <div className="max-w-2xl mx-auto glass-panel p-8 rounded shadow">
            <h2 className="text-2xl font-bold mb-6">Create New Incident Ticket</h2>
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Subject</label>
                    <input
                        type="text"
                        className="w-full p-2 border rounded"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        placeholder="Brief summary of the issue"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Category</label>
                    <select
                        className="w-full p-2 border rounded"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="General">General</option>
                        <option value="Hardware">Hardware</option>
                        <option value="Software">Software</option>
                        <option value="Network">Network</option>
                        <option value="Access">Access/Auth</option>
                    </select>
                </div>
                <div className="mb-4">
                    <p className="text-sm text-blue-600 bg-blue-50 p-2 rounded">
                        Note: <strong>Priority</strong> will be automatically assigned by our AI based on your description.
                    </p>
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2">Description</label>
                    <textarea
                        className="w-full p-2 border rounded h-32"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        placeholder="Detailed explanation..."
                    ></textarea>
                </div>
                <div className="flex justify-end gap-4">
                    <button type="button" onClick={() => navigate('/dashboard')} className="px-4 py-2 text-gray-600 hover:text-gray-900">Cancel</button>
                    <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                        Submit Ticket
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateTicket;
