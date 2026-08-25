import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Admission from "@/models/Admission";
import { verifyAdmin } from "@/lib/verifyAdmin";

export async function GET(request) {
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

    const admissions = await Admission.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      data: admissions,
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