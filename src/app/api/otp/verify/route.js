import { NextResponse } from "next/server";

export async function POST(request) {
  const { email, otp } = await request.json();

  const otpStore = global.otpStore;

  if (!otpStore || !otpStore.has(email)) {
    return NextResponse.json({
      success: false,
      message: "OTP expired",
    });
  }

  const saved = otpStore.get(email);

  if (saved.expires < Date.now()) {
    otpStore.delete(email);

    return NextResponse.json({
      success: false,
      message: "OTP expired",
    });
  }

  if (saved.otp !== otp) {
    return NextResponse.json({
      success: false,
      message: "Invalid OTP",
    });
  }

  otpStore.delete(email);

  return NextResponse.json({
    success: true,
  });
}