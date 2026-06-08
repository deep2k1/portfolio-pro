import nodemailer from 'nodemailer'

interface MailOptions {
  name: string
  email: string
  message: string
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Gmail App Password (not your real password)
  },
})

export const sendMail = async ({ name, email, message }: MailOptions): Promise<void> => {
  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `📬 New message from ${name}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0f; color: #f0f0f8; padding: 40px; border-radius: 12px;">
        <h2 style="color: #7c6fff; margin-bottom: 8px;">New Portfolio Contact</h2>
        <p style="color: #888; font-size: 14px; margin-bottom: 32px;">Someone reached out via your portfolio</p>

        <div style="background: #1e1e2a; border-radius: 8px; padding: 24px; margin-bottom: 16px;">
          <p style="margin: 0 0 8px; font-size: 12px; color: #5de8c5; text-transform: uppercase; letter-spacing: 1px;">Name</p>
          <p style="margin: 0; font-size: 16px;">${name}</p>
        </div>

        <div style="background: #1e1e2a; border-radius: 8px; padding: 24px; margin-bottom: 16px;">
          <p style="margin: 0 0 8px; font-size: 12px; color: #5de8c5; text-transform: uppercase; letter-spacing: 1px;">Email</p>
          <p style="margin: 0; font-size: 16px;">${email}</p>
        </div>

        <div style="background: #1e1e2a; border-radius: 8px; padding: 24px;">
          <p style="margin: 0 0 8px; font-size: 12px; color: #5de8c5; text-transform: uppercase; letter-spacing: 1px;">Message</p>
          <p style="margin: 0; font-size: 16px; line-height: 1.6;">${message}</p>
        </div>

        <p style="color: #444; font-size: 12px; margin-top: 32px; text-align: center;">
          Sent from your portfolio contact form · Reply directly to this email to respond
        </p>
      </div>
    `,
  })
}
