// Simple Rule-Based AI Service for Demonstration
// In a real production system, this would call a Python Flask API or OpenAI API

const classifyTicket = (text) => {
    const lowerText = text.toLowerCase();

    if (lowerText.includes('wifi') || lowerText.includes('internet') || lowerText.includes('slow')) {
        return 'Network';
    }
    if (lowerText.includes('printer') || lowerText.includes('laptop') || lowerText.includes('screen') || lowerText.includes('monitor')) {
        return 'Hardware';
    }
    if (lowerText.includes('login') || lowerText.includes('password') || lowerText.includes('access') || lowerText.includes('account')) {
        return 'Access';
    }
    if (lowerText.includes('crash') || lowerText.includes('bug') || lowerText.includes('error') || lowerText.includes('fail')) {
        return 'Software';
    }

    return 'General'; // Default
};

const predictPriority = (text) => {
    const lowerText = text.toLowerCase();

    if (lowerText.includes('urgent') || lowerText.includes('immediately') || lowerText.includes('system down') || lowerText.includes('critical')) {
        return 'Critical';
    }
    if (lowerText.includes('important') || lowerText.includes('deadline')) {
        return 'High';
    }

    return 'Medium'; // Default
};

const routeTicket = async (category) => {
    // This function would ideally look up Agents with specific skills in the DB
    // For now, we return null so it stays unassigned, or a mock ID if we had a seeded database
    return null;
};

module.exports = {
    classifyTicket,
    predictPriority,
    routeTicket
};
