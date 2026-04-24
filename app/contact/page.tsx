"use client";

import { useState } from "react";
import { FaPaperPlane, FaEnvelope } from "react-icons/fa";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    //later email sending fucntion
  };

  return (
    <div className="min-h-screen bg-[#F4F7FF] flex items-center justify-center px-4 sm:px-6 py-10 sm:py-16">

      <div className="w-full max-w-2xl bg-white border-2 sm:border-4 border-black rounded-2xl p-6 sm:p-10 shadow-[6px_6px_0px_0px_black]">

        {/* Heading */}
        <h1 className="text-2xl sm:text-4xl font-black text-black italic mb-2">
          Contact Us
        </h1>

        <p className="text-xs sm:text-sm text-gray-600 font-medium mb-8">
          Have a question or just want to say hello? Send us a message.
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">

          {/* Name */}
          <div className="flex flex-col gap-1">
            <label className="text-xs sm:text-sm font-bold text-black">
              Full Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              className="border-2 border-black rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-black font-medium placeholder:text-gray-400 outline-none focus:bg-yellow-50"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-xs sm:text-sm font-bold text-black">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="e.g. user@example.com"
              className="border-2 border-black rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-black font-medium placeholder:text-gray-400 outline-none focus:bg-blue-50"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-1">
            <label className="text-xs sm:text-sm font-bold text-black">
              Message
            </label>
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              className="border-2 border-black rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-black font-medium placeholder:text-gray-400 outline-none focus:bg-blue-50 resize-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-yellow-400 text-black py-3 sm:py-4 rounded-lg text-sm sm:text-base font-black border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
          >
            Send Message <FaPaperPlane size={16} />
          </button>
        </form>

        {/* Email */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-600 font-semibold">
          <FaEnvelope />
          <span>support@linkverse.com</span>
        </div>
      </div>
    </div>
  );
}