import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Fee from "@/models/Fee";
import Student from "@/models/Student";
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

    const { feeId, amount } = await request.json();

    const fee = await Fee.findById(feeId);

    if (!fee) {
      return NextResponse.json(
        {
          success: false,
          message: "Fee record not found",
        },
        {
          status: 404,
        }
      );
    }

    if (amount <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid amount",
        },
        {
          status: 400,
        }
      );
    }

    let paidAmount = fee.paidAmount + amount;

    if (paidAmount > fee.totalFee) {
      paidAmount = fee.totalFee;
    }

    const pendingAmount = fee.totalFee - paidAmount;

    let paymentStatus = "Pending";

    if (pendingAmount === 0) {
      paymentStatus = "Paid";
    } else if (paidAmount > 0) {
      paymentStatus = "Partial";
    }

    fee.paidAmount = paidAmount;
    fee.pendingAmount = pendingAmount;
    fee.paymentStatus = paymentStatus;
    fee.lastPaymentDate = new Date();

    await fee.save();

    await Student.findByIdAndUpdate(fee.student, {
      paidFees: paidAmount,
      remainingFees: pendingAmount,
      feeStatus: paymentStatus,
    });

    return NextResponse.json({
      success: true,
      message: "Payment updated successfully",
      data: fee,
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