module.exports = (err, req, res, next) => {
    res.status(500).render('error', {
        errors: [{ msg: err.message }]
    });
};