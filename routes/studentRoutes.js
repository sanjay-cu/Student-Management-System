const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const validateStudent = require('../middleware/validateStudent');

router.get('/', studentController.getStudents);
router.get('/add', studentController.showAddForm);
router.post('/add', validateStudent, studentController.addStudent);
router.get('/edit/:id', studentController.showEditForm);
router.put('/edit/:id', validateStudent, studentController.updateStudent);
router.delete('/delete/:id', studentController.deleteStudent);

module.exports = router;