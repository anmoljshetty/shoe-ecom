import React, { useState, useEffect } from 'react';
import { handleSuccess, handleError } from '../utils';
import './Feedback.css';

const Feedback = ({ order, onClose }) => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [review, setReview] = useState('');
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');
    const [isFormValid, setIsFormValid] = useState(false);

    const token = localStorage.getItem('token');

    // 🔒 Regex rules
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const mobileRegex = /^[0-9]{10}$/;

    // ✅ Live form validation
    useEffect(() => {
        const valid =
            rating >= 1 &&
            rating <= 5 &&
            emailRegex.test(email.trim()) &&
            mobileRegex.test(mobile.trim()) &&
            review.trim().length >= 10;

        setIsFormValid(valid);
    }, [rating, email, mobile, review]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormValid) {
            handleError("Please complete all required fields correctly");
            return;
        }

        try {
            const response = await fetch(
                'http://localhost:8080/api/orders/feedback',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': token
                    },
                    body: JSON.stringify({
                        orderId: order._id,
                        productId: order.productId || "unknown",
                        rating,
                        review: review.trim(),
                        email: email.trim(),
                        mobile: mobile.trim()
                    })
                }
            );

            const result = await response.json();

            if (response.ok) {
                handleSuccess("Feedback submitted successfully!");
                onClose();
            } else {
                handleError(result.message || "Submission failed");
            }
        } catch (error) {
            console.error(error);
            handleError("Server is unreachable. Try again later.");
        }
    };

    return (
        <div className="feedback-modal">
            <div className="feedback-content">
                <h2>Review for {order.productName}</h2>

                {/* ⭐ STAR RATING */}
                <div className="star-rating">
                    {[...Array(5)].map((_, index) => {
                        const value = index + 1;
                        return (
                            <button
                                key={value}
                                type="button"
                                className={value <= (hover || rating) ? "on" : "off"}
                                onClick={() => setRating(value)}
                                onMouseEnter={() => setHover(value)}
                                onMouseLeave={() => setHover(rating)}
                            >
                                <span className="star">&#9733;</span>
                            </button>
                        );
                    })}
                </div>

                {/* 📧 EMAIL & 📱 MOBILE */}
                <div className="feedback-inputs">
                    <input
                        type="email"
                        placeholder="Your Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="feedback-input-field"
                    />

                    <input
                        type="tel"
                        placeholder="Mobile Number"
                        value={mobile}
                        maxLength={10}
                        onChange={(e) =>
                            setMobile(e.target.value.replace(/\D/g, ''))
                        }
                        className="feedback-input-field"
                    />
                </div>

                {/* 📝 REVIEW */}
                <textarea
                    placeholder="Tell us more about the product..."
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                />

                <div className="modal-actions">
                    <button
                        onClick={handleSubmit}
                        className="submit-feedback-btn"
                        disabled={!isFormValid}
                        style={{
                            opacity: isFormValid ? 1 : 0.5,
                            cursor: isFormValid ? 'pointer' : 'not-allowed'
                        }}
                    >
                        Submit
                    </button>

                    <button
                        onClick={onClose}
                        className="cancel-feedback-btn"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Feedback;
