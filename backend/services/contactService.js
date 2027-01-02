const nodemailer = require('nodemailer');

/**
 * Extracts and deduplicates all recipient email addresses from RECEIVER_EMAILS in .env.
 * Supports comma, semicolon, space, or newline-delimited emails.
 */
function getReceiverEmails() {
    const raw = process.env.RECEIVER_EMAILS || '';
    const parsedEmails = Array.from(
        new Set(
            raw
                .split(/[,;\s]+/)
                .map((e) => e.trim())
                .filter((e) => e && e.includes('@'))
        )
    );

    return parsedEmails.length > 0 ? parsedEmails : ['callistosoftwaresolution@gmail.com'];
}

/**
 * Dispatches a real-time notification embed to a Discord channel via Discord Webhook.
 */
async function sendDiscordNotification({ name, company, email, service, message, recipients }) {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (!webhookUrl || !webhookUrl.trim()) {
        console.log('[Callisto Discord] ℹ️ DISCORD_WEBHOOK_URL not configured. Add your webhook URL to .env to receive instant Discord notifications.');
        return { sent: false, reason: 'NOT_CONFIGURED' };
    }

    const clientName = typeof name === 'string' && name.trim() ? name.trim() : 'Anonymous Client';
    const clientCompany = typeof company === 'string' && company.trim() ? company.trim() : 'Not provided';
    const clientEmail = typeof email === 'string' && email.trim() ? email.trim() : 'Not provided';
    const clientService = typeof service === 'string' && service.trim() ? service.trim() : 'General Inquiry';
    const clientMessage = typeof message === 'string' && message.trim() ? message.trim() : 'No additional message provided.';
    const truncatedMessage = clientMessage.length > 1000 ? clientMessage.slice(0, 997) + '...' : clientMessage;

    const discordPayload = {
        username: 'Callisto Command Center',
        avatar_url: 'https://callisto.software/callisto_logo.png',
        embeds: [
            {
                title: '🚨 NEW CLIENT INQUIRY TRANSMITTED',
                description: 'A new project deployment / inquiry has been initiated on the **Callisto** platform.',
                color: 0xEF4444,
                fields: [
                    {
                        name: '👤 Client Identity',
                        value: `**${clientName}**`,
                        inline: true,
                    },
                    {
                        name: '🏢 Company',
                        value: clientCompany,
                        inline: true,
                    },
                    {
                        name: '⚡ Target Service / Build',
                        value: `\`${clientService}\``,
                        inline: false,
                    },
                    {
                        name: '✉️ Client Email',
                        value: `[${clientEmail}](mailto:${clientEmail})`,
                        inline: false,
                    },
                    {
                        name: '📝 Project Brief',
                        value: truncatedMessage,
                        inline: false,
                    },
                    {
                        name: '📡 Dispatched Email Recipients',
                        value: recipients && recipients.length > 0
                            ? recipients.map((r) => `• \`${r}\``).join('\n')
                            : 'Default admin inbox',
                        inline: false,
                    },
                ],
                footer: {
                    text: 'Callisto Security & Intelligence • Automated Transmission System',
                },
                timestamp: new Date().toISOString(),
            },
        ],
    };

    try {
        const response = await fetch(webhookUrl.trim(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(discordPayload),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.warn(`[Callisto Discord] ⚠️ Webhook delivery responded with HTTP ${response.status}:`, errorText);
            return { sent: false, error: errorText };
        }

        console.log('[Callisto Discord] ✅ Discord notification transmitted successfully.');
        return { sent: true };
    } catch (err) {
        console.error('[Callisto Discord] ❌ Error delivering Discord webhook:', err.message);
        return { sent: false, error: err.message };
    }
}

async function sendContactInquiry({ name, company, email, service, message }) {
    const safeName = typeof name === 'string' && name.trim() ? name.trim() : 'Anonymous';
    const safeCompany = typeof company === 'string' && company.trim() ? company.trim() : 'Not provided';
    const safeEmail = typeof email === 'string' && email.trim() ? email.trim() : '';
    const safeService = typeof service === 'string' && service.trim() ? service.trim() : 'General Project Build';
    const safeMessage = typeof message === 'string' && message.trim() ? message.trim() : 'No additional message provided.';

    const receiverEmails = getReceiverEmails();
    console.log(`[Callisto Mailer] Processing inquiry for ${receiverEmails.length} recipient(s):`, receiverEmails.join(', '));

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const mailOptions = {
        from: `"${safeName === 'Anonymous' ? 'Callisto Client' : safeName} (Callisto Client)" <${process.env.EMAIL_USER}>`,
        replyTo: safeEmail || undefined,
        to: receiverEmails,
        subject: `New Project Inquiry: ${safeService} - from ${safeName === 'Anonymous' ? 'Client' : safeName}`,
        html: `
            <!DOCTYPE html>
            <html>
            <body style="margin: 0; padding: 0; background-color: #050505; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #ffffff;">
                <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #050505; padding: 40px 20px;">
                    <tr>
                        <td align="center">
                            <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #0a0a0a; border: 1px solid #1a1a1a; border-radius: 16px; border-top: 4px solid #ef4444; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.8);">
                                <tr>
                                    <td style="padding: 40px 30px 25px 30px; text-align: center; border-bottom: 1px solid #1a1a1a; background: linear-gradient(to bottom, #1a0505, #0a0a0a);">
                                        <h1 style="color: #ef4444; margin: 0; font-size: 28px; font-weight: 900; letter-spacing: 6px; text-transform: uppercase;">CALLISTO</h1>
                                        <p style="color: #888; font-size: 11px; margin: 12px 0 0 0; letter-spacing: 3px; font-family: monospace;">SECURE INQUIRY TRANSMISSION</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 40px 30px;">
                                        <table width="100%" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td style="padding-bottom: 25px;">
                                                    <p style="margin: 0 0 5px 0; font-size: 11px; color: #ef4444; text-transform: uppercase; letter-spacing: 2px; font-weight: bold;">Client Identity</p>
                                                    <p style="margin: 0; font-size: 18px; color: #ffffff; font-weight: 600;">${safeName}</p>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding-bottom: 25px;">
                                                    <p style="margin: 0 0 5px 0; font-size: 11px; color: #ef4444; text-transform: uppercase; letter-spacing: 2px; font-weight: bold;">Company</p>
                                                    <p style="margin: 0; font-size: 16px; color: #e5e7eb;">${safeCompany}</p>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding-bottom: 25px;">
                                                    <p style="margin: 0 0 5px 0; font-size: 11px; color: #ef4444; text-transform: uppercase; letter-spacing: 2px; font-weight: bold;">Email Address</p>
                                                    <p style="margin: 0; font-size: 16px;">
                                                        <a href="mailto:${safeEmail}" style="color: #ef4444; text-decoration: none; border-bottom: 1px dashed #ef4444;">${safeEmail || 'Not provided'}</a>
                                                    </p>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding-bottom: 40px;">
                                                    <p style="margin: 0 0 10px 0; font-size: 11px; color: #ef4444; text-transform: uppercase; letter-spacing: 2px; font-weight: bold;">Requested Service</p>
                                                    <span style="font-size: 14px; color: #ffffff; padding: 8px 16px; background-color: #111111; border-radius: 8px; border: 1px solid #333; display: inline-block;">${safeService}</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 30px; background-color: #111111; border-radius: 12px; border-left: 4px solid #ef4444; box-shadow: inset 0 2px 10px rgba(0,0,0,0.5);">
                                                    <p style="margin: 0 0 15px 0; font-size: 11px; color: #ef4444; text-transform: uppercase; letter-spacing: 2px; font-weight: bold;">Project Brief</p>
                                                    <p style="margin: 0; font-size: 15px; color: #d1d5db; line-height: 1.8; white-space: pre-wrap;">${safeMessage}</p>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 25px 30px; text-align: center; background-color: #050505; border-top: 1px solid #1a1a1a;">
                                        <p style="margin: 0; font-size: 10px; color: #555; font-family: monospace; letter-spacing: 1px;">/// END OF TRANSMISSION ///</p>
                                        <p style="margin: 8px 0 0 0; font-size: 10px; color: #444; font-family: monospace;">This is an automated notification from the Callisto Command Center.</p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </body>
            </html>
        `,
    };

    await transporter.sendMail(mailOptions);
    console.log('[Callisto Mailer] ✅ Email sent successfully to:', receiverEmails.join(', '));

    const discordResult = await sendDiscordNotification({
        name: safeName,
        company: safeCompany,
        email: safeEmail,
        service: safeService,
        message: safeMessage,
        recipients: receiverEmails,
    });

    return {
        success: true,
        message: 'Inquiry transmitted successfully!',
        recipients: receiverEmails,
        discordNotified: discordResult.sent,
    };
}

module.exports = {
    getReceiverEmails,
    sendContactInquiry,
};
