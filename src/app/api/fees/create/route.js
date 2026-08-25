import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Fee from "@/models/Fee";
import Student from "@/models/Student";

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
      studentId,
      totalFee,
      paidAmount,
      paymentMethod,
      remarks,
    } = await request.json();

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

    const pendingAmount = Number(totalFee) - Number(paidAmount);

    let paymentStatus = "Pending";

    if (pendingAmount <= 0) {
      paymentStatus = "Paid";
    } else if (paidAmount > 0) {
      paymentStatus = "Partial";
    }

    const fee = await Fee.create({
      student: student._id,
      course: student.course,
      batch: student.batch,
      totalFee: Number(totalFee),
      paidAmount: Number(paidAmount),
      pendingAmount,
      paymentStatus,
      paymentMethod,
      remarks,
      lastPaymentDate: paidAmount > 0 ? new Date() : null,
    });

    return NextResponse.json({
      success: true,
      data: fee,
      message: "Fee record created successfully",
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