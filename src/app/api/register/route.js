import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Student from "@/models/Student";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    await connectDB();

    const { fullName, email, phone, password } = await request.json();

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

    // Check if student already exists
    const existingStudent = await Student.findOne({
      $or: [
        { email: email.toLowerCase().trim() },
        { phone: phone.trim() },
      ],
    });

    if (existingStudent) {
      return NextResponse.json(
        {
          success: false,
          message: "Student already exists with this email or phone",
        },
        { status: 400 }
      );
    }

    // Generate Student ID
    const totalStudents = await Student.countDocuments();

    const studentId =
      "EDU" + String(totalStudents + 1).padStart(4, "0");

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create student
    const student = await Student.create({
      studentId,
      fullName: fullName.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      password: hashedPassword,

      course: "Not Selected",

      batch: "Not Assigned",

      fees: 0,
      paidFees: 0,
      remainingFees: 0,

      feeStatus: "Pending",

      status: "Active",
    });

    return NextResponse.json({
      success: true,
      message: "Account created successfully",
      studentId: student.studentId,
    });

  } catch (error) {
    console.log("REGISTER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Registration failed",
      },
      { status: 500 }
    );
  }
}