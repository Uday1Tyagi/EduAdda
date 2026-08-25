import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Course from "@/models/Course";
import { verifyAdmin } from "@/lib/verifyAdmin";

export async function PUT(request) {

    const admin = verifyAdmin(request);

    if (!admin) {
        return NextResponse.json(
            {
                success: false,
                message: "Unauthorized"
            },
            {
                status: 401
            }
        );
    }

    try {

        await connectDB();

        const body = await request.json();

        const course = await Course.findByIdAndUpdate(
            body.id,
            body,
            {
                returnDocument: "after"
            }
        );

        return NextResponse.json({
            success: true,
            data: course
        });

    } catch (error) {

        return NextResponse.json({
            success: false,
            message: error.message
        });

    }

}