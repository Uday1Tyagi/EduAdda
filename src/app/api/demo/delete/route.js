import { verifyAdmin } from "@/lib/verifyAdmin";
import { NextResponse } from "next/server";
import connectDB from "../../../../lib/mongodb";
import DemoRequest from "../../../../models/DemoRequest";

export async function DELETE(request) {
  const admin = verifyAdmin(request);

if (!admin) {
return NextResponse.json(        {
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

    await DemoRequest.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Request deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      {
        status: 500,
      }
    );
  }
}