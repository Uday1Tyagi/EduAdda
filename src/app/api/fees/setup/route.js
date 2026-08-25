import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";

import Student from "@/models/Student";
import Course from "@/models/Course";
import Fee from "@/models/Fee";

export async function GET() {
  try {
    await connectDB();

    const students = await Student.find();

    let created = 0;

    for (const student of students) {
      const exists = await Fee.findOne({
        student: student._id,
      });

      if (exists) continue;

      const course = await Course.findOne({
        title: student.course,
      });

      const totalFee = course ? course.price : 0;

      await Fee.create({
        student: student._id,
        course: student.course,
        batch: student.batch || "",
        totalFee,
        paidAmount: 0,
        pendingAmount: totalFee,
        paymentStatus: "Pending",
      });

      created++;
    }

    return NextResponse.json({
      success: true,
      message: `${created} fee records created`,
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