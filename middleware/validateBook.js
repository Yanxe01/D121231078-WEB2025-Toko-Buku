const validateBook = (req, res, next) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            success: false,
            message: 'Validasi gagal: title dan author harus diisi',
            required: ['title', 'author']
        });
    }

    next();
};

module.exports = validateBook;
