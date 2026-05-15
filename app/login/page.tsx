"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const { loginWithCredentials, loginWithGoogle, isLoading } = useAuth();
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);

      if (params.get("registered")) {
        setShowSuccess(true);
        window.history.replaceState({}, "", "/login");
      }
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await loginWithCredentials(email.trim(), password);

      if (res?.error) {
        setError("Invalid email or password");
        return;
      }

      router.push("/dashboard");
    } catch {
      setError("Something went wrong. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FF] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border-2 border-black rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_black]">

        {/* HEADING */}
        <h1 className="text-2xl sm:text-3xl font-black text-blue-700 italic mb-1">
          Welcome back
        </h1>

        <p className="text-xs sm:text-sm text-gray-700 font-semibold mb-5">
          Sign in to your LinkVerse account
        </p>

        {/* SUCCESS ALERT */}
        {showSuccess && !error && (
          <div className="mb-4 p-2 sm:p-3 border-2 border-green-600 bg-green-100 text-green-700 text-xs sm:text-sm font-semibold rounded-lg">
            Account created successfully. Please login.
          </div>
        )}

        {/* ERROR ALERT */}
        {error && (
          <div className="mb-4 p-2 sm:p-3 border-2 border-red-600 bg-red-100 text-red-700 text-xs sm:text-sm font-semibold rounded-lg">
            {error}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-3 sm:space-y-4">

          {/* EMAIL */}
          <div>
            <label className="text-[10px] sm:text-xs font-bold text-black mb-1 block">
              Email
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
              }}
              placeholder="e.g. user@example.com"
              className="w-full border-2 border-black rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-black font-semibold placeholder:text-gray-400 focus:outline-none bg-white"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-[10px] sm:text-xs font-bold text-black mb-1 block">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(null);
              }}
              placeholder="Minimum 6 characters"
              className="w-full border-2 border-black rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-black font-semibold placeholder:text-gray-400 focus:outline-none bg-white"
            />
          </div>

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center cursor-pointer gap-2 bg-blue-600 text-white py-2.5 sm:py-3 rounded-lg border-2 border-black text-sm sm:text-base font-bold shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition disabled:opacity-60"
          >
            {isLoading ? "Signing in..." : "Login"}
            <FaArrowRight />
          </button>
        </form>

        {/* DIVIDER */}
        <div className="flex items-center my-5 sm:my-6">
          <div className="flex-1 border-t-2 border-black/20" />
          <span className="px-2 text-xs text-gray-600 font-bold">OR</span>
          <div className="flex-1 border-t-2 border-black/20" />
        </div>

        {/* GOOGLE LOGIN */}
        <button
          onClick={loginWithGoogle}
          disabled={isLoading}
          className="w-full flex items-center text-gray-700 cursor-pointer justify-center gap-3 border-2 border-black rounded-lg py-2.5 sm:py-3 text-sm sm:text-base font-bold bg-white shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition disabled:opacity-60"
        >
          <FcGoogle size={18} />
          Continue with Google
        </button>

        {/* FOOTER */}
        <p className="mt-5 sm:mt-6 text-center text-xs sm:text-sm text-gray-700 font-semibold">
          Don’t have an account?{" "}
          <Link href="/register" className="text-blue-600 underline">
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}