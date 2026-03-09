export default function WhyChoose() {
  return (
    <section id="about" className="w-full py-28 bg-white border-t border-gray-100">

      <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <div className="relative overflow-hidden rounded-2xl">

          <img
            src="/interior.jpg"
            className="w-full h-[480px] object-cover"
          />

          {/* subtle overlay */}
          <div className="absolute inset-0 bg-black/10"></div>

        </div>


        {/* Content */}
        <div>

          <p className="text-[12px] tracking-[0.35em] uppercase text-gray-500 mb-6">
            Why Choose Us
          </p>

          <h2 className="text-4xl md:text-5xl font-[Playfair_Display] leading-tight mb-6">
            Trusted Experts in
            <span className="block">Luxury Real Estate</span>
          </h2>

          <p className="text-gray-600 leading-relaxed mb-8 max-w-lg">
            At Nestora, we specialize in connecting buyers with
            exceptional homes in the most desirable locations.
            Our curated listings and experienced advisors ensure
            a seamless and rewarding property journey.
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-6 text-sm text-gray-700">

            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-black rounded-full"></span>
              Premium Listings
            </div>

            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-black rounded-full"></span>
              Verified Properties
            </div>

            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-black rounded-full"></span>
              Expert Agents
            </div>

            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-black rounded-full"></span>
              Seamless Transactions
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}