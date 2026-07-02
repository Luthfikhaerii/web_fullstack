const express = require('express');
const router = express.Router();

// GET - Halaman utama
router.get('/', (req, res) => {
    res.render('index', {
        title: 'Home',
        message: null,
        error: null
    });
});

router.get('/about',(req,res)=>{
    res.render('about')
})
router.get('/contact',(req,res)=>{
    res.render('contact')
})

router.get('/article', (req, res) => {
    const data = [
        {
            title: 'Gunung Padang',
            description: 'Daerah ini merupakan daerah mistis',
        },
        {
            title: 'Gunung Padang',
            description: 'Daerah ini merupakan daerah mistis',
        },
        {
            title: 'Gunung Padang',
            description: 'Daerah ini merupakan daerah mistis',
        },
    ]

    res.render('article', { data: data })
})

module.exports = router