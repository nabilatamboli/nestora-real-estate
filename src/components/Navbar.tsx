export default function Navbar() {
  return (
    <header className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-3">

        {/* Logo */}
        <a href="#home">
          <img src="/nestora-logo.svg" className="h-12 w-auto" alt="Nestora logo" />
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-gray-600 font-medium">

          <a href="#home" className="relative group cursor-pointer">
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a href="#properties" className="relative group cursor-pointer">
            Properties
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a href="#locations" className="relative group cursor-pointer">
            Locations
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a href="#about" className="relative group cursor-pointer">
            About
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a href="#contact" className="relative group cursor-pointer">
            Contact
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full"></span>
          </a>

        </nav>

        {/* CTA */}
        <a href="#contact">
          <button className="px-6 py-2 rounded-lg bg-black text-white hover:bg-gray-900 hover:scale-[1.03] transition-all duration-300">
            Book Visit
          </button>
        </a>

      </div>
    </header>
  )
}