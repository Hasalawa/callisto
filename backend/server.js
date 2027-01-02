const path = require('path');
const express = require('express');
const cors = require('cors');

// Load .env from project root first, with fallback to backend/.env for flexible runtime environments
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const {
    trafficMiddleware,
    firewallMiddleware,
    heartbeatHandler,
    metricsHandler,
} = require('./middleware/telemetry');
const {
    ensureNewsletterTable,
    ensureInquiriesTable,
    isSupabaseConfigured,
    logSupabaseStartupWarnings,
} = require('./config/supabase');
const { getReceiverEmails } = require('./services/contactService');
const newsletterRoutes = require('./routes/newsletterRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
app.use(cors());
app.use(trafficMiddleware);
app.use(firewallMiddleware);
app.use(express.json());

// Real-time host server telemetry & visitor presence for the Platform (Command Center) page
app.post('/api/heartbeat', heartbeatHandler);
app.get('/api/metrics', metricsHandler);

// Modular feature routes
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/contact', contactRoutes);

module.exports = app;

if (require.main === module) {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, async () => {
        const recipients = getReceiverEmails();
        console.log('===============================================');
        console.log(`🚀 Callisto Backend Server running on port ${PORT}`);
        console.log(`📧 Configured Receivers (${recipients.length}):`, recipients.join(', '));
        console.log(`💬 Discord Webhook: ${process.env.DISCORD_WEBHOOK_URL ? 'Configured ✅' : 'Not set (Optional) ℹ️'}`);
        console.log(`🗄️  Supabase Client: ${isSupabaseConfigured() ? 'Configured ✅' : 'Not configured ⚠️'}`);
        console.log('===============================================');
        logSupabaseStartupWarnings();
        await ensureNewsletterTable();
        await ensureInquiriesTable();
    });
}
