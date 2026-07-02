const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ===== TEMPLATE ENGINE =====
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ===== MIDDLEWARE =====
app.use(express.urlencoded({ extended: true })); // form biasa
app.use(express.json()); // form json

// ===== STATIC FILES =====
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // akses file upload lewat browser

// ===== ROUTES =====
const indexRouter = require('./routes/index');
app.use('/', indexRouter);

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});