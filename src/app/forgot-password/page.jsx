"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "Unable to send OTP");
        return;
      }

      alert("OTP sent to your email 📧");

      // Store email temporarily for reset page
      sessionStorage.setItem(
        "resetEmail",
        email.toLowerCase().trim()
      );

      router.push("/reset-password");

    } catch (error) {
      console.error("FORGOT PASSWORD ERROR:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        {/* Logo */}
        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-blue-600">
            EduAdda
          </h1>

          <p className="text-gray-500 mt-2">
            Reset your password
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Email */}
          <div>

            <label className="block font-semibold text-gray-800 mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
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
              : "Send Reset OTP"}
          </button>

        </form>

        {/* Back to Login */}
        <div className="text-center mt-6">

          <Link
            href="/login"
            className="text-blue-600 font-semibold hover:underline"
          >
            ← Back to Login
          </Link>

        </div>

      </div>

    </main>
  );
}