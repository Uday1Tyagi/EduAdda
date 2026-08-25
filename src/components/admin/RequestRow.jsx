"use client";

export default function RequestRow({
  item,
  setRequests,
}) {

  async function updateStatus(newStatus) {

    const res = await fetch("/api/demo/status", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: item._id,
        status: newStatus,
      }),
    });

    const data = await res.json();

    if (data.success) {
      setRequests((prev) =>
        prev.map((req) =>
          req._id === item._id
            ? { ...req, status: newStatus }
            : req
        )
      );
    }
  }

  async function deleteRequest() {

    if (!confirm("Delete this request?")) return;

    const res = await fetch("/api/demo/delete", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: item._id,
      }),
    });

    const data = await res.json();

    if (data.success) {
      setRequests((prev) =>
        prev.filter((req) => req._id !== item._id)
      );
    }
  }

  async function admitStudent() {

    const res = await fetch("/api/students/admit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: item._id,
      }),
    });

    const data = await res.json();

    if (data.success) {

      alert("Student Admitted Successfully");

      setRequests((prev) =>
        prev.filter((req) => req._id !== item._id)
      );

    } else {

      alert(data.message);

    }

  }

  return (

    <tr className="border-b hover:bg-gray-50">

      <td className="p-4 font-semibold">{item.fullName}</td>

      <td className="p-4">{item.phone}</td>

      <td className="p-4">{item.email}</td>

      <td className="p-4">{item.course}</td>

      <td className="p-4">
        {item.message || "-"}
      </td>

      <td className="p-4">

        <select
          value={item.status}
          onChange={(e)=>updateStatus(e.target.value)}
          className="rounded-lg border p-2"
        >
          <option>Pending</option>
          <option>Contacted</option>
          <option>Enrolled</option>
          <option>Rejected</option>
        </select>

      </td>

      <td className="p-4">

        <div className="flex gap-2">

          {item.status==="Enrolled" && (

            <button
              onClick={admitStudent}
              className="rounded-lg bg-green-600 px-3 py-2 text-white"
            >
              Admit
            </button>

          )}

          <button
            onClick={deleteRequest}
            className="rounded-lg bg-red-500 px-3 py-2 text-white"
          >
            Delete
          </button>

        </div>

      </td>

    </tr>

  );

}