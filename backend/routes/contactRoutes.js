const express = require('express');
const { InquiryService } = require('../services/inquiryService');

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const result = await InquiryService.submitInquiry(req.body || {});
        return res.status(result.statusCode).json(result.body);
    } catch (error) {
        console.error('[Callisto Inquiries] ❌ Unexpected route error:', error.message || error);
        return res.status(500).json({
            success: false,
            message: 'An unexpected error occurred while submitting your inquiry. Please try again later.',
        });
    }
});

module.exports = router;
