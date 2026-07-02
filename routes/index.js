const express = require('express');
const router = express.Router();

// Page
router.use(require('./view_router'))

// API
router.use(require('./upload_router'))

// Error handler multer
router.use((err, req, res, next) => {
    res.render('index', {
        title: 'Home',
        message: null,
        error: err.message
    });
});

module.exports = router;