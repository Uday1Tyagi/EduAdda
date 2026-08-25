import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendOTP(email, otp) {
  await transporter.sendMail({
    from: `"EduAdda Academy" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "EduAdda Email Verification OTP",
    html: `
      <div style="font-family:Arial;padding:20px">
        <h2>EduAdda Email Verification</h2>

        <p>Your OTP is:</p>

        <h1 style="letter-spacing:6px;color:#2563eb">${otp}</h1>

        <p>This OTP is valid for 5 minutes.</p>

        <p>If you didn't request this, ignore this email.</p>
      </div>
    `,
  });
}