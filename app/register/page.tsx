"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const { register, loginWithGoogle, isLoading } = useAuth();
  const router = useRouter();

  const [error, setError] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value.trimStart(),
    }));

    setError("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const { name, email, username, password } = formData;

    if (!name || !email || !username || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!acceptedTerms) {
      setError("You must accept Terms & Conditions.");
      return;
    }

    const result = await register(formData);

    if (result.success) {
      router.push("/login?registered=true");
    } else {
      setError(result.error || "Something went wrong");
    }
  };

  const handleGoogleLogin = () => {
    if (!acceptedTerms) {
      setError("Please accept Terms & Conditions.");
      return;
    }
    loginWithGoogle();
  };

  return (
    <div className="min-h-screen bg-[#F4F7FF] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border-2 border-black rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_black]">

        {/* HEADING */}
        <h1 className="text-2xl sm:text-3xl text-blue-700 font-black italic mb-1">
          Join <span className="text-black">LinkVerse</span>
        </h1>

        <p className="text-xs sm:text-sm text-gray-700 font-semibold italic mb-5">
          Create your account in seconds
        </p>

        {/* ERROR */}
        {error && (
          <div className="mb-4 p-2 sm:p-3 border-2 border-red-600 bg-red-100 text-red-700 text-xs sm:text-sm font-semibold rounded-lg">
            {error}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">

          <Input label="Full Name" name="name" placeholder="e.g. John Doe" value={formData.name} onChange={handleChange} />
          <Input label="Username" name="username" placeholder="e.g. john_dev" value={formData.username} onChange={handleChange} />
          <Input label="Email" name="email" type="email" placeholder="e.g. user@example.com" value={formData.email} onChange={handleChange} />
          <Input label="Password" name="password" type="password" placeholder="Minimum 6 characters" value={formData.password} onChange={handleChange} />

          {/* TERMS */}
          <label className="flex items-start gap-2 cursor-pointer mt-2">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-1 w-4 h-4 border-2 border-black accent-blue-600"
            />
            <span className="text-xs sm:text-sm text-gray-700 font-medium">
              I agree to the{" "}
              <Link href="/terms" target="_blank" rel="noopener noreferrer" className="underline text-blue-700 font-semibold">
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="underline text-blue-700 font-semibold">
                Privacy Policy
              </Link>
            </span>
          </label>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center cursor-pointer gap-2 bg-blue-600 text-white py-2.5 sm:py-3 rounded-lg border-2 border-black text-sm sm:text-base font-bold shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition disabled:opacity-60"
          >
            {isLoading ? "Processing..." : "Create Account"}
            <FaArrowRight />
          </button>
        </form>

        {/* DIVIDER */}
        <div className="flex items-center my-5 sm:my-6">
          <div className="flex-1 border-t-2 border-black/20" />
          <span className="px-2 text-xs font-bold text-gray-600">OR</span>
          <div className="flex-1 border-t-2 border-black/20" />
        </div>

        {/* GOOGLE */}
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center text-gray-700 cursor-pointer justify-center gap-3 border-2 border-black rounded-lg py-2.5 sm:py-3 text-sm sm:text-base font-bold bg-white shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
        >
          <FcGoogle size={18} />
          Continue with Google
        </button>

        {/* FOOTER */}
        <p className="mt-5 text-center text-xs sm:text-sm text-gray-700 font-semibold">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-700 underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div>
      <label className="text-[10px] sm:text-xs font-bold text-black mb-1 block">
        {label}
      </label>
      <input
        {...props}
        required
        className="w-full border-2 border-black rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-black font-semibold placeholder:text-gray-400 focus:outline-none bg-white"
      />
    </div>
  );
}