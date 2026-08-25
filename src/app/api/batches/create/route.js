import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Batch from "@/models/Batch";
import Course from "@/models/Course";
import Teacher from "@/models/Teacher";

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

    const {
      batchName,
      course,
      teacher,
      startDate,
      endDate,
      timing,
      days,
      capacity,
    } = await request.json();

    // Validation

    if (
      !batchName ||
      !course ||
      !teacher ||
      !startDate ||
      !endDate ||
      !timing ||
      !days
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill all required fields.",
        },
        {
          status: 400,
        }
      );
    }

    // Check Course

    const courseExists = await Course.findById(course);

    if (!courseExists) {
      return NextResponse.json(
        {
          success: false,
          message: "Course not found.",
        },
        {
          status: 404,
        }
      );
    }

    // Check Teacher

    const teacherExists = await Teacher.findById(teacher);

    if (!teacherExists) {
      return NextResponse.json(
        {
          success: false,
          message: "Teacher not found.",
        },
        {
          status: 404,
        }
      );
    }

    // Create Batch

    const batch = await Batch.create({
      batchName,
      course,
      teacher,
      startDate,
      endDate,
      timing,
      days,
      capacity,
    });

    return NextResponse.json({
      success: true,
      message: "Batch Created Successfully",
      data: batch,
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