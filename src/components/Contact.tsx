export default function Cta() {
  return (
    <section id="contact" className="w-full py-24 bg-white">

      <div className="max-w-6xl mx-auto px-10 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>

          <p className="text-[12px] tracking-[0.35em] uppercase text-gray-500 mb-6">
            Contact Us
          </p>

          <h2 className="text-4xl md:text-5xl font-[Playfair_Display] mb-6">
            Schedule a Property Visit
          </h2>

          <p className="text-gray-600 max-w-md">
            Interested in one of our luxury properties? Get in touch
            with our team and we’ll help you find the perfect home.
          </p>

        </div>


        {/* Contact Form */}
        <form className="bg-white p-8 rounded-2xl border border-gray-200 space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none"
          />

          <textarea
            placeholder="Message"
            rows={4}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none"
          ></textarea>

          <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-900 transition">
            Send Inquiry
          </button>

        </form>

      </div>

    </section>
  )
}