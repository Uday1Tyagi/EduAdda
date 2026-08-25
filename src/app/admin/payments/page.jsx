"use client";

import { useEffect, useMemo, useState } from "react";

export default function PaymentsPage() {
  const [fees, setFees] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadFees();
  }, []);

  async function loadFees() {
    try {
      const res = await fetch("/api/fees/all");
      const data = await res.json();

      console.log(data);

      if (data.success) {
        setFees(data.data || []);
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function collectFee(fee) {
    const amount = prompt("Enter payment amount");

    if (!amount) return;

    const res = await fetch("/api/fees/pay", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        feeId: fee._id,
        amount: Number(amount),
      }),
    });

    const data = await res.json();

    alert(data.message);

    if (data.success) {
      loadFees();
    }
  }

  const filteredFees = useMemo(() => {
    const q = search.toLowerCase();

    return fees.filter((fee) => {
      const student = fee.student || {};

      return (
        (student.fullName || "").toLowerCase().includes(q) ||
        (student.studentId || "").toLowerCase().includes(q) ||
        (fee.course || "").toLowerCase().includes(q)
      );
    });
  }, [fees, search]);

  const totalRevenue = fees.reduce(
    (sum, fee) => sum + (fee.paidAmount || 0),
    0
  );

  const pendingRevenue = fees.reduce(
    (sum, fee) => sum + (fee.pendingAmount || 0),
    0
  );

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        Payments Management
      </h1>

      <div className="grid md:grid-cols-4 gap-6 mb-8">

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Total Revenue</p>
          <h2 className="text-4xl font-bold text-green-600 mt-2">
            ₹{totalRevenue}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Pending Amount</p>
          <h2 className="text-4xl font-bold text-red-600 mt-2">
            ₹{pendingRevenue}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Paid Students</p>
          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {fees.filter((f) => f.paymentStatus === "Paid").length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Pending Students</p>
          <h2 className="text-4xl font-bold text-orange-500 mt-2">
            {fees.filter((f) => f.paymentStatus !== "Paid").length}
          </h2>
        </div>

      </div>

      <input
        className="w-full rounded-lg border p-4 mb-6"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="overflow-hidden rounded-xl bg-white shadow">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>
              <th className="p-4 text-left">Student ID</th>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Course</th>
              <th className="p-4 text-left">Batch</th>
              <th className="p-4 text-left">Total Fee</th>
              <th className="p-4 text-left">Paid</th>
              <th className="p-4 text-left">Pending</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>

          </thead>

          <tbody>

            {filteredFees.length === 0 ? (

              <tr>
                <td colSpan="9" className="text-center p-8">
                  No fee records found
                </td>
              </tr>

            ) : (

              filteredFees.map((fee) => (

                <tr
                  key={fee._id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">
                    {fee.student?.studentId || "-"}
                  </td>

                  <td className="p-4 font-semibold">
                    {fee.student?.fullName || "-"}
                  </td>

                  <td className="p-4">
                    {fee.course}
                  </td>

                  <td className="p-4">
                    {fee.batch}
                  </td>

                  <td className="p-4">
                    ₹{fee.totalFee}
                  </td>

                  <td className="p-4 text-green-600 font-semibold">
                    ₹{fee.paidAmount}
                  </td>

                  <td className="p-4 text-red-600 font-semibold">
                    ₹{fee.pendingAmount}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-white ${
                        fee.paymentStatus === "Paid"
                          ? "bg-green-600"
                          : fee.paymentStatus === "Partial"
                          ? "bg-yellow-500"
                          : "bg-red-600"
                      }`}
                    >
                      {fee.paymentStatus}
                    </span>

                  </td>

                  <td className="p-4">

                    <button
                      onClick={() => collectFee(fee)}
                      disabled={fee.paymentStatus === "Paid"}
                      className={`px-4 py-2 rounded-lg text-white ${
                        fee.paymentStatus === "Paid"
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-green-600 hover:bg-green-700"
                      }`}
                    >
                      {fee.paymentStatus === "Paid"
                        ? "Paid"
                        : "Collect Fee"}
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}