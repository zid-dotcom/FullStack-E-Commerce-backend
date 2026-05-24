require('dotenv').config();
const mongoose = require('mongoose');
const productModel = require('./models/productmodel');

const generateProducts = () => {
    const products = [];
    
    // 10 Beauty Products
    const beautyImages = [
        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1571781926291-c477eb30a210?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop', // repeating a few for safety
        'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop',
    ];
    for (let i = 0; i < 10; i++) {
        products.push({
            brand: 'GlowBeauty',
            category: 'beauty',
            price: (20 + i * 5).toString(),
            description: `High quality beauty product ${i + 1} for your daily routine.`,
            image: beautyImages[i]
        });
    }

    // 10 Fragrances Products
    const fragranceImages = [
        'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1583445013765-46c20c4a6772?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1615634260167-c8cd6f522be0?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop',
    ];
    for (let i = 0; i < 10; i++) {
        products.push({
            brand: 'ScentMagic',
            category: 'fragrances',
            price: (50 + i * 10).toString(),
            description: `Premium fragrance ${i + 1} with long-lasting scent.`,
            image: fragranceImages[i]
        });
    }

    // 10 Furniture Products
    const furnitureImages = [
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1540574163026-643ea20d25b5?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=800&auto=format&fit=crop',
    ];
    for (let i = 0; i < 10; i++) {
        products.push({
            brand: 'HomeComforts',
            category: 'furniture',
            price: (150 + i * 20).toString(),
            description: `Elegant and modern furniture piece ${i + 1} for your living space.`,
            image: furnitureImages[i]
        });
    }

    // 10 Groceries Products
    const groceriesImages = [
        'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1506617420156-8e4536971650?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1596199050105-6d5d32222916?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1506617420156-8e4536971650?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?q=80&w=800&auto=format&fit=crop',
    ];
    for (let i = 0; i < 10; i++) {
        products.push({
            brand: 'FreshFarm',
            category: 'groceries',
            price: (5 + i).toString(),
            description: `Fresh grocery item ${i + 1}, sourced organically.`,
            image: groceriesImages[i]
        });
    }

    return products;
};

mongoose.connect(process.env.DATABASE)
    .then(async () => {
        console.log('Connected to DB');
        
        // Clear all previous products first
        await productModel.deleteMany({});
        console.log('Cleared previous products');

        const productsToInsert = generateProducts();
        await productModel.insertMany(productsToInsert);
        
        console.log(`Successfully inserted ${productsToInsert.length} products (10 for each category)`);
        mongoose.disconnect();
    })
    .catch((err) => {
        console.error('Failed to connect to DB', err);
        process.exit(1);
    });
