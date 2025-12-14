const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth/authRoutes'));
router.use('/products', require('./api/productRoutes'));

module.exports = router;