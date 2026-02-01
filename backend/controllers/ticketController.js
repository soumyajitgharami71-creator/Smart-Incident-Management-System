const Ticket = require('../models/Ticket');

// @desc    Get all tickets
// @route   GET /api/tickets
// @access  Private (User sees own, Admin/Agent sees all)
const getTickets = async (req, res) => {
    let tickets;
    if (req.user.role === 'Admin' || req.user.role === 'Agent') {
        tickets = await Ticket.find({}).populate('createdBy', 'name email').populate('assignedTo', 'name email');
    } else {
        tickets = await Ticket.find({ createdBy: req.user._id }).populate('createdBy', 'name email');
    }
    res.json(tickets);
};

// @desc    Get single ticket
// @route   GET /api/tickets/:id
// @access  Private
const getTicketById = async (req, res) => {
    const ticket = await Ticket.findById(req.params.id).populate('createdBy', 'name email').populate('assignedTo', 'name email');

    if (ticket) {
        if (req.user.role !== 'Admin' && req.user.role !== 'Agent' && ticket.createdBy._id.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to view this ticket' });
        }
        res.json(ticket);
    } else {
        res.status(404).json({ message: 'Ticket not found' });
    }
};

const { classifyTicket, predictPriority } = require('../services/aiService');

// @desc    Create a ticket
// @route   POST /api/tickets
// @access  Private
const createTicket = async (req, res) => {
    let { title, description, category, priority } = req.body;

    if (!title || !description) {
        return res.status(400).json({ message: 'Please add title and description' });
    }

    // AI Automation: Auto-fill category and priority if not provided or if set to defaults
    if (!category || category === 'General') {
        const aiCategory = classifyTicket(description + ' ' + title);
        if (aiCategory) category = aiCategory;
    }

    if (!priority || priority === 'Medium') {
        const aiPriority = predictPriority(description + ' ' + title);
        if (aiPriority) priority = aiPriority;
    }

    const ticket = await Ticket.create({
        title,
        description,
        category: category || 'General',
        priority: priority || 'Medium',
        createdBy: req.user._id,
        logs: [{ action: `Ticket Created. AI Classified as ${category} / ${priority}`, user: req.user._id }]
    });

    res.status(201).json(ticket);
};

// @desc    Update ticket
// @route   PUT /api/tickets/:id
// @access  Private (Agent/Admin)
const updateTicket = async (req, res) => {
    const ticket = await Ticket.findById(req.params.id);

    if (ticket) {
        // Simple permission check
        if (req.user.role === 'User' && ticket.createdBy.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const { status, assignedTo, resolution } = req.body;

        ticket.status = status || ticket.status;
        ticket.assignedTo = assignedTo || ticket.assignedTo;
        if (resolution) ticket.resolution = resolution;

        ticket.logs.push({
            action: `Ticket updated. Status: ${ticket.status}`,
            user: req.user._id
        });

        const updatedTicket = await ticket.save();
        res.json(updatedTicket);
    } else {
        res.status(404).json({ message: 'Ticket not found' });
    }
};

module.exports = { getTickets, getTicketById, createTicket, updateTicket };
