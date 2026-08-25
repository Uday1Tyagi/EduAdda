"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    course: "",
    message: "",
  });

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);

  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // SEND OTP
  const sendOtp = async () => {
    if (!form.email) {
      setResponse("❌ Please enter your email.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setResponse("❌ Enter a valid email.");
      return;
    }

    try {
      const res = await fetch("/api/otp/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setOtpSent(true);
        setResponse("✅ OTP sent to your email.");
      } else {
        setResponse(data.message);
      }
    } catch (err) {
      console.log(err);
      setResponse("❌ Failed to send OTP.");
    }
  };

  // VERIFY OTP
  const verifyOtp = async () => {
    if (!otp) {
      setResponse("❌ Enter OTP first.");
      return;
    }

    try {
      const res = await fetch("/api/otp/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email,
          otp,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setVerified(true);
        setResponse("✅ Email Verified Successfully.");
      } else {
        setResponse(data.message);
      }
    } catch (err) {
      console.log(err);
      setResponse("❌ OTP Verification Failed.");
    }
  };

  // SUBMIT FORM
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^[A-Za-z ]{3,40}$/.test(form.fullName.trim())) {
      setResponse("❌ Please enter a valid full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setResponse("❌ Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (
      form.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      setResponse("❌ Enter a valid email.");
      return;
    }

    if (!form.course) {
      setResponse("❌ Please select a course.");
      return;
    }

    if (form.message.trim().length < 10) {
      setResponse("❌ Message should be at least 10 characters.");
      return;
    }

    if (!verified) {
      setResponse("❌ Please verify your email first.");
      return;
    }

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("/api/demo/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setResponse("✅ Demo booked successfully!");

        setForm({
          fullName: "",
          phone: "",
          email: "",
          course: "",
          message: "",
        });

        setOtp("");
        setOtpSent(false);
        setVerified(false);
      } else {
        setResponse(data.message);
      }
    } catch (err) {
      console.log(err);
      setResponse("❌ Server Error.");
    }

    setLoading(false);
  };

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-10 shadow-2xl">
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Name */}

        <div>
          <label className="mb-2 block font-semibold text-gray-800">
            Full Name
          </label>

          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            required
            maxLength={40}
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none focus:border-blue-600"
          />
        </div>

        {/* Phone */}

        <div>
          <label className="mb-2 block font-semibold text-gray-800">
            Phone Number
          </label>

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            maxLength={10}
            placeholder="9876543210"
            className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none focus:border-blue-600"
          />
        </div>

        {/* Email */}

        <div>
          <label className="mb-2 block font-semibold text-gray-800">
            Email
          </label>

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            type="email"
            placeholder="example@gmail.com"
            className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none focus:border-blue-600"
          />

          <div className="mt-3 flex items-center gap-3">

            <button
              type="button"
              onClick={sendOtp}
              disabled={verified}
              className="rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700 disabled:bg-gray-400"
            >
              {verified ? "Verified" : "Send OTP"}
            </button>

            {verified && (
              <span className="font-semibold text-green-600">
                ✓ Email Verified
              </span>
            )}

          </div>

          {otpSent && !verified && (
            <div className="mt-4 flex gap-3">

              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                className="flex-1 rounded-xl border border-gray-300 px-5 py-3"
              />

              <button
                type="button"
                onClick={verifyOtp}
                className="rounded-lg bg-blue-600 px-5 text-white hover:bg-blue-700"
              >
                Verify OTP
              </button>

            </div>
          )}
        </div>

        {/* Course */}

        <div>
          <label className="mb-2 block font-semibold text-gray-800">
            Select Course
          </label>

          <select
            name="course"
            value={form.course}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-gray-300 px-5 py-4"
          >
            <option value="">Choose a Course</option>
            <option>English Speaking</option>
            <option>Programming</option>
            <option>Mathematics</option>
            <option>School Tuition</option>
          </select>
        </div>

        {/* Message */}

        <div>
          <label className="mb-2 block font-semibold text-gray-800">
            Message
          </label>

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            placeholder="Write your message..."
            className="w-full rounded-xl border border-gray-300 px-5 py-4"
          />
        </div>

        {/* Submit */}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 py-4 text-lg font-bold text-white hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Submitting..." : "🚀 Book My FREE Demo"}
        </button>

        {response && (
          <p
            className={`text-center font-semibold ${
              response.startsWith("✅")
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {response}
          </p>
        )}

        <p className="text-center text-sm text-gray-500">
          🔒 Your information is secure. We'll contact you within 24 hours.
        </p>

      </form>
    </div>
  );
}