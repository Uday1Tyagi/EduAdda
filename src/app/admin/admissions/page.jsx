"use client";

import { useEffect, useState } from "react";

export default function AdmissionsPage() {
  const [admissions, setAdmissions] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadAdmissions();
  }, []);

  async function loadAdmissions() {
    try {
      const res = await fetch("/api/admission/all");
      const data = await res.json();

      if (data.success) {
        setAdmissions(data.data || []);
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function approveAdmission(id) {
    const ok = confirm("Approve this admission?");

    if (!ok) return;

    try {
      const res = await fetch("/api/admission/approve", {
        method: "POST", // IMPORTANT
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await res.json();

      alert(data.message);

      if (data.success) {
        loadAdmissions();
      }
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  }

  const filtered = admissions.filter((item) => {
    return (
      item.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      item.phone?.includes(search) ||
      item.course?.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        Admission Requests
      </h1>

      <input
        className="w-full border rounded-lg p-4 mb-8"
        placeholder="Search Student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="overflow-hidden rounded-xl bg-white shadow">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-4 text-left">Student</th>
              <th className="p-4 text-left">Phone</th>
              <th className="p-4 text-left">Course</th>
              <th className="p-4 text-left">Payment</th>
              <th className="p-4 text-left">Screenshot</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>

            {filtered.length === 0 ? (

              <tr>
                <td
                  colSpan="7"
                  className="text-center p-8"
                >
                  No Admission Requests
                </td>
              </tr>

            ) : (

              filtered.map((item) => (

                <tr
                  key={item._id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4 font-semibold">
                    {item.fullName}
                  </td>

                  <td className="p-4">
                    {item.phone}
                  </td>

                  <td className="p-4">
                    {item.course}
                  </td>

                  <td className="p-4 font-semibold text-green-600">
                    ₹{item.paymentAmount}
                  </td>

                  <td className="p-4">

                    {item.screenshot ? (

                      <a
                        href={item.screenshot}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        View Screenshot
                      </a>

                    ) : (

                      "-"

                    )}

                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-white ${
                        item.status === "Approved"
                          ? "bg-green-600"
                          : item.status === "Rejected"
                          ? "bg-red-600"
                          : "bg-yellow-500"
                      }`}
                    >
                      {item.status}
                    </span>

                  </td>

                  <td className="p-4">

                    {item.status === "Pending" ? (

                      <button
                        onClick={() => approveAdmission(item._id)}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                      >
                        Approve
                      </button>

                    ) : (

                      <span className="text-green-600 font-semibold">
                        Approved
                      </span>

                    )}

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