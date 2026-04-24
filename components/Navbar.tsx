"use client";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { LayoutDashboard, LogOut } from "lucide-react";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="w-full bg-[#F4F7FF] border-b-2 md:border-b-4 border-black">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4">

        {/* LOGO */}
        <Link
          href="/"
          className="text-lg sm:text-xl md:text-2xl text-black font-black tracking-tight"
        >
          LinkVerse
        </Link>

        <div className="flex items-center gap-2 sm:gap-4 font-bold">

          {isAuthenticated ? (
            <>
              {/* Dashboard */}
              <Link
                href="/dashboard"
                className="flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 border-2 text-blue-700 border-black rounded-md sm:rounded-lg bg-white text-xs sm:text-sm shadow-[2px_2px_0px_0px_black] sm:shadow-[3px_3px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
              >
                <LayoutDashboard size={16} />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>

              {/* Logout */}
              <button
                onClick={logout}
                className="flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 border-2 border-black rounded-md sm:rounded-lg bg-red-500 text-black text-xs sm:text-sm shadow-[2px_2px_0px_0px_black] sm:shadow-[3px_3px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              {/* Login */}
              <Link
                href="/login"
                className="px-2.5 sm:px-4 py-1.5 sm:py-2 border-2 border-black rounded-md sm:rounded-lg bg-white text-xs sm:text-sm shadow-[2px_2px_0px_0px_black] sm:shadow-[3px_3px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-3 sm:px-5 py-1.5 sm:py-2 border-2 border-black rounded-md sm:rounded-lg bg-blue-500 text-white text-xs sm:text-sm shadow-[2px_2px_0px_0px_black] sm:shadow-[3px_3px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}