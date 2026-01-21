// src/components/PaymentForm.jsx
import React, { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { useNavigate } from 'react-router-dom';
import { handleError, handleSuccess } from '../utils';

const PaymentForm = ({ clientSecret, orderDetails, token }) => {
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate();
    
    const [isProcessing, setIsProcessing] = useState(false);

    // ⭐ DISCOUNT LOGIC
    const originalAmount = orderDetails.amount;
    const hasDiscount = originalAmount > 1000;
    const finalAmount = hasDiscount ? originalAmount * 0.9 : originalAmount;
    const discountValue = originalAmount - finalAmount;

    const handleSubmit = async (e) => {
        e.preventDefault(); 

        if (!stripe || !elements) {
            handleError("Payment interface is still loading. Please wait a moment.");
            return;
        }

        setIsProcessing(true);

        try {
            const { error: submitError } = await elements.submit();

            if (submitError) {
                handleError(submitError.message);
                setIsProcessing(false);
                return;
            }

            const { error, paymentIntent } = await stripe.confirmPayment({
                elements,
                clientSecret, 
                redirect: 'if_required', 
            });

            if (error) {
                handleError(error.message);
                setIsProcessing(false);
                return;
            }

            if (paymentIntent && paymentIntent.status === "succeeded") {
                // ⭐ Pass the final discounted amount to the database
                await finalizeOrder(paymentIntent.id, finalAmount);
            } else {
                handleError(`Payment failed with status: ${paymentIntent.status}`);
                setIsProcessing(false);
            }
        } catch (e) {
            console.error("Error during payment confirmation:", e);
            handleError("An unexpected error occurred during payment processing.");
            setIsProcessing(false);
        }
    };

    const finalizeOrder = async (paymentIntentId, amountToSave) => {
        try {
            const url = 'http://localhost:8080/api/orders/complete-order';
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`, 
                },
                body: JSON.stringify({
                    productId: orderDetails.productId,
                    amount: amountToSave, // ⭐ Updated to save discounted price
                    paymentIntentId: paymentIntentId,
                }),
            });

            const result = await response.json();

            if (response.ok) {
                handleSuccess(result.message);
                // Delay redirect slightly so user can see the success toast
                setTimeout(() => {
                    navigate('/products');
                }, 1500);
            } else {
                handleError(result.message || 'Order processing failed on server.');
            }
        } catch (error) {
            handleError('Network error during order completion.');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="payment-form-card"> 
            <h2 className="payment-title">Paying for {orderDetails.productName}</h2>
            
            {/* ⭐ THEMED DISCOUNT UI */}
            <div className="payment-amount-container" style={{ marginBottom: '20px' }}>
                {hasDiscount ? (
                    <>
                        <p className="payment-amount" style={{ textDecoration: 'line-through', color: '#888', fontSize: '0.9rem', marginBottom: '0' }}>
                            Original Price: ₹{originalAmount.toFixed(2)}
                        </p>
                        <p className="payment-amount" style={{ color: '#3ef43e', fontWeight: 'bold', fontSize: '1.4rem' }}>
                            Discounted Total: ₹{finalAmount.toFixed(2)}
                        </p>
                        <p style={{ color: '#f9db31', fontSize: '0.8rem', fontStyle: 'italic' }}>
                            (10% Special Discount Applied!)
                        </p>
                    </>
                ) : (
                    <p className="payment-amount">Amount: ₹{originalAmount.toFixed(2)}</p>
                )}
            </div>
            
            <PaymentElement className="stripe-payment-element" /> 

            <button 
                type="submit" 
                disabled={isProcessing || !stripe || !elements} 
                className="submit-payment-btn" 
            >
                {isProcessing ? "Processing..." : `Pay ₹${finalAmount.toFixed(2)}`}
            </button>
        </form>
    );
};

export default PaymentForm;