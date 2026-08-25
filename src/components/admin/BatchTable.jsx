"use client";

export default function BatchTable({ batches, refresh }) {

  async function deleteBatch(id) {

    if (!confirm("Delete this batch?")) return;

    const res = await fetch("/api/batches/delete", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    const data = await res.json();

    if (data.success) {
      refresh();
    } else {
      alert(data.message);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-2xl font-bold mb-6">
        All Batches
      </h2>

      <table className="w-full">

        <thead>
          <tr>
            <th>Batch</th>
            <th>Course</th>
            <th>Teacher</th>
            <th>Students</th>
            <th>Capacity</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {batches.map((batch) => (

            <tr key={batch._id}>

              <td>{batch.batchName}</td>

              <td>{batch.course?.title}</td>

              <td>{batch.teacher?.fullName}</td>

              <td>{batch.students?.length}</td>

              <td>{batch.capacity}</td>

              <td>{batch.status}</td>

              <td>

                <button
                  onClick={() => deleteBatch(batch._id)}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}