const { body, validationResult } = require('express-validator');

module.exports = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('course').notEmpty().withMessage('Course is required'),
    body('age').isInt({ min: 16 }).withMessage('Age must be 16+'),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('error', { errors: errors.array() });
        }
        next();
    }
];