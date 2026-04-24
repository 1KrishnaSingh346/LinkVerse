export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FF] px-4 sm:px-6 py-10 sm:py-16">

      <div className="max-w-3xl mx-auto bg-white border-2 sm:border-4 border-black rounded-2xl p-6 sm:p-10 shadow-[6px_6px_0px_0px_black]">

        {/* Heading */}
        <h1 className="text-2xl sm:text-4xl text-black font-black italic mb-3">
          Privacy Policy
        </h1>

        <p className="text-xs sm:text-sm text-gray-600 font-medium mb-8">
          Your privacy matters. Here’s how we handle your data.
        </p>

        {/* CONTENT */}
        <div className="space-y-7 text-sm sm:text-base text-gray-800 leading-relaxed">

          {/* Section 1 */}
          <section className="border-b border-black/20 pb-5">
            <h2 className="text-base sm:text-lg font-bold mb-2">
              1. What data we collect
            </h2>
            <p>
              We only collect the information necessary to provide our service,
              such as your name, email address, and the links you choose to share.
            </p>
          </section>

          {/* Section 2 */}
          <section className="border-b border-black/20 pb-5">
            <h2 className="text-base sm:text-lg font-bold mb-2">
              2. Cookies
            </h2>
            <p>
              We use essential cookies to keep you logged in and ensure the app works properly.
              We do not use unnecessary tracking cookies.
            </p>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-base sm:text-lg font-bold mb-2">
              3. Your data
            </h2>

            <p className="font-semibold text-black">
              We do not sell your data. Ever.
            </p>

            <p className="mt-2 text-gray-700">
              Your data belongs to you. We do not share it with third parties.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}