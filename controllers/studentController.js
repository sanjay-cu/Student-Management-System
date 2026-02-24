const Student = require('../models/Student');

exports.getStudents = async (req, res, next) => {
    try {
        const students = await Student.find();
        res.render('index', { students });
    } catch (err) {
        next(err);
    }
};

exports.showAddForm = (req, res) => {
    res.render('add');
};

exports.addStudent = async (req, res, next) => {
    try {
        await Student.create(req.body);
        res.redirect('/');
    } catch (err) {
        next(err);
    }
};

exports.showEditForm = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id);
        res.render('edit', { student });
    } catch (err) {
        next(err);
    }
};

exports.updateStudent = async (req, res, next) => {
    try {
        await Student.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/');
    } catch (err) {
        next(err);
    }
};

exports.deleteStudent = async (req, res, next) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        next(err);
    }
};