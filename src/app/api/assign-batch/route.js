import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Student from "@/models/Student";
import Batch from "@/models/Batch";
import Course from "@/models/Course";
import { verifyAdmin } from "@/lib/verifyAdmin";

export async function PUT(request) {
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

    const { studentId, batchId } = await request.json();

    // Find Student
    const student = await Student.findById(studentId);

    if (!student) {
      return NextResponse.json(
        {
          success: false,
          message: "Student not found",
        },
        {
          status: 404,
        }
      );
    }

    // Find New Batch
    const batch = await Batch.findById(batchId);

    if (!batch) {
      return NextResponse.json(
        {
          success: false,
          message: "Batch not found",
        },
        {
          status: 404,
        }
      );
    }

    // Find Course
    const course = await Course.findById(batch.course);

    if (!course) {
      return NextResponse.json(
        {
          success: false,
          message: "Course not found",
        },
        {
          status: 404,
        }
      );
    }

    // Remove student from previous batch (if assigned)
    if (student.batch && student.batch !== "Not Assigned") {
      await Batch.updateMany(
        {},
        {
          $pull: {
            students: student._id,
          },
        }
      );
    }

    // Add student to new batch (no duplicates)
    await Batch.findByIdAndUpdate(batchId, {
      $addToSet: {
        students: student._id,
      },
    });

    // Update Student
    const updatedStudent = await Student.findByIdAndUpdate(
      studentId,
      {
        course: course.title,
        batch: batch.batchName,
        teacher: batch.teacher,
        batchTime: batch.timing,
        batchDays: batch.days,
      },
      {
        new: true,
      }
    );

    return NextResponse.json({
      success: true,
      data: updatedStudent,
      message: "Student assigned successfully",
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