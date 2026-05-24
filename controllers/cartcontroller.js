const cartModel = require('../models/cartmodel');
const productModel = require('../models/productmodel');
const BookingModel = require('../models/bookingmodel');
const userModel = require('../models/usermodel');

// Add to Cart
exports.addToCart = async (req, res) => {
    try {
        const userId = req.payload;
        const { productId } = req.body;

        let cartData = await cartModel.findOne({ userId });

        if (!cartData) {
            cartData = new cartModel({ userId, items: [] });
        }

        const itemIndex = cartData.items.findIndex((item) => item.productId === productId);

        if (itemIndex > -1) {
            cartData.items[itemIndex].quantity += 1;
        } else {
            cartData.items.push({ productId, quantity: 1 });
        }

        await cartData.save();
        res.status(200).json({ success: true, message: "Added To Cart" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}


// Get Cart Data
exports.getCart = async (req, res) => {
    try {
        const userId = req.payload;
        const cartData = await cartModel.findOne({ userId });

        // Fetch product details for each item manually to keep it independent or use populate if ref is set (but ref needs schema adjustment)
        // Since I used String for productId to be safe with existing code style, I will fetch details manually or update schema to use ref.
        // Actually, let's fetch products and map.

        let cartItems = {};
        if (cartData) {
            cartItems = cartData.items.reduce((acc, item) => {
                acc[item.productId] = item.quantity;
                return acc;
            }, {});
        }

        res.status(200).json({ success: true, cartData: cartItems });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}


// Update Quantity
exports.updateQuantity = async (req, res) => {
    try {
        const userId = req.payload;
        const { productId, quantity } = req.body;

        const cartData = await cartModel.findOne({ userId });

        if (!cartData) {
            return res.status(404).json({ success: false, message: "Cart not found" });
        }

        const itemIndex = cartData.items.findIndex((item) => item.productId === productId);

        if (itemIndex > -1) {
            if (quantity > 0) {
                cartData.items[itemIndex].quantity = quantity;
            } else {
                // If quantity 0, remove it
                cartData.items.splice(itemIndex, 1);
            }
        }

        await cartData.save();
        res.status(200).json({ success: true, message: "Cart Updated" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}

// Remove Item specific (can be handled by updateQuantity with 0, but explicit route is good)
exports.removeFromCart = async (req, res) => {
    try {
        const userId = req.payload;
        const { productId } = req.body;

        const cartData = await cartModel.findOne({ userId });
        if (cartData) {
            cartData.items = cartData.items.filter(item => item.productId !== productId);
            await cartData.save();
        }

        res.status(200).json({ success: true, message: "Item Removed" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}

// Clear Cart (Checkout)
exports.clearCart = async (req, res) => {
    try {
        const userId = req.payload;

        const cartData = await cartModel.findOne({ userId });
        if (cartData && cartData.items.length > 0) {
            const userData = await userModel.findById(userId);

            for (const item of cartData.items) {
                const ProductData = await productModel.findById(item.productId);
                if (ProductData) {
                    let price = parseFloat(String(ProductData.price).replace(/[^0-9.-]+/g, "")) || 0;
                    let totalAmount = price * item.quantity;
                    
                    const newBooking = new BookingModel({
                        userId,
                        proctId: item.productId,
                        ProductData,
                        userData,
                        quantity: item.quantity,
                        amount: String(totalAmount)
                    });
                    await newBooking.save();
                }
            }
        }

        await cartModel.findOneAndDelete({ userId });
        res.status(200).json({ success: true, message: "Checkout Successful" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}
