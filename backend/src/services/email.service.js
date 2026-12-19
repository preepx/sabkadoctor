import env from '../config/env.js';

const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';

function buildOtpHtml({ otp, purpose, recipientName }) {
  const isSignup = purpose === 'signup';
  const heading = isSignup
    ? 'Verify your Sabka Doctor account'
    : 'Reset your Sabka Doctor password';
  const subtitle = isSignup
    ? 'Use the one-time verification code below to complete your registration.'
    : 'Use the one-time verification code below to reset your password.';

  return `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; background: #f4f8fe; border-radius: 16px;">
      <div style="background: #ffffff; padding: 28px; border-radius: 14px; border: 1px solid #e2ecf5;">
        <h2 style="margin: 0 0 8px; color: #0a1d37; font-size: 20px;">${heading}</h2>
        <p style="margin: 0 0 20px; color: #475569; font-size: 14px; line-height: 1.5;">
          Hi ${recipientName || 'there'}, ${subtitle}
        </p>
        <div style="background: #eef4fc; border: 1px dashed #2e62df; border-radius: 12px; padding: 16px; text-align: center; margin-bottom: 20px;">
          <span style="font-size: 28px; font-weight: 700; letter-spacing: 8px; color: #0059d6;">${otp}</span>
        </div>
        <p style="margin: 0; color: #64748b; font-size: 12px;">
          This code expires in ${env.otpExpiryMinutes} minutes. If you did not request this, please ignore this email.
        </p>
      </div>
    </div>
  `;
}

/**
 * Sends a 6-digit OTP email using the Brevo HTTP API.
 * Falls back to console logging if BREVO_API_KEY is not configured.
 */
export async function sendOtpEmail({ to, otp, purpose, recipientName }) {
  const subject =
    purpose === 'signup'
      ? `${otp} is your Sabka Doctor verification code`
      : `${otp} is your Sabka Doctor password reset code`;

  if (!env.brevoApiKey || !env.brevoFromEmail) {
    console.log(`[EmailService:DevFallback] OTP for ${to} (${purpose}): ${otp}`);
    return { sentVia: 'dev-fallback', devOtp: otp };
  }

  const response = await fetch(BREVO_API_URL, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': env.brevoApiKey,
    },
    body: JSON.stringify({
      sender: {
        name: 'Sabka Doctor',
        email: env.brevoFromEmail,
      },
      to: [
        {
          email: to,
          name: recipientName || to,
        },
      ],
      subject,
      htmlContent: buildOtpHtml({ otp, purpose, recipientName }),
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Failed to send OTP email via Brevo.');
  }

  return { sentVia: 'brevo', messageId: data.messageId };
}
