const express = require('express');
const { sendContactInquiry } = require('../services/contactService');

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const result = await sendContactInquiry(req.body || {});
        return res.status(200).json(result);
    } catch (error) {
        console.error('[Callisto Mailer] ❌ Error sending email:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to send email.',
            error: error.message,
        });
    }
});

module.exports = router;
