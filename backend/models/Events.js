const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    organizationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true },
    title: { type: String, required: true },
    description: String,
    date: Date,
    timeStart: String,
    timeEnd: String,
    sections: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Section' }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);
