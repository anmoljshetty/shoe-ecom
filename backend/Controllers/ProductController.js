// Controllers/ProductController.js
const ProductModel = require('../Models/Product');

// 1. Fetch all products (Existing - used by ProductList.jsx)
const getAllProducts = async (req, res) => {
    try {
        const products = await ProductModel.find({}); 
        console.log("Products found in DB:", products.length);
        
        res.status(200).json({
            success: true,
            products: products 
        });
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({
            message: 'Internal Server Error while fetching products',
            success: false
        });
    }
};

// 2. Add a new product (New - used by Admin.jsx)
const addProduct = async (req, res) => {
    try {
        const { name, price, stock, category, image } = req.body;

        // Basic validation to ensure no empty data reaches DB
        if (!name || !price || !stock || !category || !image) {
            return res.status(400).json({
                message: 'All fields are required to add a product',
                success: false
            });
        }

        const newProduct = new ProductModel({
            name,
            price,
            stock,
            category,
            image
        });

        await newProduct.save();

        res.status(201).json({
            success: true,
            message: "Product added to inventory successfully!",
            product: newProduct
        });
    } catch (error) {
        console.error("Error adding product:", error);
        res.status(500).json({
            message: 'Internal Server Error while adding product',
            success: false
        });
    }
};

module.exports = {
    getAllProducts,
    addProduct // ⭐ Export the new function
};