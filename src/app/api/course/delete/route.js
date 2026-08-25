import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Course from "@/models/Course";
import { verifyAdmin } from "@/lib/verifyAdmin";

export async function DELETE(request) {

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

        const { id } = await request.json();

        await Course.findByIdAndDelete(id);

        return NextResponse.json({
            success: true
        });

    } catch (error) {

        return NextResponse.json({
            success: false,
            message: error.message
        });

    }

}