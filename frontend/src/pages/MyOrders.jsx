// pages/MyOrders.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { handleError } from '../utils'; 
import Feedback from './Feedback'; // Import the Feedback component
import './MyOrders.css';

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null); // Track order for feedback
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    
    // BACKEND ENDPOINT
    const url = 'http://localhost:8080/api/orders/my-orders'; 

    useEffect(() => {
        if (!token) {
            handleError("Session expired. Please log in.");
            navigate('/login'); 
            return;
        }

        const fetchOrders = async () => {
            try {
                const response = await fetch(url, {
                    headers: {
                        'Authorization': `${token}` 
                    }
                });
                const result = await response.json();

                if (response.ok) {
                    setOrders(result.orders);
                } else if (response.status === 401 || response.status === 403) {
                    handleError(result.message || 'Access denied. Please log in again.');
                    localStorage.removeItem('token');
                    navigate('/login');
                } else {
                    handleError(result.message || 'Failed to fetch orders.');
                }
            } catch (error) {
                handleError('Network error: Could not connect to the server.');
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [token, navigate]);

    if (loading) {
        return <div className="orders-message">Loading your order history...</div>;
    }

    const formatPrice = (amountInCents) => {
        // Use this if your DB stores in cents, otherwise just return amount
        return (amountInCents / 100).toFixed(2);
    }
    
    return (
        <div className="orders-container">
            <h1 className="orders-title">MY ORDER HISTORY</h1>
            
            {orders.length === 0 ? (
                <div className="orders-message">You haven't placed any orders yet.</div>
            ) : (
                <div className="orders-list">
                    {orders.map((order) => (
                        <div key={order._id} className="order-card">
                            <div className="order-header">
                                <span className="order-id">Order ID: {order._id.slice(-8)}</span>
                                <span className={`order-status status-${order.status || 'paid'}`}>
                                    {order.status || 'paid'}
                                </span>
                            </div>
                            <div className="order-body">
                                <p className="order-name">{order.productName}</p>
                                <p className="order-price">
                                    Total Paid: ₹{formatPrice(order.amountPaid || order.amount)}
                                </p>
                                <p className="order-date">
                                    Date: {new Date(order.createdAt).toLocaleDateString()}
                                </p>
                                
                                {/* FEEDBACK BUTTON */}
                                <button 
                                    className="feedback-btn"
                                    onClick={() => setSelectedOrder(order)}
                                >
                                    Give Feedback
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* FEEDBACK MODAL OVERLAY */}
            {selectedOrder && (
                <Feedback 
                    order={selectedOrder} 
                    onClose={() => setSelectedOrder(null)} 
                />
            )}
        </div>
    );
}

export default MyOrders;