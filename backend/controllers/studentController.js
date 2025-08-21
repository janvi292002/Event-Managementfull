const Student = require('../models/Student');

exports.createStudent = async (req, res) => {
    try {
        const student =await Student.create(req.body);
        res.status(201).json(student);
    }catch (error) {
        res.status(500).json({ message: 'Error creating Student', error: error.message });
    }
 }

 exports.getStudent = async (req, res) => {
    const Student = await Student.find()
    res.json(Student);
 }

 exports.getStudent = async (req, res) => {
    const Student = await Student.findById(req.params.id);
    if (!Student) return res.status(404).json({ message: 'Event not found' });
    res.json(Student);
 } 

 exports.updateStudent = async (req, res) => {
    const Student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(Student);
 }

 exports.deleteStudent = async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: 'Student deleted successfully' });
 }