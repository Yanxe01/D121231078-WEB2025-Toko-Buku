const logger = (req, res, next) => {
    const timestamp = Date.now();
    const method = req.method;
    const url = req.originalUrl || req.url;

    console.log(`[${timestamp}] ${method} ${url}`);

    next();
};

module.exports = logger;
