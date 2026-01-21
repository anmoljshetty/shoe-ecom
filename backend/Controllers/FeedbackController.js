const FeedbackModel = require('../Models/Feedback');

const submitFeedback = async (req, res) => {
    try {
        const { orderId, productId, rating, review, email, mobile } = req.body; // ⭐ UPDATED
        const userId = req.user._id;

        const newFeedback = new FeedbackModel({
            orderId, productId, userId, rating, review, email, mobile // ⭐ UPDATED
        });

        await newFeedback.save();
        res.status(201).json({ success: true, message: "Feedback submitted successfully!" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

module.exports = { submitFeedback };