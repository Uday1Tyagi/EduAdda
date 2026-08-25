"use client";

import { useEffect, useState } from "react";

export default function AdmissionPage() {
  const [courses, setCourses] = useState([]);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    course: "",
    paymentAmount: "",
    transactionId: "",
    screenshot: "",
  });

  useEffect(() => {
    loadCourses();
  }, []);

  async function loadCourses() {
    try {
      const res = await fetch("/api/course/all");
      const data = await res.json();

      if (data.success) {
        setCourses(data.data);
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function submitForm(e) {
    e.preventDefault();

    const res = await fetch("/api/admission/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    alert(data.message);

    if (data.success) {
      setForm({
        fullName: "",
        phone: "",
        email: "",
        course: "",
        paymentAmount: "",
        transactionId: "",
        screenshot: "",
      });
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-8">

        <h1 className="text-4xl font-bold mb-2">
          Admission Form
        </h1>

        <p className="text-gray-500 mb-8">
          Fill your admission details after payment.
        </p>

        <form
          onSubmit={submitForm}
          className="space-y-5"
        >

          <input
            className="w-full border rounded-lg p-4"
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) =>
              setForm({
                ...form,
                fullName: e.target.value,
              })
            }
            required
          />

          <input
            className="w-full border rounded-lg p-4"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value,
              })
            }
            required
          />

          <input
            className="w-full border rounded-lg p-4"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            required
          />

          <select
            className="w-full border rounded-lg p-4"
            value={form.course}
            onChange={(e) =>
              setForm({
                ...form,
                course: e.target.value,
              })
            }
            required
          >
            <option value="">Select Course</option>

            {courses.map((course) => (
              <option
                key={course._id}
                value={course.title}
              >
                {course.title}
              </option>
            ))}

          </select>

          <input
            className="w-full border rounded-lg p-4"
            type="number"
            placeholder="Payment Amount"
            value={form.paymentAmount}
            onChange={(e) =>
              setForm({
                ...form,
                paymentAmount: e.target.value,
              })
            }
            required
          />

          <input
            className="w-full border rounded-lg p-4"
            placeholder="Transaction ID / UTR Number"
            value={form.transactionId}
            onChange={(e) =>
              setForm({
                ...form,
                transactionId: e.target.value,
              })
            }
            required
          />

          <input
            className="w-full border rounded-lg p-4"
            placeholder="Paste Screenshot URL (temporary)"
            value={form.screenshot}
            onChange={(e) =>
              setForm({
                ...form,
                screenshot: e.target.value,
              })
            }
          />

          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-4 font-bold"
          >
            Submit Admission
          </button>

        </form>

      </div>

    </div>
  );
}