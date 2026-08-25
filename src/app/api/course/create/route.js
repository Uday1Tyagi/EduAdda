import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Course from "@/models/Course";
import { verifyAdmin } from "@/lib/verifyAdmin";

export async function POST(request) {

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

        const exists = await Course.findOne({
            slug: body.slug
        });

        if (exists) {

            return NextResponse.json({

                success:false,

                message:"Course already exists"

            });

        }

        const course = await Course.create(body);

        return NextResponse.json({

            success:true,

            data:course

        });

    } catch(error){

        console.log(error);

        return NextResponse.json({

            success:false,

            message:error.message

        });

    }

}