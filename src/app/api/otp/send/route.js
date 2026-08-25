import { NextResponse } from "next/server";
import { sendOTP } from "@/lib/mailer";

const otpStore = new Map();

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({
        success: false,
        message: "Email is required",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    otpStore.set(email, {
      otp,
      expires: Date.now() + 5 * 60 * 1000,
    });

    await sendOTP(email, otp);

    global.otpStore = otpStore;

    return NextResponse.json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (err) {
    console.log(err);

    return NextResponse.json({
      success: false,
      message: "Failed to send OTP",
    });
  }
}