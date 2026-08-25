import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    await connectDB();

    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is required",
        },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();

    // Find user
    const user = await User.findOne({
      email: cleanEmail,
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "No account found with this email",
        },
        { status: 404 }
      );
    }

    // Generate 6 digit OTP
    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    // OTP expiry - 10 minutes
    const expiry = new Date(
      Date.now() + 10 * 60 * 1000
    );

    // Save OTP
    user.verificationCode = otp;
    user.verificationCodeExpires = expiry;

    await user.save();

    // Email transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
pass: process.env.EMAIL_PASS,      },
    });

    // Send email
    await transporter.sendMail({
      from: `"EduAdda" <${process.env.EMAIL_USER}>`,
      to: cleanEmail,
      subject: "EduAdda Password Reset OTP",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          
          <h2 style="color: #2563eb;">
            EduAdda
          </h2>

          <p>
            We received a request to reset your password.
          </p>

          <p>
            Your password reset OTP is:
          </p>

          <div style="
            font-size: 32px;
            font-weight: bold;
            letter-spacing: 8px;
            color: #2563eb;
            margin: 20px 0;
          ">
            ${otp}
          </div>

          <p>
            This OTP will expire in <b>10 minutes</b>.
          </p>

          <p>
            If you did not request a password reset,
            you can safely ignore this email.
          </p>

          <hr />

          <p style="color: #777;">
            © 2026 EduAdda
          </p>

        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Password reset OTP sent successfully",
    });

  } catch (error) {
    console.log("FORGOT PASSWORD ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send password reset OTP",
      },
      { status: 500 }
    );
  }
}