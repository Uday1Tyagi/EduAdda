"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function StudentDashboard() {
  const router = useRouter();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStudent() {
      try {
        const res = await fetch("/api/student/me");

        const data = await res.json();

        if (!res.ok || !data.success) {
          router.push("/login");
          return;
        }

        setStudent(data.student);

      } catch (error) {
        console.error("STUDENT DATA ERROR:", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    }

    fetchStudent();
  }, [router]);

  async function handleLogout() {
    const confirmed = confirm("Are you sure you want to logout?");

    if (!confirmed) return;

    try {
      await fetch("/api/student-logout", {
        method: "POST",
      });

      router.push("/login");
      router.refresh();

    } catch (error) {
      console.error("LOGOUT ERROR:", error);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl text-gray-600">
          Loading...
        </p>
      </main>
    );
  }

  if (!student) {
    return null;
  }

  return (
    <main className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <header className="bg-white border-b shadow-sm">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div>
            <h1 className="text-2xl font-bold text-blue-600">
              EduAdda
            </h1>

            <p className="text-sm text-gray-500">
              Student Portal
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-600"
          >
            Logout
          </button>

        </div>

      </header>


      {/* Dashboard */}
      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="mb-8">

          <h2 className="text-3xl font-bold text-gray-900">
            Welcome, {student.fullName} 👋
          </h2>

          <p className="text-gray-500 mt-2">
            Here's your EduAdda student dashboard.
          </p>

        </div>


        {/* Student Information */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* Student ID */}
          <div className="bg-white rounded-2xl shadow-sm p-6">

            <p className="text-gray-500 text-sm">
              Student ID
            </p>

            <h3 className="text-2xl font-bold text-blue-600 mt-2">
              {student.studentId}
            </h3>

          </div>


          {/* Course */}
          <div className="bg-white rounded-2xl shadow-sm p-6">

            <p className="text-gray-500 text-sm">
              Course
            </p>

            <h3 className="text-xl font-bold text-gray-900 mt-2">
              {student.course || "Not Selected"}
            </h3>

          </div>


          {/* Status */}
          <div className="bg-white rounded-2xl shadow-sm p-6">

            <p className="text-gray-500 text-sm">
              Account Status
            </p>

            <span className="inline-block mt-3 bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
              {student.status || "Active"}
            </span>

          </div>

        </div>


        {/* Profile */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mt-8">

          <h3 className="text-xl font-bold text-gray-900 mb-6">
            My Profile
          </h3>

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <p className="text-sm text-gray-500">
                Full Name
              </p>

              <p className="font-semibold mt-1">
                {student.fullName}
              </p>
            </div>


            <div>
              <p className="text-sm text-gray-500">
                Email
              </p>

              <p className="font-semibold mt-1">
                {student.email}
              </p>
            </div>


            <div>
              <p className="text-sm text-gray-500">
                Phone
              </p>

              <p className="font-semibold mt-1">
                {student.phone}
              </p>
            </div>


            <div>
              <p className="text-sm text-gray-500">
                Batch
              </p>

              <p className="font-semibold mt-1">
                {student.batch || "Not Assigned"}
              </p>
            </div>

          </div>

        </div>


        {/* Fee Information */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mt-8">

          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Fee Information
          </h3>

          <div className="grid md:grid-cols-3 gap-6">

            <div>
              <p className="text-sm text-gray-500">
                Total Fees
              </p>

              <p className="text-2xl font-bold text-gray-900 mt-1">
                ₹{student.fees || 0}
              </p>
            </div>


            <div>
              <p className="text-sm text-gray-500">
                Paid Fees
              </p>

              <p className="text-2xl font-bold text-green-600 mt-1">
                ₹{student.paidFees || 0}
              </p>
            </div>


            <div>
              <p className="text-sm text-gray-500">
                Remaining Fees
              </p>

              <p className="text-2xl font-bold text-red-500 mt-1">
                ₹{student.remainingFees || 0}
              </p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}