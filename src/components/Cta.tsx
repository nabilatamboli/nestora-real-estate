export default function Cta() {
  return (
    <>
      {/* CTA Section */}
      <section className="relative w-full py-30 flex items-center justify-center overflow-hidden">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/cta-house.jpg')" }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55"></div>

        {/* Content */}
        <div className="relative max-w-4xl mx-auto px-10 text-center text-white">

          <p className="text-[12px] tracking-[0.35em] uppercase text-gray-300 mb-6">
            Start Your Journey
          </p>

          <h2 className="text-4xl md:text-5xl font-[Playfair_Display] leading-tight mb-6">
            Find Your Dream Home With Nestora
          </h2>

          <p className="text-gray-200 max-w-2xl mx-auto mb-10">
            Explore our curated collection of premium properties and
            discover homes designed for luxury living in the most
            desirable locations.
          </p>

          <div className="flex justify-center gap-4">

            <button  className="px-8 py-3 bg-white text-black rounded-lg hover:bg-gray-200 transition duration-300">
              <a href="#properties" >Explore Properties</a>
            </button>

            <button className="px-8 py-3 border border-white rounded-lg hover:bg-white hover:text-black transition duration-300">
              <a href="#contact" >Contact Us</a>
            </button>

          </div>

        </div>

      </section>

    </>
  )
}