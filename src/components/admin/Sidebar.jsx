"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const menus = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: "🏠",
  },
  {
    name: "Courses",
    href: "/admin/courses",
    icon: "📚",
  },
  {
    name: "Students",
    href: "/admin/students",
    icon: "👨‍🎓",
  },
  {
    name: "Batches",
    href: "/admin/batches",
    icon: "🏫",
  },
  {
    name: "Demo Requests",
    href: "/admin/demo",
    icon: "📝",
  },
  {
    name: "Teachers",
    href: "/admin/teachers",
    icon: "👨‍🏫",
  },
  {
    name: "Payments",
    href: "/admin/payments",
    icon: "💳",
  },
  {
    name: "Attendance",
    href: "/admin/attendance",
    icon: "📅",
  },
  {
    name: "Fees",
    href: "/admin/fees",
    icon: "💰",
  },
  {
    name: "Reports",
    href: "/admin/reports",
    icon: "📊",
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: "⚙️",
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    const confirmed = confirm("Are you sure you want to logout?");

    if (!confirmed) return;

    setLoggingOut(true);

    try {
      const res = await fetch("/api/logout", {
        method: "POST",
      });

      const data = await res.json();

      if (data.success) {
        router.push("/login");
        router.refresh();
      } else {
        alert(data.message || "Logout failed");
      }
    } catch (error) {
      console.log("Logout error:", error);
      alert("Something went wrong while logging out");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <aside className="w-72 min-h-screen bg-slate-900 flex flex-col sticky top-0">

      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-3xl font-bold text-white">
          EduAdda
        </h1>

        <p className="text-sm text-slate-400 mt-1">
          Admin Panel
        </p>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">

        {menus.map((menu) => {
          const active = pathname === menu.href;

          return (
            <Link
              key={menu.href}
              href={menu.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition-all duration-200 ${
                active
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="text-xl">
                {menu.icon}
              </span>

              <span>
                {menu.name}
              </span>
            </Link>
          );
        })}

      </nav>

      {/* Logout */}
      <div className="px-4 pb-4">

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-red-400 hover:bg-red-500 hover:text-white transition-all duration-200 disabled:opacity-50"
        >
          <span className="text-xl">
            🚪
          </span>

          <span>
            {loggingOut ? "Logging out..." : "Logout"}
          </span>
        </button>

      </div>

      {/* Footer */}
      <div className="border-t border-slate-700 p-4 text-center text-xs text-slate-400">
        © 2026 EduAdda
      </div>

    </aside>
  );
}