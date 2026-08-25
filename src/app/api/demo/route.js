import { NextResponse } from "next/server";
import connectDB from "../../../lib/mongodb";
import DemoRequest from "../../../models/DemoRequest";

export async function GET() {
  try {
    await connectDB();

    const demos = await DemoRequest.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      data: demos,
    });
  } catch (error) {
  console.error("API /api/demo Error:", error);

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