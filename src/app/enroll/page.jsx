"use client";

import { useEffect, useState } from "react";

export default function EnrollPage() {
  const [courses, setCourses] = useState([]);

  const [form, setForm] = useState({
  fullName: "",
  phone: "",
  email: "",
  course: "",
  paymentAmount: "",
  transactionId: "",
  screenshot: "",
  file: null,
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

  let screenshot = "";

  // Upload image first
  if (form.file) {
    const fd = new FormData();
    fd.append("file", form.file);

    const uploadRes = await fetch("/api/upload", {
      method: "POST",
      body: fd,
    });

    const uploadData = await uploadRes.json();

    if (!uploadData.success) {
      alert("Image upload failed");
      return;
    }

    screenshot = uploadData.url;
  }

  // Submit admission
  const res = await fetch("/api/admission/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fullName: form.fullName,
      phone: form.phone,
      email: form.email,
      course: form.course,
      paymentAmount: form.paymentAmount,
      transactionId: form.transactionId,
      screenshot,
    }),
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
      file: null,
    });
  }
}

  return (
    <div className="min-h-screen bg-gray-100 py-12">

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">

        {/* Left */}

        <div className="bg-white rounded-xl shadow p-8">

          <h1 className="text-4xl font-bold mb-3">
            Complete Your Admission
          </h1>

          <p className="text-gray-600 mb-6">
            Pay the course fee and submit your admission details.
          </p>

          <div className="bg-blue-50 rounded-lg p-5">

            <h2 className="font-bold text-xl mb-4">
              Payment Details
            </h2>

            <img
  src="/qr.jpeg"
  className="w-60 mx-auto mb-5 rounded-lg border"
  alt="EduAdda QR Code"
/>

            <p className="mb-2">
  <b>Name:</b> Uday Tyagi
</p>

<p className="mb-2">
  <b>UPI:</b> 8920319140-h1f7@axl 
</p>

<p className="text-green-700 font-semibold">
  Scan the QR code using PhonePe, Google Pay or Paytm.
</p>

            <p className="mb-2">
              <b>Account Name:</b> EduAdda
            </p>

            <p className="mb-2">
              <b>Bank:</b> KOTAK 811 Bank
            </p>

            <p className="text-red-600 mt-4">
              After payment submit the form.
            </p>

          </div>

        </div>

        {/* Right */}

        <div className="bg-white rounded-xl shadow p-8">

          <form
            onSubmit={submitForm}
            className="space-y-4"
          >

            <input
              className="w-full border rounded-lg p-4"
              placeholder="Full Name"
              value={form.fullName}
              onChange={(e)=>
                setForm({
                  ...form,
                  fullName:e.target.value
                })
              }
              required
            />

            <input
              className="w-full border rounded-lg p-4"
              placeholder="Phone"
              value={form.phone}
              onChange={(e)=>
                setForm({
                  ...form,
                  phone:e.target.value
                })
              }
              required
            />

            <input
              type="email"
              className="w-full border rounded-lg p-4"
              placeholder="Email"
              value={form.email}
              onChange={(e)=>
                setForm({
                  ...form,
                  email:e.target.value
                })
              }
              required
            />

            <select
              className="w-full border rounded-lg p-4"
              value={form.course}
              onChange={(e)=>
                setForm({
                  ...form,
                  course:e.target.value
                })
              }
              required
            >

              <option value="">
                Select Course
              </option>

              {courses.map((course)=>(
                <option
                  key={course._id}
                  value={course.title}
                >
                  {course.title}
                </option>
              ))}

            </select>

            <input
              type="number"
              className="w-full border rounded-lg p-4"
              placeholder="Amount Paid"
              value={form.paymentAmount}
              onChange={(e)=>
                setForm({
                  ...form,
                  paymentAmount:e.target.value
                })
              }
              required
            />

            <input
              className="w-full border rounded-lg p-4"
              placeholder="Transaction ID / UTR"
              value={form.transactionId}
              onChange={(e)=>
                setForm({
                  ...form,
                  transactionId:e.target.value
                })
              }
              required
            />

            <div>
  <label className="block mb-2 font-medium">
    Upload Payment Screenshot
  </label>

  <input
    type="file"
    accept="image/*"
    className="w-full border rounded-lg p-4"
    onChange={(e) =>
      setForm({
        ...form,
        file: e.target.files[0],
      })
    }
    required
  />
</div>

            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-4 font-bold"
            >
              Submit Admission
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}