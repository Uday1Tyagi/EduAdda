"use client";

import { useEffect, useState } from "react";

export default function BatchForm({ refresh }) {
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const [form, setForm] = useState({
    batchName: "",
    course: "",
    teacher: "",
    startDate: "",
    endDate: "",
    timing: "",
    days: "",
    capacity: 30,
  });

  useEffect(() => {
    loadCourses();
    loadTeachers();
  }, []);

  async function loadCourses() {
    const res = await fetch("/api/course/all");
    const data = await res.json();

    if (data.success) {
      setCourses(data.data);
    }
  }

  async function loadTeachers() {
    const res = await fetch("/api/teachers/all");
    const data = await res.json();

    if (data.success) {
      setTeachers(data.data);
    }
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await fetch("/api/batches/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      alert("Batch Created Successfully");

      setForm({
        batchName: "",
        course: "",
        teacher: "",
        startDate: "",
        endDate: "",
        timing: "",
        days: "",
        capacity: 30,
      });

      refresh();
    } else {
      alert(data.message);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-8 mb-8"
    >
      <h2 className="text-3xl font-bold mb-8">
        Create Batch
      </h2>

      <div className="grid grid-cols-2 gap-5">

        <input
          name="batchName"
          placeholder="Batch Name"
          value={form.batchName}
          onChange={handleChange}
          className="border rounded-lg p-3"
          required
        />

        <select
          name="course"
          value={form.course}
          onChange={handleChange}
          className="border rounded-lg p-3"
          required
        >
          <option value="">Select Course</option>

          {courses.map((course) => (
            <option key={course._id} value={course._id}>
              {course.title}
            </option>
          ))}
        </select>

        <select
          name="teacher"
          value={form.teacher}
          onChange={handleChange}
          className="border rounded-lg p-3"
          required
        >
          <option value="">Select Teacher</option>

          {teachers.map((teacher) => (
            <option key={teacher._id} value={teacher._id}>
              {teacher.fullName}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="startDate"
          value={form.startDate}
          onChange={handleChange}
          className="border rounded-lg p-3"
          required
        />

        <input
          type="date"
          name="endDate"
          value={form.endDate}
          onChange={handleChange}
          className="border rounded-lg p-3"
          required
        />

        <input
          name="timing"
          placeholder="9 AM - 10 AM"
          value={form.timing}
          onChange={handleChange}
          className="border rounded-lg p-3"
          required
        />

        <input
          name="days"
          placeholder="Mon Wed Fri"
          value={form.days}
          onChange={handleChange}
          className="border rounded-lg p-3"
          required
        />

        <input
          type="number"
          name="capacity"
          value={form.capacity}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

      </div>

      <button
        className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-lg font-semibold"
      >
        Create Batch
      </button>
    </form>
  );
}