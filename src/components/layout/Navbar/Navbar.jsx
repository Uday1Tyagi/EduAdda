"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import DemoButton from "./DemoButton";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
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
        console.error("USER CHECK ERROR:", error);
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

      window.location.href = "/";
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md">

      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        {/* Logo */}
        <Logo />

        {/* Navigation */}
        <NavLinks />

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-3">

          {!loading && !user && (
            <>
              {/* Login */}
              <Link
                href="/login"
                className="rounded-lg border border-blue-600 px-4 py-2 font-semibold text-blue-600 transition hover:bg-blue-50"
              >
                Login
              </Link>

              {/* Register */}
              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}

          {!loading && user && (
            <>
              {/* User */}
              <div className="rounded-lg bg-blue-50 px-4 py-2 font-semibold text-blue-700">
                Hi, {user.fullName?.split(" ")[0]} 👋
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="rounded-lg border border-red-500 px-4 py-2 font-semibold text-red-600 transition hover:bg-red-500 hover:text-white"
              >
                Logout
              </button>
            </>
          )}

          {/* Enroll + Demo - only when user is logged in */}
{!loading && user && (
  <>
    <Link
      href="/enroll"
      className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white transition hover:bg-green-700"
    >
      Enroll Now
    </Link>

    <DemoButton />
  </>
)}

        </div>

        {/* Mobile Menu */}
        <MobileMenu />

      </nav>

    </header>
  );
}