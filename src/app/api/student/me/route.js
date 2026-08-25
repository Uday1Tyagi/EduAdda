import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Student from "@/models/Student";
import jwt from "jsonwebtoken";

export async function GET(request) {
  try {
    await connectDB();

    // Get student token from cookie
    const token = request.cookies.get("studentToken")?.value;

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: "Not authenticated",
        },
        { status: 401 }
      );
    }

    // Verify token
    let decoded;

    try {
      decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );
    } catch (error) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired session",
        },
        { status: 401 }
      );
    }

    // Make sure this is a student token
    if (decoded.role !== "student") {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 403 }
      );
    }

    // Find student
    const student = await Student.findById(decoded.id).select(
      "-password"
    );

    if (!student) {
      return NextResponse.json(
        {
          success: false,
          message: "Student not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      student: {
        id: student._id,
        studentId: student.studentId,
        fullName: student.fullName,
        email: student.email,
        phone: student.phone,
        profilePhoto: student.profilePhoto,
        gender: student.gender,
        dob: student.dob,
        address: student.address,
        parentName: student.parentName,
        parentPhone: student.parentPhone,
        course: student.course,
        batch: student.batch,
        teacher: student.teacher,
        batchTime: student.batchTime,
        batchDays: student.batchDays,
        fees: student.fees,
        paidFees: student.paidFees,
        remainingFees: student.remainingFees,
        feeStatus: student.feeStatus,
        progress: student.progress,
        attendance: student.attendance,
        status: student.status,
        admissionDate: student.admissionDate,
        lastLogin: student.lastLogin,
        remarks: student.remarks,
      },
    });

  } catch (error) {
    console.log("STUDENT ME ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}