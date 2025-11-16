const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(logger);

app.use('/images', express.static(path.join(__dirname, 'images')));

app.use('/books', bookRoutes);

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Selamat datang di REST API Toko Buku',
        endpoints: {
            'GET /books': 'Mendapatkan semua buku',
            'GET /books/:id': 'Mendapatkan buku berdasarkan ID',
            'POST /books': 'Menambahkan buku baru (memerlukan title dan author)',
            'PUT /books/:id': 'Mengupdate buku berdasarkan ID',
            'DELETE /books/:id': 'Menghapus buku berdasarkan ID',
            'GET /images/:filename': 'Mengakses file gambar statis'
        }
    });
});

app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} tidak ditemukan`
    });
});

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    console.log(`Endpoint API tersedia di http://localhost:${PORT}/books`);
    console.log(`Static files tersedia di http://localhost:${PORT}/images`);
});
