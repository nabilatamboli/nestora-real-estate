export default function Testimonials() {

  const testimonials = [
    {
      name: "Sarah Mitchell",
      text: "Nestora helped us find our dream home in Los Angeles. The experience was seamless, professional, and truly enjoyable from start to finish."
    },
    {
      name: "David Carter",
      text: "Their curated listings and expert guidance made the home-buying process incredibly smooth. I highly recommend Nestora."
    },
    {
      name: "Emily Rodriguez",
      text: "From the first consultation to closing the deal, Nestora provided exceptional service and helped us secure a beautiful property."
    }
  ]

  return (
    <section className="w-full py-28 bg-[#faf9f6]">

      <div className="max-w-6xl mx-auto px-10 text-center">

        {/* Section Heading */}
        <p className="text-[12px] tracking-[0.35em] uppercase text-gray-500 mb-4">
          Testimonials
        </p>

        <h2 className="text-4xl md:text-5xl font-[Playfair_Display] mb-16">
          What Our Clients Say
        </h2>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-10">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl border border-gray-200"
            >

              {/* Stars */}
              <div className="text-yellow-500 mb-4 text-lg">
                ★★★★★
              </div>

              {/* Text */}
              <p className="text-gray-600 leading-relaxed mb-6">
                "{item.text}"
              </p>

              {/* Name */}
              <p className="font-semibold text-gray-900">
                — {item.name}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}