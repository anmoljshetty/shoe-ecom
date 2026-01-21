import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Offers.css';

function Offers() {
    const navigate = useNavigate();

    const offerPoints = [
        { title: "THE BIG TEN", desc: "Automatic 10% instant discount on all products priced above ₹1000." },
        { title: "NEW ARRIVALS", desc: "Exclusive early access to our New Year 'Invictus' Collection." },
        { title: "ZERO SHIPPING", desc: "Free delivery on all orders placed before January 5th." },
        { title: "LOYALTY REWARDS", desc: "Double reward points on every purchase for registered members." }
    ];

    return (
        <div className="offers-container">
            <h1 className="offers-title">NEW YEAR DEALS</h1>
            <div className="offers-grid">
                {offerPoints.map((offer, index) => (
                    <div key={index} className="offer-item">
                        <span className="offer-index">0{index + 1}</span>
                        <h3>{offer.title}</h3>
                        <p>{offer.desc}</p>
                    </div>
                ))}
            </div>
            <button className="back-btn" onClick={() => navigate('/products')}>
                BACK TO SHOP
            </button>
        </div>
    );
}

export default Offers;