"use client";

export default function TeacherTable({
  teachers,
  onDelete,
}) {
  async function deleteTeacher(id) {
    if (!confirm("Delete this teacher?")) return;

    const token = localStorage.getItem("adminToken");

    const res = await fetch("/api/teachers/delete", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        id,
      }),
    });

    const data = await res.json();

    if (data.success) {
      onDelete();
    } else {
      alert(data.message);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow">

      <table className="w-full">

        <thead className="bg-blue-600 text-white">

          <tr>

            <th className="p-4 text-left">Teacher ID</th>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Email</th>
            <th className="p-4 text-left">Phone</th>
            <th className="p-4 text-left">Qualification</th>
            <th className="p-4 text-left">Course</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-left">Action</th>

          </tr>

        </thead>

        <tbody>

          {teachers.map((teacher) => (

            <tr
              key={teacher._id}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-4">{teacher.teacherId}</td>

              <td className="p-4 font-semibold">
                {teacher.fullName}
              </td>

              <td className="p-4">
                {teacher.email}
              </td>

              <td className="p-4">
                {teacher.phone}
              </td>

              <td className="p-4">
                {teacher.qualification}
              </td>

              <td className="p-4">
                {teacher.courses?.join(", ")}
              </td>

              <td className="p-4">

                <span className="rounded-full bg-green-100 px-3 py-1 text-green-700 font-medium">
                  {teacher.status}
                </span>

              </td>

              <td className="p-4">

                <button
                  onClick={() => deleteTeacher(teacher._id)}
                  className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}