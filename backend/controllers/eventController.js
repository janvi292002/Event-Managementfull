const Event = require('../models/Events');


exports.createEvent = async (req, res) => {
   try {
      const event = await Event.create(req.body);
      res.status(201).json(event);
   } catch (error) {
      res.status(400).json({ message: 'Error creating event', error: error.message });
   }
}

exports.getEvents = async (req, res) => {
   const events = await Event.find()
   res.json(events);
}

exports.getEvent = async (req, res) => {
   const event = await Event.findById(req.params.id);
   if (!event) return res.status(404).json({ message: 'Event not found' });
   res.json(event);
}

exports.updateEvent = async (req, res) => {
   const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
   res.json(event);
}

exports.deleteEvent = async (req, res) => {
   await Event.findByIdAndDelete(req.params.id);
   res.json({ message: 'Event deleted successfully' });
}