import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import jwt from "jsonwebtoken";

export async function GET() {
  try {
    await connectDB();

    const cookieStore = await cookies();
    const token = cookieStore.get("userToken")?.value;

    // User is not logged in
    if (!token) {
      return NextResponse.json({
        success: false,
        loggedIn: false,
      });
    }

    // Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Find user
    const user = await User.findById(decoded.id).select(
      "_id fullName email phone"
    );

    if (!user) {
      return NextResponse.json({
        success: false,
        loggedIn: false,
      });
    }

    return NextResponse.json({
      success: true,
      loggedIn: true,
      user: {
        id: user._id.toString(),
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
      },
    });

  } catch (error) {
    console.log("USER ME ERROR:", error);

    return NextResponse.json({
      success: false,
      loggedIn: false,
    });
  }
}