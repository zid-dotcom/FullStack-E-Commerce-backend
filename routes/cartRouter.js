const express = require('express');
const router = express.Router();
const { addToCart, getCart, updateQuantity, removeFromCart, clearCart } = require('../controllers/cartcontroller');
const authMiddleware = require('../middlewares/AuthUserMiddlewares');

router.post('/add', authMiddleware, addToCart);
router.post('/get', authMiddleware, getCart);
router.post('/update', authMiddleware, updateQuantity);
router.post('/remove', authMiddleware, removeFromCart);
router.post('/checkout', authMiddleware, clearCart);

module.exports = router;
