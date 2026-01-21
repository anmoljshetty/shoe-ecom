const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema({
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'orders', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true },
    productId: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    review: { type: String, required: true },
    email: { type: String, required: true }, // ⭐ NEW
    mobile: { type: String, required: true }, // ⭐ NEW
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('feedbacks', FeedbackSchema);