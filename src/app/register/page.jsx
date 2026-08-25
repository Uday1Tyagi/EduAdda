"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function sendOTP(e) {
    e.preventDefault();

    if (
      !form.fullName ||
      !form.email ||
      !form.phone ||
      !form.password
    ) {
      alert("Please fill all fields");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "Failed to send OTP");
        return;
      }

      alert("OTP sent to your email 📧");

      setStep(2);

    } catch (error) {
      console.error("SEND OTP ERROR:", error);
      alert("Something went wrong while sending OTP");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOTP(e) {
    e.preventDefault();

    if (!otp || otp.length !== 6) {
      alert("Please enter the 6-digit OTP");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/verify-otp", {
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

      if (!res.ok || !data.success) {
        alert(data.message || "Invalid OTP");
        return;
      }

      alert("Email verified successfully! 🎉");

      router.push("/login");

    } catch (error) {
      console.error("VERIFY OTP ERROR:", error);
      alert("Something went wrong while verifying OTP");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">

        {/* Logo */}
        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-blue-600">
            EduAdda
          </h1>

          <p className="text-gray-500 mt-2">
            {step === 1
              ? "Create your account"
              : "Verify your email"}
          </p>

        </div>

        {step === 1 ? (

          /* ================= REGISTER ================= */

          <form
            onSubmit={sendOTP}
            className="space-y-5"
          >

            {/* Full Name */}
            <div>
              <label className="block font-semibold text-gray-800 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={form.fullName}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block font-semibold text-gray-800 mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your real email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <p className="text-xs text-gray-500 mt-1">
                We'll send a verification code to this email.
              </p>
            </div>

            {/* Phone */}
            <div>
              <label className="block font-semibold text-gray-800 mb-2">
                Phone
              </label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block font-semibold text-gray-800 mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Send OTP */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 py-3 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-60"
            >
              {loading
                ? "Sending OTP..."
                : "Continue & Verify Email"}
            </button>

          </form>

        ) : (

          /* ================= OTP ================= */

          <form
            onSubmit={verifyOTP}
            className="space-y-6"
          >

            <div className="text-center">

              <div className="text-5xl mb-4">
                📧
              </div>

              <h2 className="text-2xl font-bold">
                Verify your email
              </h2>

              <p className="text-gray-500 mt-2">
                We sent a 6-digit verification code to
              </p>

              <p className="font-semibold text-blue-600 mt-1">
                {form.email}
              </p>

            </div>

            {/* OTP */}
            <div>

              <label className="block font-semibold text-gray-800 mb-2">
                Enter OTP
              </label>

              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) =>
                  setOtp(
                    e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 6)
                  )
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-4 text-center text-2xl tracking-[0.5em] outline-none focus:border-blue-500"
              />

              <p className="text-xs text-gray-500 mt-2 text-center">
                OTP is valid for 10 minutes.
              </p>

            </div>

            {/* Verify */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-green-600 py-3 text-white font-semibold hover:bg-green-700 transition disabled:opacity-60"
            >
              {loading
                ? "Verifying..."
                : "Verify Email"}
            </button>

            {/* Back */}
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setOtp("");
              }}
              className="w-full rounded-lg border border-gray-300 py-3 text-gray-700 font-semibold hover:bg-gray-50"
            >
              ← Change Email / Details
            </button>

          </form>

        )}

        {/* Login */}
        <div className="text-center mt-6">

          <p className="text-gray-600">
            Already have an account?
          </p>

          <Link
            href="/login"
            className="inline-block mt-2 text-blue-600 font-semibold hover:underline"
          >
            Login
          </Link>

        </div>

      </div>

    </main>
  );
}