const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const products = [];
const categories = ['Wellness', 'Home Decor', 'Fashion', 'Travel', 'Accessories', 'Art', 'Tech'];

const generateProducts = () => {
    for (let i = 1; i <= 100; i++) {
        const category = categories[Math.floor(Math.random() * categories.length)];
        products.push({
            name: `Product ${i}`,
            description: `This is a description for Product ${i}. It is a high-quality item in the ${category} category.`,
            price: Math.floor(Math.random() * 500) + 10,
            category: category,
            imageUrl: `https://picsum.photos/seed/${i}/300/300`,
            rating: (Math.random() * 5).toFixed(1),
        });
    }
};

const importData = async () => {
    try {
        await Product.deleteMany();
        generateProducts();
        await Product.insertMany(products);
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
