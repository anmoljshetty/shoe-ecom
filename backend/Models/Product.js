const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    stock: {
        type: Number,
        required: true,
        min: 0,
    },
    category: {
        type: String,
        required: true,
        // Removed enum to allow any category you type in the Admin panel
    },
    image: {
        type: String, 
        required: true,
    },
}, { 
    timestamps: true,
    collection: 'products' // Explicitly setting collection name
});

const ProductModel = mongoose.model('Product', ProductSchema); 
module.exports = ProductModel;