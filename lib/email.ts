import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_123456789');

export async function sendOrderConfirmationEmail(to: string, orderId: string, totalAmount: number) {
  try {
    const { data, error } = await resend.emails.send({
      from: 'Little.J <orders@littlej.com>',
      to: [to],
      subject: `Order Confirmation #${orderId}`,
      html: `
        <h1>Thank you for your order!</h1>
        <p>Your order <strong>#${orderId}</strong> has been received and is being processed.</p>
        <p>Total Amount: $${totalAmount.toFixed(2)}</p>
        <p>We will notify you once your piece is ready for production.</p>
      `,
    });

    if (error) {
      console.error("Email error:", error);
    }

    return data;
  } catch (error) {
    console.error("Failed to send email:", error);
    return null;
  }
}
