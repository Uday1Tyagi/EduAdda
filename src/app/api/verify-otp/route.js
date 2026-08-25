import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(request) {
  try {
    await connectDB();

    const { email, otp } = await request.json();

    if (!email || !otp) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and OTP are required",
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
          message: "Account not found",
        },
        { status: 404 }
      );
    }

    // Already verified
    if (user.emailVerified) {
      return NextResponse.json({
        success: false,
        message: "Email is already verified",
      });
    }

    // Check OTP
    if (user.verificationCode !== otp) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid OTP",
        },
        { status: 400 }
      );
    }

    // Check expiry
    if (
      !user.verificationCodeExpires ||
      user.verificationCodeExpires < new Date()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "OTP has expired. Please register again.",
        },
        { status: 400 }
      );
    }

    // Verify account
    user.emailVerified = true;
    user.isActive = true;

    // Remove OTP after successful verification
    user.verificationCode = "";
    user.verificationCodeExpires = null;

    await user.save();

    return NextResponse.json({
      success: true,
      message: "Email verified successfully",
    });

  } catch (error) {
    console.log("VERIFY OTP ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "OTP verification failed",
      },
      { status: 500 }
    );
  }
}