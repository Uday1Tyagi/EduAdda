"use client";

export default function CourseRow({
  course,
  fetchCourses,
}) {

  async function deleteCourse() {

    if (!confirm("Delete this course?")) return;

    const res = await fetch("/api/course/delete", {

      method: "DELETE",

      headers: {

        "Content-Type":"application/json"

      },

      body: JSON.stringify({

        id: course._id,

      }),

    });

    const data = await res.json();

    if (data.success) {

      fetchCourses();

    } else {

      alert(data.message);

    }

  }

  return (

    <tr className="border-b">

      <td className="p-4">

        {course.title}

      </td>

      <td className="p-4">

        {course.category}

      </td>

      <td className="p-4">

        ₹{course.price}

      </td>

      <td className="p-4">

        {course.isPublished ? "✅ Yes" : "❌ No"}

      </td>

      <td className="space-x-2 p-4">

        <button

          className="rounded bg-red-600 px-4 py-2 text-white"

          onClick={deleteCourse}

        >

          Delete

        </button>

      </td>

    </tr>

  );

}