const express = require('express');
const router = express.Router();

// GET - Halaman utama
router.get('/',(req,res)=>{
    res.render('index')
})
router.get('/about',(req,res)=>{
    res.render('about')
})
router.get('/service',(req,res)=>{
    res.render('service')
})
router.get('/portfolio',(req,res)=>{
    res.render('portfolio')
})
router.get('/contact',(req,res)=>{
    res.render('contact')
})

//halaman admin

router.get('/admin',(req,res)=>{
    res.render('admin/login')
})
router.get('/admin/dashboard',(req,res)=>{
    res.render('admin/dashboard')
})
router.get('/admin/article',(req,res)=>{
    res.render('admin/article')
})
router.get('/admin/create_article',(req,res)=>{
    res.render('admin/create_article')
})
router.get('/admin/update_article',(req,res)=>{
    res.render('admin/update_article')
})
router.get('/admin/create_article',(req,res)=>{
    res.render('admin/create_article')
})

module.exports = router