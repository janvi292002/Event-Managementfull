const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema({
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    name: { type: String, required: true }, // e.g., 'Registration', 'Lunch'
    description: String,
    volunteers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Section', sectionSchema);
