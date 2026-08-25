import { NextResponse } from "next/server";
import connectDB from "../../../../lib/mongodb";
import Teacher from "../../../../models/Teacher";
import { verifyAdmin } from "@/lib/verifyAdmin";

export async function DELETE(request) {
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

    const { id } = await request.json();

    await Teacher.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Teacher Deleted",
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