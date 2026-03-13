import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config()



// SMTP transporter (Gmail)
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // 587 port must be false
  auth: {
    user: process.env.EMAIL_USER, // your Gmail
    pass: process.env.EMAIL_PASS, // app password
  },
  tls: {
    rejectUnauthorized: false,
  },
});


export const sendVerificationCodeEmail = async (
  to: string,
  code: string,
  name: string = "Friend"
) => {
  const html = `
    <h2>Email Verification</h2>
    <p>Hi ${name}, use the code below to verify your email:</p>
    <h1>${code}</h1>
    <p>This code expires in 10 minutes.</p>
  `;

  try {
    const info = await transporter.sendMail({
      from: `"GADGET-HUB" <${process.env.EMAIL_USER}>`,
      to,
      subject: "Verify your email",
      html,
    });

    console.log(`[sendVerificationCodeEmail] Sent to ${to}: ${info.messageId}`);
    return info;
  } catch (err) {
    console.error(`[sendVerificationCodeEmail] Failed to send to ${to}:`, err);
    throw err;
  }
};