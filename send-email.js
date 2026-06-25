import { Resend } from 'resend';
import 'dotenv/config';

const resend = new Resend(process.env.RESEND_API_KEY);

async function sendWelcomeEmail(name, email) {
  const { data, error } = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: email,
    subject: 'You\'re on the waitlist!',
    html: `
      <h2>Hey ${name}! 👋</h2>
      <p>Thanks for joining the waitlist. We'll let you know as soon as we launch.</p>
      <p>— Advait</p>
    `,
  });

  if (error) {
    console.error('Error sending email:', error);
    return;
  }

  console.log('Email sent successfully! ID:', data.id);
}

// Test it — sends to your own address
sendWelcomeEmail('Advait', 'rexorot64@gmail.com');
