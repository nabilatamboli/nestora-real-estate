export default function FeaturedProperty() {
  return (
    <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/featured-house.jpg')" }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative text-center text-white max-w-3xl px-6">

        <p className="text-[12px] tracking-[0.35em] uppercase mb-6 opacity-80">
          Featured Property
        </p>

        <h2 className="text-5xl md:text-6xl font-[Playfair_Display] leading-tight mb-6">
          Luxury Villa in Beverly Hills
        </h2>

        <p className="text-lg opacity-90 mb-6">
          A stunning architectural masterpiece offering panoramic city
          views, modern interiors, and exceptional luxury living.
        </p>

        <h3 className="text-3xl font-semibold mb-8">
          $4,200,000
        </h3>

        <button className="px-8 py-3 bg-white text-black rounded-lg hover:bg-gray-200 transition">
          View Property
        </button>

      </div>

    </section>
  )
}