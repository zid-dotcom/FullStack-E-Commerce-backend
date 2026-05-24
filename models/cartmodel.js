const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    items: [
        {
            productId: { type: String, required: true },
            quantity: { type: Number, default: 1 }
        }
    ]
}, { minimize: false })

const cartModel = mongoose.model('cart', cartSchema);
module.exports = cartModel;




