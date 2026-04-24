import Navbar from "@/components/Navbar";
import FeatureCard from "@/components/FeatureCard";
import Footer from "@/components/Footer";
import { ArrowRight, Zap, Globe, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FF] text-black flex flex-col">
      <Navbar />

      <main className="flex-grow">

        {/* HERO */}
        <section className="pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20 px-4 sm:px-6 text-center max-w-5xl mx-auto">

          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-yellow-300 border-2 border-black px-3 py-1 rounded-full font-bold text-xs sm:text-sm mb-5 shadow-[2px_2px_0px_0px_black]">
            <Zap size={14} />
            Build your identity
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-black leading-tight mb-4 sm:mb-6">
            Everything you are
            <br />
            <span className="text-blue-600">in one link</span>
          </h1>

          {/* Subtext */}
          <p className="text-sm sm:text-lg text-gray-700 max-w-xl mx-auto mb-8 sm:mb-10 font-semibold">
            Share your links, portfolio, and content in one simple and powerful page.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              href="/register"
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 sm:px-8 py-2.5 sm:py-4 rounded-lg sm:rounded-xl text-sm sm:text-base font-bold border-2 border-black shadow-[3px_3px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
            >
              Get Started <ArrowRight size={16} />
            </Link>

            <Link
              href="#features"
              className="flex items-center justify-center bg-white px-5 sm:px-8 py-2.5 sm:py-4 rounded-lg sm:rounded-xl text-sm sm:text-base font-bold border-2 border-black shadow-[3px_3px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
            >
              Learn More
            </Link>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="py-16 sm:py-20 px-4 sm:px-6 bg-white border-y-2 sm:border-y-4 border-black">
          <div className="max-w-6xl mx-auto text-center">

            <h2 className="text-2xl sm:text-4xl font-black mb-3">
              Why LinkVerse
            </h2>

            <p className="text-sm sm:text-base text-gray-600 mb-10 sm:mb-12 font-semibold">
              Everything you need to manage your online presence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8">
              <FeatureCard
                icon={<Zap className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-500" />}
                title="Fast"
                desc="Lightning fast pages with instant loading."
              />
              <FeatureCard
                icon={<Globe className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />}
                title="Custom"
                desc="Create your own identity with a unique link."
              />
              <FeatureCard
                icon={<ShieldCheck className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />}
                title="Control"
                desc="Manage and update your content anytime."
              />
            </div>
          </div>
        </section>

        {/* SHOWCASE */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black mb-4 sm:mb-6">
            One page. Endless possibilities.
          </h2>

          <p className="text-sm sm:text-base text-gray-600 mb-8 sm:mb-10 font-semibold">
            Bring everything together — links, content, and your identity.
          </p>

          <div className="space-y-1">
            <p className="font-bold text-sm sm:text-lg text-black">
              linkverse-dev.vercel.app/u/yourname
            </p>
            <p className="text-xs text-gray-500">
              Your personal link page
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black mb-5 sm:mb-6">
            Start building your page
          </h2>

          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl text-sm sm:text-base font-bold border-2 border-black shadow-[3px_3px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
          >
            Create Your Page <ArrowRight size={16} />
          </Link>
        </section>

      </main>

      <Footer />
    </div>
  );
}