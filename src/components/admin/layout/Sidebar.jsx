"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
    name: "Settings",
    href: "/admin/settings",
    icon: "⚙️",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white shadow-xl p-6">

      <h1 className="mb-10 text-3xl font-bold text-white">
        EduAdda
      </h1>

      <nav className="space-y-2">

        {menus.map((item) => (

          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200
            ${
              pathname === item.href
                ? "bg-blue-600 text-white"
                : "text-slate-200 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span className="text-xl">{item.icon}</span>

            <span className="text-base font-medium">
              {item.name}
            </span>

          </Link>

        ))}

      </nav>

    </aside>
  );
}