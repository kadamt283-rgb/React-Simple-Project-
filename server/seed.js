const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
    {
        name: "Apple iPad Mini G2356",
        price: 1050,
        oldPrice: 1250,
        description: "Apple iPad Mini with retina display. High performance and portable.",
        category: "SmartPhone",
        brand: "Apple",
        image: "img/product-3.png",
        rating: 4,
        numReviews: 12,
        countInStock: 10,
        isNewProduct: true,
        isSale: false,
        isBestseller: true
    },
    {
        name: "Sony Smart Camera",
        price: 600,
        oldPrice: 1000,
        description: "Professional grade smart camera with 4k recording.",
        category: "Smart Camera",
        brand: "Sony",
        image: "img/product-1.png",
        rating: 5,
        numReviews: 8,
        countInStock: 5,
        isNewProduct: false,
        isSale: true,
        isBestseller: false
    },
    {
        name: "Samsung Smart Watch",
        price: 320,
        oldPrice: 400,
        description: "Latest smart watch with health tracking features.",
        category: "Smart Watch",
        brand: "Samsung",
        image: "img/product-2.png",
        rating: 4.5,
        numReviews: 20,
        countInStock: 15,
        isNewProduct: false,
        isSale: true,
        isBestseller: false
    },
    {
        name: "Apple iPad Mini G2356 Gold",
        price: 1050,
        oldPrice: 1250,
        description: "Apple iPad Mini with retina display. Gold Edition.",
        category: "SmartPhone",
        brand: "Apple",
        image: "img/product-4.png",
        rating: 4,
        numReviews: 12,
        countInStock: 10,
        isNewProduct: false,
        isSale: true,
        isBestseller: true
    },
    {
        name: "Apple iPad Mini G2356 Silver",
        price: 1050,
        oldPrice: 1250,
        description: "Apple iPad Mini with retina display. Silver Edition.",
        category: "SmartPhone",
        brand: "Apple",
        image: "img/product-5.png",
        rating: 4,
        numReviews: 12,
        countInStock: 10,
        isNewProduct: false,
        isSale: false,
        isBestseller: false
    },
    {
        name: "Apple iPad Mini G2356 Black",
        price: 1050,
        oldPrice: 1250,
        description: "Apple iPad Mini with retina display. Black Edition.",
        category: "SmartPhone",
        brand: "Apple",
        image: "img/product-6.png",
        rating: 4,
        numReviews: 12,
        countInStock: 10,
        isNewProduct: true,
        isSale: false,
        isBestseller: false
    },
    {
        name: "Apple iPad Mini G2356 Space Gray",
        price: 1050,
        oldPrice: 1250,
        description: "Apple iPad Mini with retina display. Space Gray Edition.",
        category: "SmartPhone",
        brand: "Apple",
        image: "img/product-7.png",
        rating: 4,
        numReviews: 12,
        countInStock: 10,
        isNewProduct: false,
        isSale: true,
        isBestseller: true
    },
    {
        name: "Apple iPad Mini G2356 Rose Gold",
        price: 1050,
        oldPrice: 1250,
        description: "Apple iPad Mini with retina display. Rose Gold Edition.",
        category: "SmartPhone",
        brand: "Apple",
        image: "img/product-8.png",
        rating: 4,
        numReviews: 12,
        countInStock: 10,
        isNewProduct: true,
        isSale: false,
        isBestseller: false
    },
    {
        name: "Premium Gaming Laptop",
        price: 1200,
        oldPrice: 1500,
        description: "High-performance laptop for gaming and professional work.",
        category: "Laptop",
        brand: "Omkar",
        image: "img/product-13.png",
        rating: 4.8,
        numReviews: 35,
        countInStock: 5,
        isNewProduct: true,
        isSale: false,
        isBestseller: true
    },
    {
        name: "Desktop Computer System",
        price: 800,
        oldPrice: 1000,
        description: "Complete desktop system with monitor and keyboard.",
        category: "Computer",
        brand: "Omkar",
        image: "img/product-14.png",
        rating: 4.5,
        numReviews: 20,
        countInStock: 8,
        isNewProduct: false,
        isSale: true,
        isBestseller: false
    },
    {
        name: "Portable Power Bank",
        price: 50,
        oldPrice: 80,
        description: "High-capacity power bank for mobile charging.",
        category: "Powerbank",
        brand: "Omkar",
        image: "img/product-15.png",
        rating: 4.2,
        numReviews: 50,
        countInStock: 25,
        isNewProduct: true,
        isSale: false,
        isBestseller: false
    },
    {
        name: "Water Tank Storage",
        price: 150,
        oldPrice: 200,
        description: "Durable and large capacity water storage tank.",
        category: "Watertank",
        brand: "Omkar",
        image: "img/product-16.png",
        rating: 4.0,
        numReviews: 15,
        countInStock: 10,
        isNewProduct: false,
        isSale: true,
        isBestseller: false
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/omkar_electro');
        console.log('Connected to MongoDB for seeding...');

        await Product.deleteMany();
        console.log('Products cleared.');

        await Product.insertMany(products);
        console.log('Products seeded successfully.');

        process.exit();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
