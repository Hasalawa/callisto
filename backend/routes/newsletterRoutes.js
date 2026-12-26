const express = require('express');
const { subscribeToNewsletter } = require('../services/newsletterService');

const router = express.Router();

router.post('/subscribe', async (req, res) => {
    try {
        const result = await subscribeToNewsletter(req.body?.email);
        return res.status(result.statusCode).json({
            success: result.success,
            message: result.message,
        });
    } catch (error) {
        console.error('[Callisto Newsletter] ❌ Unexpected route error:', error);
        return res.status(500).json({
            success: false,
            message: 'An unexpected error occurred. Please try again later.',
        });
    }
});

module.exports = router;
