"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const links = [
  { name: "Home", href: "#home" },
  { name: "Programs", href: "#programs" },
  { name: "About", href: "#about" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkUser() {
      try {
        const res = await fetch("/api/user-me", {
          cache: "no-store",
        });

        const data = await res.json();

        if (data.success && data.loggedIn) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("MOBILE USER CHECK ERROR:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    checkUser();
  }, []);

  async function handleLogout() {
    try {
      await fetch("/api/user-logout", {
        method: "POST",
      });

      setUser(null);
      setOpen(false);

      window.location.href = "/";
    } catch (error) {
      console.error("MOBILE LOGOUT ERROR:", error);
    }
  }

  return (
    <div className="md:hidden">

      {/* Menu Button */}
      <button
        onClick={() => setOpen(!open)}
        className="text-gray-700"
        aria-label="Toggle menu"
      >
        {open ? <X size={30} /> : <Menu size={30} />}
      </button>

      {open && (
        <div className="absolute left-0 top-full w-full border-t bg-white shadow-xl">

          <div className="flex flex-col p-6">

            {/* Navigation */}
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b py-4 text-lg text-gray-700 hover:text-blue-600"
              >
                {link.name}
              </a>
            ))}

            {/* User Section */}
            {!loading && !user && (
              <>
                {/* Login */}
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="mt-6 rounded-xl border border-blue-600 py-3 text-center font-semibold text-blue-600 hover:bg-blue-50"
                >
                  Login
                </Link>

                {/* Register */}
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="mt-3 rounded-xl bg-blue-600 py-3 text-center font-semibold text-white hover:bg-blue-700"
                >
                  Register
                </Link>
              </>
            )}

            {/* Logged In */}
            {!loading && user && (
              <>
                {/* User */}
                <div className="mt-6 rounded-xl bg-blue-50 px-4 py-3 text-center font-semibold text-blue-700">
                  Hi, {user.fullName?.split(" ")[0]} 👋
                </div>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="mt-3 rounded-xl border border-red-500 py-3 text-center font-semibold text-red-600 hover:bg-red-500 hover:text-white"
                >
                  Logout
                </button>
              </>
            )}

            {/* Enroll */}
            <Link
              href="/enroll"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-xl bg-green-600 py-3 text-center font-semibold text-white hover:bg-green-700"
            >
              Enroll Now
            </Link>

            {/* Book Demo */}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-xl bg-blue-600 py-3 text-center font-semibold text-white hover:bg-blue-700"
            >
              Book Demo
            </a>

          </div>

        </div>
      )}

    </div>
  );
}