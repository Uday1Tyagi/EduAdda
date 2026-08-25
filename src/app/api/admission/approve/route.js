import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";

import Admission from "@/models/Admission";
import Student from "@/models/Student";
import Fee from "@/models/Fee";

export async function POST(request) {
  try {
    await connectDB();

    const { id } = await request.json();

    const admission = await Admission.findById(id);

    if (!admission) {
      return NextResponse.json({
        success: false,
        message: "Admission not found",
      });
    }

    if (admission.status === "Approved") {
      return NextResponse.json({
        success: false,
        message: "Admission already approved",
      });
    }

    // Check if student already exists
    const existingStudent = await Student.findOne({
      $or: [
        { email: admission.email },
        { phone: admission.phone },
      ],
    });

    if (existingStudent) {
      return NextResponse.json({
        success: false,
        message: "Student already exists",
      });
    }

    // Generate Student ID
    const totalStudents = await Student.countDocuments();

    const studentId =
      "EDU" + String(totalStudents + 1).padStart(4, "0");

    // Create Student
    const student = await Student.create({
      studentId,
      fullName: admission.fullName,
      email: admission.email,
      phone: admission.phone,

      course: admission.course,
      batch: "Not Assigned",

      fees: admission.paymentAmount,
      paidFees: admission.paymentAmount,
      remainingFees: 0,
      feeStatus: "Paid",

      status: "Active",
    });

    // Create Fee Record
    await Fee.create({
      student: student._id,

      course: admission.course,
      batch: "Not Assigned",

      totalFee: admission.paymentAmount,
      paidAmount: admission.paymentAmount,
      pendingAmount: 0,

      paymentStatus: "Paid",
      paymentMethod: "Online",

      lastPaymentDate: new Date(),

      remarks:
        "Admission Payment | Transaction ID : " +
        admission.transactionId,
    });

    // Update Admission
    admission.status = "Approved";
    admission.approvedBy = "Admin";

    await admission.save();

    return NextResponse.json({
      success: true,
      message: "Admission Approved Successfully",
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