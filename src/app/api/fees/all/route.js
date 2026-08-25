import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";

import Fee from "@/models/Fee";
import Student from "@/models/Student";

export async function GET() {
  try {
    await connectDB();

    const fees = await Fee.find()
      .populate({
        path: "student",
        model: Student,
        select: "studentId fullName phone email course batch",
      })
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: fees,
    });

  } catch (error) {
    console.log(error);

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