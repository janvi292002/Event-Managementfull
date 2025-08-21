const express = require('express');
const router = express.Router();
const volunteerController = require('../controllers/volunteerController');  

router.post('/', volunteerController.createVolunteerScan);
router.get('/', volunteerController.getVolunteerScan);   
router.get('/:id', volunteerController.getVolunteerScan);
router.put('/:id', volunteerController.updateVolunteerScan);    
router.delete('/:id', volunteerController.deleteVolunteerScan);

module.exports = router;