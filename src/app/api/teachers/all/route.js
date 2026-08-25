import { NextResponse } from "next/server";
import connectDB from "../../../../lib/mongodb";
import Teacher from "../../../../models/Teacher";
import { verifyAdmin } from "@/lib/verifyAdmin";

export async function GET(request) {
  const admin = verifyAdmin(request);

  if (!admin) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized",
      },
      {
        status: 401,
      }
    );
  }

  try {
    await connectDB();

    const teachers = await Teacher.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      data: teachers,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}