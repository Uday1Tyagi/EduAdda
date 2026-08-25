import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Admission from "@/models/Admission";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const admission = await Admission.create({
      fullName: body.fullName,
      phone: body.phone,
      email: body.email,
      course: body.course,
      paymentAmount: body.paymentAmount,
      transactionId: body.transactionId,
      screenshot: body.screenshot,
    });

    return NextResponse.json({
      success: true,
      message: "Admission submitted successfully",
      data: admission,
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