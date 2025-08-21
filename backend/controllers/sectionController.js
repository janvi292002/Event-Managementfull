const Section = require('../models/Section');  

 exports.createSection = async (req, res) => {
    try {
        const Section =await Section.create(req.body);
        res.status(201).json(Section);
    }catch (error) {
        res.status(500).json({ message: 'Error creating Section', error: error.message });
    }
 }

 exports.getSection = async (req, res) => {
    const Section = await Section.find()
    res.json(Section);
 }

 exports.getSection = async (req, res) => {
    const Section = await Section.findById(req.params.id);
    if (!Section) return res.status(404).json({ message: 'Section not found' });
    res.json(Section);
 } 

 exports.updateSection = async (req, res) => {
    const Section = await Section.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(Section);
 }

 exports.deleteSection = async (req, res) => {
    await Section.findByIdAndDelete(req.params.id);
    res.json({ message: 'Section deleted successfully' });
 }