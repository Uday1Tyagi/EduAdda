"use client";

export default function DashboardCards({ requests }) {
  return (
    <div className="mb-8 grid gap-6 md:grid-cols-3">

      <div className="rounded-2xl bg-white p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-600">
          Total Requests
        </h3>

        <p className="mt-3 text-4xl font-bold text-blue-600">
          {requests.length}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-600">
          Pending
        </h3>

        <p className="mt-3 text-4xl font-bold text-yellow-500">
          {requests.filter(r=>r.status==="Pending").length}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-600">
          Students
        </h3>

        <p className="mt-3 text-4xl font-bold text-green-600">
          --
        </p>
      </div>

    </div>
  );
}