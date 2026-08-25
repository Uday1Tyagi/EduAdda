"use client";

import { useEffect, useState } from "react";

import DashboardCards from "../../components/admin/DashboardCards";
import SearchBar from "../../components/admin/SearchBar";
import DemoRequestsTable from "../../components/admin/DemoRequestsTable";

export default function Dashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await fetch("/api/demo");

        const data = await res.json();

        if (data.success) {
          setRequests(data.data || []);
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error("Error fetching demo requests:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const filteredRequests = requests.filter((item) => {
    const name = item.fullName?.toLowerCase() || "";
    const phone = item.phone || "";
    const course = item.course?.toLowerCase() || "";
    const searchText = search.toLowerCase();

    return (
      name.includes(searchText) ||
      phone.includes(search) ||
      course.includes(searchText)
    );
  });

  return (
    <div className="p-8">

      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-blue-600">
          EduAdda Admin Dashboard
        </h1>

        <p className="text-gray-600 mt-2">
          Welcome back, Admin 👋
        </p>
      </div>

      {/* Dashboard Cards */}
      <DashboardCards requests={requests} />

      {/* Search */}
      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {/* Demo Requests */}
      <DemoRequestsTable
        loading={loading}
        requests={filteredRequests}
        setRequests={setRequests}
      />

    </div>
  );
}