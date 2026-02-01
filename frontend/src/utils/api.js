// Mock API for Demo Mode
// This allows the website to run entirely in the browser without a backend server.
// Data is saved in the browser's Local Storage.

const mockAi = {
    classify: (text) => {
        const lowerText = text.toLowerCase();
        if (lowerText.includes('wifi') || lowerText.includes('internet') || lowerText.includes('slow')) return 'Network';
        if (lowerText.includes('printer') || lowerText.includes('laptop') || lowerText.includes('screen')) return 'Hardware';
        if (lowerText.includes('login') || lowerText.includes('password') || lowerText.includes('access')) return 'Access';
        if (lowerText.includes('crash') || lowerText.includes('bug') || lowerText.includes('error')) return 'Software';
        return 'General';
    },
    predict: (text) => {
        const lowerText = text.toLowerCase();
        if (lowerText.includes('urgent') || lowerText.includes('immediately') || lowerText.includes('system down')) return 'Critical';
        if (lowerText.includes('important') || lowerText.includes('deadline') || lowerText.includes('help')) return 'High';
        return 'Medium';
    }
};

const getStorage = (key) => JSON.parse(localStorage.getItem(key) || '[]');
const setStorage = (key, data) => localStorage.setItem(key, JSON.stringify(data));

const api = {
    post: async (url, body) => {
        if (url === '/users/register' || url === '/users/login') {
            const users = getStorage('sims_users');
            if (url === '/users/register') {
                const newUser = { ...body, _id: Date.now().toString() };
                users.push(newUser);
                setStorage('sims_users', users);
                return { data: { ...newUser, token: 'mock-jwt-token' } };
            }
            const user = users.find(u => u.email === body.email);
            if (user) return { data: { ...user, token: 'mock-jwt-token' } };
            throw { response: { data: { message: 'Invalid credentials (Mock Mode)' } } };
        }

        if (url === '/tickets') {
            const tickets = getStorage('sims_tickets');
            const category = body.category === 'General' ? mockAi.classify(body.description) : body.category;
            const priority = mockAi.predict(body.description);
            const user = JSON.parse(localStorage.getItem('userInfo'));
            const newTicket = {
                ...body,
                _id: Date.now().toString(),
                category,
                priority,
                status: 'Open',
                createdAt: new Date().toISOString(),
                createdBy: { name: user.name, _id: user._id },
                logs: [{ action: `AI Automated: Assigned ${category} / ${priority}`, timestamp: new Date() }]
            };
            tickets.push(newTicket);
            setStorage('sims_tickets', tickets);
            return { data: newTicket };
        }
    },
    get: async (url) => {
        if (url === '/tickets') {
            const tickets = getStorage('sims_tickets');
            const user = JSON.parse(localStorage.getItem('userInfo'));
            if (user.role === 'User') return { data: tickets.filter(t => t.createdBy._id === user._id) };
            return { data: tickets };
        }
        if (url.startsWith('/tickets/')) {
            const id = url.split('/').pop();
            if (id === 'stats') {
                const tickets = getStorage('sims_tickets');
                return {
                    data: {
                        total: tickets.length,
                        byStatus: {
                            Open: tickets.filter(t => t.status === 'Open').length,
                            'In Progress': tickets.filter(t => t.status === 'In Progress').length,
                            Resolved: tickets.filter(t => t.status === 'Resolved').length
                        }
                    }
                };
            }
            const ticket = getStorage('sims_tickets').find(t => t._id === id);
            return { data: ticket };
        }
    },
    put: async (url, body) => {
        const id = url.split('/').pop();
        const tickets = getStorage('sims_tickets');
        const index = tickets.findIndex(t => t._id === id);
        if (index !== -1) {
            tickets[index] = { ...tickets[index], ...body };
            tickets[index].logs.push({ action: `Status updated to ${body.status}`, timestamp: new Date() });
            setStorage('sims_tickets', tickets);
            return { data: tickets[index] };
        }
    },
    interceptors: { request: { use: () => { } } } // No-op for mock
};

export default api;
