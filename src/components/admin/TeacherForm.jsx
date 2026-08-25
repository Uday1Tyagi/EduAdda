"use client";

import { useEffect, useState } from "react";

export default function TeacherForm({ onSuccess }) {
  const [courses, setCourses] = useState([]);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    qualification: "",
    experience: "",
    specialization: "",
    salary: "",
    courses: [],
  });

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    fetch("/api/course/all", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setCourses(data.data);
        }
      });
  }, []);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const token = localStorage.getItem("adminToken");

    const res = await fetch("/api/teachers/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      alert("Teacher Added Successfully");

      setForm({
        fullName: "",
        email: "",
        phone: "",
        qualification: "",
        experience: "",
        specialization: "",
        salary: "",
        courses: [],
      });

      onSuccess();
    } else {
      alert(data.message);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow p-8 mb-8">

      <h2 className="text-2xl font-bold mb-6">
        Add New Teacher
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-5"
      >

        <input
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          required
          className="border rounded-lg p-3"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="border rounded-lg p-3"
        />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
          className="border rounded-lg p-3"
        />

        <input
          name="qualification"
          placeholder="Qualification"
          value={form.qualification}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          name="experience"
          placeholder="Experience"
          value={form.experience}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          name="specialization"
          placeholder="Specialization"
          value={form.specialization}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <select
          className="border rounded-lg p-3"
          onChange={(e) =>
            setForm({
              ...form,
              courses: [e.target.value],
            })
          }
        >
          <option value="">Assign Course</option>

          {courses.map((course) => (
            <option
              key={course._id}
              value={course.title}
            >
              {course.title}
            </option>
          ))}
        </select>

        <button
          className="bg-blue-600 text-white rounded-lg p-3 font-semibold md:col-span-2 hover:bg-blue-700"
        >
          Add Teacher
        </button>

      </form>

    </div>
  );
}