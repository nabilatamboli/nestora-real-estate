export default function Footer() {
  return (
    <>
      {/* Footer */}
      <footer className="w-full bg-[#1c1c1c] text-gray-300">

        <div className="max-w-7xl mx-auto px-10 py-20 grid md:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <h3 className="text-white text-2xl font-[Playfair_Display] mb-4">
              Nestora
            </h3>

            <p className="text-sm leading-relaxed text-gray-400">
              Discover exceptional properties and experience
              luxury real estate with Nestora.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white mb-4 font-semibold">
              Navigation
            </h4>

            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer transition">Home</li>
              <li className="hover:text-white cursor-pointer transition">Properties</li>
              <li className="hover:text-white cursor-pointer transition">Locations</li>
              <li className="hover:text-white cursor-pointer transition">About</li>
              <li className="hover:text-white cursor-pointer transition">Contact</li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-white mb-4 font-semibold">
              Locations
            </h4>

            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer transition">Los Angeles</li>
              <li className="hover:text-white cursor-pointer transition">Miami</li>
              <li className="hover:text-white cursor-pointer transition">New York</li>
              <li className="hover:text-white cursor-pointer transition">Austin</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white mb-4 font-semibold">
              Contact
            </h4>

            <ul className="space-y-2 text-sm text-gray-400">
              <li>info@nestora.com</li>
              <li>+1 (213) 456-7890</li>
              <li>Beverly Hills, CA</li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 text-center text-sm py-6 text-gray-400">
          © {new Date().getFullYear()} Nestora. All rights reserved.
        </div>

      </footer>
    </>
  )
}