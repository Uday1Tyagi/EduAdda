"use client";

import { useEffect, useState } from "react";
import CourseForm from "@/components/admin/courses/CourseForm";
import CourseTable from "@/components/admin/courses/CourseTable";

export default function CoursesPage() {

    const [courses,setCourses]=useState([]);

    const fetchCourses=async()=>{

        const res=await fetch("/api/course/all");

        const data=await res.json();

        if(data.success){

            setCourses(data.data);

        }

    };

    useEffect(()=>{

        fetchCourses();

    },[]);

    return(

<div className="p-8">
    
            <h1 className="text-4xl font-bold mb-8">

                Course Management

            </h1>

            <CourseForm fetchCourses={fetchCourses}/>

            <CourseTable
                courses={courses}
                fetchCourses={fetchCourses}
            />

        </div>

    );

}