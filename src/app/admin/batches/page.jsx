"use client";

import { useEffect, useState } from "react";
import BatchForm from "@/components/admin/BatchForm";
import BatchTable from "@/components/admin/BatchTable";

export default function BatchPage() {
  const [batches, setBatches] = useState([]);

  async function loadBatches() {
    const res = await fetch("/api/batches/all");
    const data = await res.json();

    if (data.success) {
      setBatches(data.data);
    }
  }

  useEffect(() => {
    loadBatches();
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        Batch Management
      </h1>

      <BatchForm refresh={loadBatches} />

      <BatchTable
        batches={batches}
        refresh={loadBatches}
      />

    </div>
  );
}