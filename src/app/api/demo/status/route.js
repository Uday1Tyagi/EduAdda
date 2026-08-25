import { verifyAdmin } from "@/lib/verifyAdmin";
import { NextResponse } from "next/server";
import connectDB from "../../../../lib/mongodb";
import DemoRequest from "../../../../models/DemoRequest";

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

    const { id, status } = await request.json();

    const updatedRequest = await DemoRequest.findByIdAndUpdate(
  id,
  { status },
  {
    returnDocument: "after",
  }
);

    if (!updatedRequest) {
      return NextResponse.json(
        {
          success: false,
          message: "Request not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updatedRequest,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}