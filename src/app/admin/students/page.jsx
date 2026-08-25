"use client";

import { useEffect, useMemo, useState } from "react";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [batches, setBatches] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadStudents();
    loadBatches();
  }, []);

  const loadStudents = async () => {
    const res = await fetch("/api/students/all");
    const data = await res.json();

    if (data.success) {
      setStudents(data.data);
    }
  };

  const loadBatches = async () => {
    const res = await fetch("/api/batches/all");
    const data = await res.json();

    if (data.success) {
      setBatches(data.data);
    }
  };

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const q = search.toLowerCase();

      return (
        student.fullName?.toLowerCase().includes(q) ||
        student.studentId?.toLowerCase().includes(q) ||
        student.phone?.includes(search) ||
        student.course?.toLowerCase().includes(q) ||
        student.batch?.toLowerCase().includes(q)
      );
    });
  }, [students, search]);

  const assignBatch = async (studentId) => {
    if (batches.length === 0) {
      alert("No batches available.");
      return;
    }

    const list = batches
      .map((b, i) => `${i + 1}. ${b.batchName}`)
      .join("\n");

    const choice = prompt(
      `Choose Batch Number:\n\n${list}`
    );

    if (!choice) return;

    const selectedBatch = batches[Number(choice) - 1];

    if (!selectedBatch) {
      alert("Invalid Batch");
      return;
    }

    const res = await fetch("/api/assign-batch", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        studentId,
        batchId: selectedBatch._id,
      }),
    });

    const data = await res.json();

    alert(data.message);

    if (data.success) {
      loadStudents();
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        Student Management
      </h1>

      {/* Dashboard Cards */}

      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Total Students</p>
          <h2 className="text-4xl font-bold mt-2">
            {students.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Active Students</p>
          <h2 className="text-4xl font-bold mt-2 text-green-600">
            {students.filter((s) => s.status === "Active").length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Courses</p>
          <h2 className="text-4xl font-bold mt-2 text-blue-600">
            {[...new Set(students.map((s) => s.course))].length}
          </h2>
        </div>

      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-6 rounded-lg border p-4"
      />

      {/* Student Table */}

      <div className="overflow-hidden rounded-xl bg-white shadow">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>
              <th className="p-4 text-left">Student ID</th>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Phone</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Course</th>
              <th className="p-4 text-left">Batch</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>

          </thead>

          <tbody>

            {filteredStudents.map((student) => (

              <tr
                key={student._id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">{student.studentId}</td>

                <td className="p-4 font-semibold">
                  {student.fullName}
                </td>

                <td className="p-4">{student.phone}</td>

                <td className="p-4">{student.email}</td>

                <td className="p-4">{student.course}</td>

                <td className="p-4">
                  {student.batch || "Not Assigned"}
                </td>

                <td className="p-4">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-green-700">
                    {student.status}
                  </span>
                </td>

                <td className="p-4">

                  <button
                    onClick={() => assignBatch(student._id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                  >
                    Assign Batch
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}