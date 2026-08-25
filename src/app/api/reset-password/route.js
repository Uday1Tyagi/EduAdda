import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    await connectDB();

    const { email, otp, password } = await request.json();

    // Validate fields
    if (!email || !otp || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email, OTP and new password are required",
        },
        { status: 400 }
      );
    }

    // Password validation
    if (password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must be at least 6 characters",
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

    // Check OTP
    if (!user.verificationCode) {
      return NextResponse.json(
        {
          success: false,
          message: "No OTP found. Please request a new OTP.",
        },
        { status: 400 }
      );
    }

    // Check OTP expiry
    if (
      !user.verificationCodeExpires ||
      new Date() > new Date(user.verificationCodeExpires)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "OTP has expired. Please request a new OTP.",
        },
        { status: 400 }
      );
    }

    // Check OTP
    if (user.verificationCode !== otp.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid OTP",
        },
        { status: 400 }
      );
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update password
    user.password = hashedPassword;

    // Clear OTP after successful reset
    user.verificationCode = "";
    user.verificationCodeExpires = null;

    await user.save();

    return NextResponse.json({
      success: true,
      message: "Password reset successfully",
    });

  } catch (error) {
    console.error("RESET PASSWORD ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to reset password",
      },
      { status: 500 }
    );
  }
}