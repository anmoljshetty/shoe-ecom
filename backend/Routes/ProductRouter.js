const ensureAuthenticated = require('../Middlewares/Auth');

const router = require('express').Router();
const { getAllProducts, addProduct } = require('../Controllers/ProductController');

router.get('/', ensureAuthenticated, getAllProducts);
router.post('/add', addProduct);

module.exports = router;