import { NextResponse } from "next/server";
import connectDB from "../../../../lib/mongodb";
import DemoRequest from "../../../../models/DemoRequest";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const {
      fullName,
      phone,
      email,
      course,
      message,
    } = body;

    // Name Validation
    if (!/^[A-Za-z ]{3,40}$/.test(fullName.trim())) {
      return NextResponse.json({
        success: false,
        message: "Please enter a valid full name.",
      });
    }

    // Phone Validation
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json({
        success: false,
        message: "Enter a valid Indian mobile number.",
      });
    }

    // Email Validation
    if (
      email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json({
        success: false,
        message: "Enter a valid email.",
      });
    }

    // Course Validation
    const allowedCourses = [
      "English Speaking",
      "Programming",
      "Mathematics",
      "School Tuition",
    ];

    if (!allowedCourses.includes(course)) {
      return NextResponse.json({
        success: false,
        message: "Please select a valid course.",
      });
    }

    // Message Validation
    if (message.trim().length < 10) {
      return NextResponse.json({
        success: false,
        message: "Message must be at least 10 characters.",
      });
    }

    // Duplicate Phone/Email
    const existing = await DemoRequest.findOne({
      $or: [
        { phone },
        ...(email ? [{ email }] : []),
      ],
    });

    if (existing) {
      return NextResponse.json({
        success: false,
        message:
          "A request with this phone number or email already exists.",
      });
    }

    const demo = await DemoRequest.create({
      fullName,
      phone,
      email,
      course,
      message,
      status: "Pending",
    });

    return NextResponse.json({
      success: true,
      message: "Demo booked successfully.",
      data: demo,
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