const express = require('express');
const router = express.Router();
const validateBook = require('../middleware/validateBook');

let books = [
    {
        id: 1,
        title: 'Laskar Pelangi',
        author: 'Andrea Hirata',
        year: 2005,
        isbn: '978-979-1227-93-2'
    },
    {
        id: 2,
        title: 'Bumi Manusia',
        author: 'Pramoedya Ananta Toer',
        year: 1980,
        isbn: '978-979-8083-44-0'
    },
    {
        id: 3,
        title: 'Perahu Kertas',
        author: 'Dee Lestari',
        year: 2009,
        isbn: '978-979-024-171-7'
    }
];

let nextId = 4;

router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Berhasil mendapatkan semua buku',
        count: books.length,
        data: books
    });
});

router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Buku dengan ID ${id} tidak ditemukan`
        });
    }

    res.status(200).json({
        success: true,
        message: 'Berhasil mendapatkan buku',
        data: book
    });
});

router.post('/', validateBook, (req, res) => {
    const { title, author, year, isbn } = req.body;

    const newBook = {
        id: nextId++,
        title,
        author,
        year: year || null,
        isbn: isbn || null
    };

    books.push(newBook);

    res.status(201).json({
        success: true,
        message: 'Buku berhasil ditambahkan',
        data: newBook
    });
});

router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Buku dengan ID ${id} tidak ditemukan`
        });
    }

    const { title, author, year, isbn } = req.body;

    if (title) books[bookIndex].title = title;
    if (author) books[bookIndex].author = author;
    if (year !== undefined) books[bookIndex].year = year;
    if (isbn !== undefined) books[bookIndex].isbn = isbn;

    res.status(200).json({
        success: true,
        message: 'Buku berhasil diupdate',
        data: books[bookIndex]
    });
});

router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Buku dengan ID ${id} tidak ditemukan`
        });
    }

    const deletedBook = books.splice(bookIndex, 1)[0];

    res.status(200).json({
        success: true,
        message: 'Buku berhasil dihapus',
        data: deletedBook
    });
});

module.exports = router;
