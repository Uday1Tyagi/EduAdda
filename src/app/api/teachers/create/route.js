import { NextResponse } from "next/server";
import connectDB from "../../../../lib/mongodb";
import Teacher from "../../../../models/Teacher";
import { verifyAdmin } from "@/lib/verifyAdmin";

export async function POST(request) {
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

    const body = await request.json();

    const totalTeachers = await Teacher.countDocuments();

    const teacherId = `TCH${String(totalTeachers + 1).padStart(4, "0")}`;

    const teacher = await Teacher.create({
      teacherId,
      fullName: body.fullName,
      email: body.email,
      phone: body.phone,
      qualification: body.qualification,
      experience: body.experience,
      specialization: body.specialization,
      salary: body.salary,
      courses: body.courses || [],
      status: "Active",
    });

    return NextResponse.json({
      success: true,
      data: teacher,
      message: "Teacher Added Successfully",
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