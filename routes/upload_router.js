const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ===== KONFIGURASI MULTER =====
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = 'uploads/';
        // Auto buat folder uploads kalau belum ada
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = path.extname(file.originalname);
        cb(null, uniqueName + ext);
    }
});

// Filter hanya gambar
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const isValid = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    if (isValid) {
        cb(null, true);
    } else {
        cb(new Error('Hanya file gambar yang diperbolehkan!'), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // Maks 5MB
});


// POST - Upload file   
router.post('/upload', upload.single('foto'), (req, res) => {
    if (!req.file) {
        return res.render('index', {
            title: 'Home',
            message: null,
            error: 'Gagal upload, file tidak ditemukan!'
        });
    }

    res.render('index', {
        title: 'Home',
        message: 'Upload berhasil: ' + req.file.filename,
        error: null,
        file: req.file
    });
});

module.exports = router