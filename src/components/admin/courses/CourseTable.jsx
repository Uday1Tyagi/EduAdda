"use client";

import CourseRow from "./CourseRow";

export default function CourseTable({
  courses,
  fetchCourses,
}) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-lg">
      <table className="w-full">

        <thead className="bg-blue-600 text-white">

          <tr>

            <th className="p-4 text-left">Title</th>

            <th className="p-4 text-left">Category</th>

            <th className="p-4 text-left">Price</th>

            <th className="p-4 text-left">Published</th>

            <th className="p-4 text-left">Actions</th>

          </tr>

        </thead>

        <tbody>

          {courses.length === 0 ? (

            <tr>

              <td
                colSpan={5}
                className="p-8 text-center text-gray-500"
              >
                No Courses Found
              </td>

            </tr>

          ) : (

            courses.map((course) => (

              <CourseRow
                key={course._id}
                course={course}
                fetchCourses={fetchCourses}
              />

            ))

          )}

        </tbody>

      </table>
    </div>
  );
}