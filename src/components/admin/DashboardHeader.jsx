"use client";

export default function DashboardHeader({ handleLogout }) {
  return (
    <div className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="text-4xl font-bold text-blue-600">
          EduAdda Admin Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Welcome back, Admin 👋
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="rounded-xl bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600"
      >
        Logout
      </button>
    </div>
  );
}