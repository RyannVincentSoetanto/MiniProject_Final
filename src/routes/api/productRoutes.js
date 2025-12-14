const express = require('express');
const router = express.Router();
const controller = require('../../controllers/api/productController');
const auth = require('../../middlewares/auth');
const upload = require('../../middlewares/upload');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', auth, upload.single('image'), controller.create);
router.put('/:id', auth, upload.single('image'), controller.update);
router.delete('/:id', auth, controller.delete);

module.exports = router;