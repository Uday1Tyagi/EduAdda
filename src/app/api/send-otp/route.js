import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    await connectDB();

    const {
      fullName,
      email,
      phone,
      password,
    } = await request.json();

    // Validate fields
    if (!fullName || !email || !phone || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill all fields",
        },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();
    const cleanPhone = phone.trim();

    // Check existing account
    const existingUser = await User.findOne({
      $or: [
        { email: cleanEmail },
        { phone: cleanPhone },
      ],
    });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message:
            "An account already exists with this email or phone",
        },
        { status: 400 }
      );
    }

    // Generate 6 digit OTP
    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    // OTP valid for 10 minutes
    const otpExpires = new Date(
      Date.now() + 10 * 60 * 1000
    );

    // Hash password
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // Create unverified user
    await User.create({
      fullName: fullName.trim(),
      email: cleanEmail,
      phone: cleanPhone,
      password: hashedPassword,

      role: "user",

      isActive: false,
      emailVerified: false,

      verificationCode: otp,
      verificationCodeExpires: otpExpires,
    });

    // Gmail transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Send OTP
    await transporter.sendMail({
      from: `"EduAdda" <${process.env.EMAIL_USER}>`,
      to: cleanEmail,
      subject: "EduAdda Email Verification OTP",

      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 30px; border: 1px solid #ddd; border-radius: 12px;">

          <h2 style="color: #2563eb;">
            Welcome to EduAdda 🎓
          </h2>

          <p>Hello <strong>${fullName}</strong>,</p>

          <p>
            Thank you for registering with EduAdda.
            Please use the OTP below to verify your email address.
          </p>

          <div style="text-align: center; margin: 30px 0;">

            <span style="
              display: inline-block;
              background: #2563eb;
              color: white;
              padding: 15px 30px;
              font-size: 30px;
              font-weight: bold;
              letter-spacing: 8px;
              border-radius: 10px;
            ">
              ${otp}
            </span>

          </div>

          <p>
            This OTP is valid for <strong>10 minutes</strong>.
          </p>

          <p>
            If you did not create an EduAdda account,
            you can safely ignore this email.
          </p>

          <hr />

          <p style="color: #777; font-size: 13px;">
            © 2026 EduAdda. All rights reserved.
          </p>

        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "OTP sent successfully to your email",
    });

  } catch (error) {
    console.log("SEND OTP ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send OTP",
      },
      { status: 500 }
    );
  }
}