export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FF] px-4 sm:px-6 py-10 sm:py-16">

      <div className="max-w-3xl mx-auto bg-white border-2 sm:border-4 border-black rounded-2xl p-6 sm:p-10 shadow-[6px_6px_0px_0px_black]">

        {/* Heading */}
        <h1 className="text-2xl sm:text-4xl font-black text-black italic mb-3">
          Terms of Use
        </h1>

        <p className="text-xs sm:text-sm text-gray-600 font-medium mb-8">
          Please follow these rules while using LinkVerse.
        </p>

        {/* CONTENT */}
        <div className="space-y-7 text-sm sm:text-base text-gray-800 leading-relaxed">

          {/* Rule 1 */}
          <section className="border-b border-black/20 pb-5">
            <h2 className="text-base sm:text-lg font-black text-black mb-2">
              1. Authentic Use
            </h2>
            <p>
              You must provide accurate information and avoid impersonating others.
              LinkVerse is designed for genuine users.
            </p>
          </section>

          {/* Rule 2 */}
          <section className="border-b border-black/20 pb-5">
            <h2 className="text-base sm:text-lg font-black text-black mb-2">
              2. Content Guidelines
            </h2>
            <p>
              Do not share harmful, illegal, or misleading links. Any violation
              may result in account suspension.
            </p>
          </section>

          {/* Rule 3 */}
          <section>
            <h2 className="text-base sm:text-lg font-black text-black mb-2">
              3. Responsibility
            </h2>
            <p className="text-black font-medium">
              You are responsible for the content you share.
            </p>
            <p className="mt-2 text-gray-700">
              LinkVerse provides the platform, but the links and content are fully managed by you.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}