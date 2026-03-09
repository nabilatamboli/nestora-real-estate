export default function Locations() {

  const locations = [
    { name: "Los Angeles", image: "/loc1.jpg", properties: "120 Properties" },
    { name: "Miami", image: "/loc2.jpg", properties: "86 Properties" },
    { name: "New York", image: "/loc3.jpg", properties: "150 Properties" },
    { name: "Austin", image: "/loc4.jpg", properties: "64 Properties" },
    { name: "San Diego", image: "/loc5.jpg", properties: "92 Properties" },
    { name: "Chicago", image: "/loc6.jpg", properties: "70 Properties" }
  ]

  return (
    <section id="locations" className="w-full py-20 bg-[#faf9f6] ">

      <div className="max-w-7xl mx-auto px-10">

        {/* Section Header */}
        <div className="mb-14">

          <p className="text-[12px] tracking-[0.35em] uppercase text-gray-500">
            Explore Locations
          </p>

          <h2 className="text-4xl md:text-5xl font-[Playfair_Display] mt-3">
            Find Properties By Location
          </h2>

        </div>


        {/* Locations Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {locations.map((loc, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >

              {/* Image */}
              <img
                src={loc.image}
                className="h-72 w-full object-cover group-hover:scale-105 transition duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>

              {/* Text */}
              <div className="absolute bottom-6 left-6 text-white">

                <h3 className="text-2xl font-semibold">
                  {loc.name}
                </h3>

                <p className="text-sm opacity-90">
                  {loc.properties}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}