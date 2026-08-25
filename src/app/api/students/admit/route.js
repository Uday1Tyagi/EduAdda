import { NextResponse } from "next/server";
import connectDB from "../../../../lib/mongodb";
import DemoRequest from "../../../../models/DemoRequest";
import Student from "../../../../models/Student";
import Fee from "../../../../models/Fee";
import Course from "../../../../models/Course";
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

    const { id } = await request.json();

    // Find Demo Request
    const demo = await DemoRequest.findById(id);

    if (!demo) {
      return NextResponse.json({
        success: false,
        message: "Demo Request Not Found",
      });
    }

    // Generate Student ID
    const totalStudents = await Student.countDocuments();

    const studentId = `EDU${String(totalStudents + 1).padStart(4, "0")}`;

    // Find Course
    const course = await Course.findOne({
      title: demo.course,
    });

    // Create Student
    const student = await Student.create({
      studentId,
      fullName: demo.fullName,
      phone: demo.phone,
      email: demo.email,
      course: demo.course,
      status: "Active",
    });

    // Create Fee Record
    await Fee.create({
      student: student._id,
      course: demo.course,
      totalFee: course ? course.price : 0,
      paidAmount: 0,
      pendingAmount: course ? course.price : 0,
      paymentStatus: "Pending",
    });

    // Delete Demo Request
    await DemoRequest.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Student Admitted Successfully",
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json({
      success: false,
      message: error.message,
    });
  }
}