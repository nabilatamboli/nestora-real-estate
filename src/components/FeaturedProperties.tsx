export default function FeaturedProperties() {

  const properties = [
    {
      price: "$1,250,000",
      location: "Los Angeles, CA",
      beds: "4 Beds",
      baths: "3 Baths",
      size: "3500 sqft",
      image: "/house1.jpg"
    },
    {
      price: "$980,000",
      location: "Miami, FL",
      beds: "3 Beds",
      baths: "2 Baths",
      size: "2800 sqft",
      image: "/house2.jpg"
    },
    {
      price: "$1,450,000",
      location: "Beverly Hills, CA",
      beds: "5 Beds",
      baths: "4 Baths",
      size: "4200 sqft",
      image: "/house3.jpg"
    },
    {
      price: "$1,100,000",
      location: "New York, NY",
      beds: "4 Beds",
      baths: "3 Baths",
      size: "3100 sqft",
      image: "/house4.jpg"
    },
    {
      price: "$870,000",
      location: "Austin, TX",
      beds: "3 Beds",
      baths: "2 Baths",
      size: "2500 sqft",
      image: "/house5.jpg"
    },
    {
      price: "$1,320,000",
      location: "San Diego, CA",
      beds: "4 Beds",
      baths: "3 Baths",
      size: "3600 sqft",
      image: "/house6.jpg"
    }
  ]

  return (
    <section id="properties" className="w-full py-28 bg-white">
      <div className="max-w-7xl mx-auto px-10">

        {/* Section Header */}
        <div className="flex justify-between items-end mb-14    ">

          <div>
            <p className="text-[12px] tracking-[0.35em] uppercase text-gray-500">
              Featured Listings
            </p>

            <h2 className="text-4xl md:text-5xl font-[Playfair_Display] mt-3">
              Discover Our Premium Properties
            </h2>
          </div>

          <button className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-100 transition">
            View All
          </button>

        </div>

        {/* Property Grid */}
        <div className="grid md:grid-cols-3 gap-10">

          {properties.map((property, index) => (
            <div
              key={index}
              className="group rounded-2xl overflow-hidden bg-white border border-gray-200 hover:shadow-xl transition duration-300"
            >

              {/* Image */}
              <div className="relative overflow-hidden">

                <img
                  src={property.image}
                  className="h-72 w-full object-cover group-hover:scale-105 transition duration-700"
                />

                {/* Price Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg text-sm font-semibold shadow">
                  {property.price}
                </div>

              </div>

              {/* Property Info */}
              <div className="p-6">

                <p className="text-gray-600 text-sm mb-2">
                  {property.location}
                </p>

                <div className="flex gap-6 text-sm text-gray-500 mt-3">

                  <span>{property.beds}</span>
                  <span>{property.baths}</span>
                  <span>{property.size}</span>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}