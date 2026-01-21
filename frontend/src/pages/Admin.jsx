import React, { useState } from 'react';
import { handleSuccess, handleError } from '../utils';
import './Admin.css';

function Admin() {
    // 1. Toggle State (Fun Feature)
    const [isSubmitted, setIsSubmitted] = useState(false);
    
    // 2. Product Form State
    const [productInfo, setProductInfo] = useState({
        name: '',
        price: '',
        stock: '',
        category: '',
        image: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProductInfo({ ...productInfo, [name]: value });
    };

    // Toggle logic to switch views and clear form
    const toggleView = () => {
        if (!isSubmitted) {
            setProductInfo({ name: '', price: '', stock: '', category: '', image: '' });
        }
        setIsSubmitted(!isSubmitted);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, price, stock, category, image } = productInfo;

        if (!name || !price || !stock || !category || !image) {
            return handleError('All fields are required to update the database.');
        }

        setIsSubmitting(true);

        try {
            const url = "http://localhost:8080/api/products/add";
            const response = await fetch(url, {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productInfo)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                handleSuccess(result.message);
                // Switch to Thank You view automatically on success
                setIsSubmitted(true); 
            } else {
                handleError(result.message || "Failed to add product.");
            }
        } catch (err) {
            handleError("Server connection failed. Is the backend running?");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="admin-container">
            {/* --- MAGIC TOGGLE BUTTON --- */}
            <button className="magic-toggle-btn" onClick={toggleView}>
                {isSubmitted ? "⬅ BACK TO FORM" : "✨ SIMULATE SUCCESS"}
            </button>

            {isSubmitted ? (
                /* --- VIEW A: THANK YOU HEADER --- */
                <div className="thank-you-view">
                    <h1 className="admin-title">THANK YOU, ADMIN!</h1>
                    <p className="admin-subtitle">Your product has been successfully pushed to the inventory.</p>
                    <div className="success-checkmark">✔</div>
                    <button className="reset-view-btn" onClick={toggleView}>
                        ADD ANOTHER PRODUCT
                    </button>
                </div>
            ) : (
                /* --- VIEW B: THE INVENTORY FORM --- */
                <>
                    <div className="admin-header">
                        <h1 className="admin-title">INVENTORY MANAGEMENT</h1>
                        <p className="admin-subtitle">Populate the Invictus database with new arrivals</p>
                    </div>

                    <form className="admin-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Product Name</label>
                            <input 
                                name="name" 
                                type="text" 
                                value={productInfo.name} 
                                onChange={handleChange} 
                                placeholder="e.g. Nike Dunk Low" 
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Price (₹)</label>
                                <input 
                                    name="price" 
                                    type="number" 
                                    value={productInfo.price} 
                                    onChange={handleChange} 
                                    placeholder="Price" 
                                />
                            </div>
                            <div className="form-group">
                                <label>Stock</label>
                                <input 
                                    name="stock" 
                                    type="number" 
                                    value={productInfo.stock} 
                                    onChange={handleChange} 
                                    placeholder="Qty" 
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Category</label>
                            <input 
                                name="category" 
                                type="text" 
                                value={productInfo.category} 
                                onChange={handleChange} 
                                placeholder="Sneaker / Formal / Boot" 
                            />
                        </div>

                        <div className="form-group">
                            <label>Image URL</label>
                            <input 
                                name="image" 
                                type="text" 
                                value={productInfo.image} 
                                onChange={handleChange} 
                                placeholder="https://image-link.com/shoe.jpg" 
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="admin-submit-btn" 
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "PROCESSING..." : "PUSH TO DATABASE"}
                        </button>
                    </form>
                </>
            )}
        </div>
    );
}

export default Admin;