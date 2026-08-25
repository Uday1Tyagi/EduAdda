import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";

import Batch from "@/models/Batch";
import Course from "@/models/Course";
import Teacher from "@/models/Teacher";

export async function GET() {
  try {
    await connectDB();

    const batches = await Batch.find()
      .populate({
        path: "course",
        model: Course,
        select: "title",
      })
      .populate({
        path: "teacher",
        model: Teacher,
        select: "fullName",
      });

    return NextResponse.json({
      success: true,
      data: batches,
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