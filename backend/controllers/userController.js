const User = require('../models/User');

 exports.createUser = async (req, res) => {
    try {
        const User =await User.create(req.body);
        res.status(201).json(User);
    }catch (error) {
        res.status(500).json({ message: 'Error creating User', error: error.message });
    }
 }

 exports.getUser = async (req, res) => {
    const User = await User.find()
    res.json(User);
 }

 exports.getUser = async (req, res) => {
    const User = await User.findById(req.params.id);
    if (!User) return res.status(404).json({ message: 'User not found' });
    res.json(User);
 } 

 exports.updateUser = async (req, res) => {
    const User = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(User);
 }

 exports.deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
 }