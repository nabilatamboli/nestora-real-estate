export default function Hero() {
  return (
    <section id="home" className="relative w-full min-h-[90vh] flex bg-[#faf9f6] overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-right"
        style={{ backgroundImage: "url('/hero-house.jpg')" }}
      />

      {/* Fade effect across hero */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#f8f7f4] via-[#f8f7f4]/80 to-transparent"></div>

      {/* Content Wrapper */}
      <div className="relative max-w-7xl mx-auto w-full flex items-center px-12">

        {/* LEFT CONTENT */}
        <div className="w-1/2">

          <p className="text-sm tracking-widest text-gray-500 uppercase mb-2">
            Premium Real Estate
          </p>

          <h1 className="text-7xl leading-tight font-[Playfair_Display] text-gray-900">
            Find Your
            <span className="block">Dream Home</span>
          </h1>

          <p className="mt-3 text-gray-600 text-lg max-w-lg">
            Discover exceptional properties in the most desirable locations.
            Nestora connects you with homes designed for comfort,
            elegance, and long-term value.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">
            <button className="px-7 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
              Explore Properties
            </button>

            <button className="px-7 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
              Book Visit
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-10 mt-7">
            <div>
              <h3 className="text-3xl font-semibold">500+</h3>
              <p className="text-gray-500 text-sm">Properties Listed</p>
            </div>

            <div>
              <h3 className="text-3xl font-semibold">120+</h3>
              <p className="text-gray-500 text-sm">Happy Clients</p>
            </div>

            <div>
              <h3 className="text-3xl font-semibold">25+</h3>
              <p className="text-gray-500 text-sm">Cities Covered</p>
            </div>
          </div>

        </div>

        {/* Empty right side to keep layout */}
        <div className="w-1/2 relative">

          {/* Floating Property Card */}
          <div className="absolute bottom-corner-5 right-5 bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-xl">
            <p className="text-sm text-gray-500">Featured Property</p>
            <h4 className="font-semibold text-lg">$1,250,000</h4>
            <p className="text-sm text-gray-600">Los Angeles, CA</p>
          </div>

        </div>

      </div>
    </section>
  )
}