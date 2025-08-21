const VolunteerScan = require('../models/VolunteerScan');

exports.createVolunteerScan = async (req, res) => {
    try {
        const VolunteerScan =await VolunteerScan.create(req.body);
        res.status(201).json(event);
    }catch (error) {
        res.status(500).json({ message: 'Error creating VolunteerScan', error: error.message });
    }
 } 

 exports.getVolunteerScan = async (req, res) => {
    const VolunteerScan = await Event.find()
    res.json(VolunteerScan);
 }

 exports.getVolunteerScan = async (req, res) => {
    const VolunteerScan = await Event.findById(req.params.id);
    if (!VolunteerScan) return res.status(404).json({ message: 'VolunteerScan not found' });
    res.json(VolunteerScan);
 } 

 exports.updateVolunteerScan = async (req, res) => {
    const VolunteerScan = await VolunteerScan.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(VolunteerScan);
 }

 exports.deleteVolunteerScan = async (req, res) => {
    await VolunteerScan.findByIdAndDelete(req.params.id);
    res.json({ message: 'VolunteerScan deleted successfully' });
 }