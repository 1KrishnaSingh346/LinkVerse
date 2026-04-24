import Link from "next/link";
import { FaGithub, FaTwitter, FaInstagram, FaGlobe } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#F4F7FF] border-t-4 border-black mt-16 sm:mt-20">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 flex flex-col md:flex-row justify-between items-start gap-8 sm:gap-10">
        
        {/* BRAND */}
        <div className="flex flex-col gap-2">
          <Link href="/" className="text-lg sm:text-xl font-black tracking-tight">
            LinkVerse
          </Link>

          <p className="text-gray-600 text-xs sm:text-sm font-medium max-w-xs">
            All your links, content and identity — in one simple place.
          </p>
        </div>

        {/* LINKS */}
        <div className="flex flex-col gap-2 sm:gap-3 text-xs sm:text-sm font-bold">
          <Link href="/privacy" className="hover:underline">
            Privacy
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms
          </Link>
          <Link href="/contact" className="hover:underline">
            Contact
          </Link>
        </div>

        {/* SOCIAL */}
        <div className="flex gap-3 sm:gap-4">
          <SocialIcon icon={<FaTwitter size={16} />} />
          <SocialIcon icon={<FaGithub size={16} />} />
          <SocialIcon icon={<FaInstagram size={16} />} />
          <SocialIcon icon={<FaGlobe size={16} />} />
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t-2 border-black px-4 sm:px-6 py-5 sm:py-6 text-center">
        <p className="text-[10px] sm:text-xs text-gray-600 font-semibold">
          © {new Date().getFullYear()} LinkVerse — All rights reserved
        </p>
      </div>
    </footer>
  );
}

function SocialIcon({ icon }: { icon: any }) {
  return (
    <div className="p-2 border-2 border-black rounded-lg bg-white shadow-[2px_2px_0px_0px_black] sm:shadow-[3px_3px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition">
      {icon}
    </div>
  );
}