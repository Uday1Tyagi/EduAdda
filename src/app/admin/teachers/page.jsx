"use client";

import { useEffect, useMemo, useState } from "react";
import TeacherForm from "@/components/admin/TeacherForm";
import TeacherTable from "@/components/admin/TeacherTable";

export default function TeachersPage() {
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");

  async function loadTeachers() {
    const token = localStorage.getItem("adminToken");

    const res = await fetch("/api/teachers/all", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (data.success) {
      setTeachers(data.data);
    }
  }

  useEffect(() => {
    loadTeachers();
  }, []);

  const filteredTeachers = useMemo(() => {
    return teachers.filter((teacher) => {
      const q = search.toLowerCase();

      return (
        teacher.fullName?.toLowerCase().includes(q) ||
        teacher.email?.toLowerCase().includes(q) ||
        teacher.phone?.includes(search)
      );
    });
  }, [teachers, search]);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        Teacher Management
      </h1>

      <TeacherForm onSuccess={loadTeachers} />

      <div className="my-6">
        <input
          type="text"
          placeholder="Search Teacher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border p-4"
        />
      </div>

      <TeacherTable
        teachers={filteredTeachers}
        onDelete={loadTeachers}
      />

    </div>
  );
}