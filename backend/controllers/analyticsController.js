const Ticket = require('../models/Ticket');

// @desc    Get ticket statistics
// @route   GET /api/tickets/stats
// @access  Private (Admin only)
const getTicketStats = async (req, res) => {
    try {
        const totalTickets = await Ticket.countDocuments();

        const statusStats = await Ticket.aggregate([
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);

        const categoryStats = await Ticket.aggregate([
            { $group: { _id: "$category", count: { $sum: 1 } } }
        ]);

        const priorityStats = await Ticket.aggregate([
            { $group: { _id: "$priority", count: { $sum: 1 } } }
        ]);

        res.json({
            totalTickets,
            statusStats,
            categoryStats,
            priorityStats
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stats' });
    }
};

module.exports = { getTicketStats };
