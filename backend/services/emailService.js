const axios = require('axios');
require('dotenv').config();

const sendViaBrevo = async ({ to, subject, html, text }) => {
  try {
    const response = await axios.post(
      'https://api.brevo.com/v3/smtp/email',
      {
        sender: {
          name: process.env.BREVO_SENDER_NAME || 'Hackathon Club',
          email: process.env.BREVO_SENDER_EMAIL || 'noreply@example.com'
        },
        to: [{ email: to }],
        subject,
        htmlContent: html,
        textContent: text || ''
      },
      {
        headers: {
          'api-key': process.env.BREVO_API_KEY,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }
    );
    return { success: true, messageId: response.data.messageId };
  } catch (error) {
    console.error('Brevo API error:', error.response ? error.response.data : error.message);
    return { success: false, error: error.response ? error.response.data.message : error.message };
  }
};

module.exports = { sendViaBrevo };