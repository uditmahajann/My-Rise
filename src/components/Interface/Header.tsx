import React, { useState } from "react"
import { Menu, X, ArrowRight } from "lucide-react"

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="w-full z-50 fixed top-0 left-0">
      {/* Promotion Banner */}
      <div className="bg-linear-to-r from-primaryred to-flame text-white text-sm sm:text-base py-2.5 px-6 min-[540px]:px-8 sm:px-12 lg:px-16 mx-auto text-center font-inter">
        <div className="flex flex-wrap justify-center items-center gap-2 text-center">
          <div className="flex items-center gap-2 shrink-0">
            {/* Dot + Next Event */}
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-80" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400" />
            </span>
            <strong>Next Event:</strong>
          </div>
          <div>
            RISE x Bombay on Foot Marathon – July 7, 2025, Mumbai.{" "}
            <a
              href="#race"
              className="underline font-semibold hover:text-black transition inline-flex items-center gap-1 ml-1"
            >
              Register Now <ArrowRight size={20} />
            </a>
          </div>
        </div>

      </div>


      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 shadow-sm px-6 min-[540px]:px-8 sm:px-12 lg:px-16 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img
            src="/Images/RiseLogo.jpg"
            alt="RISE Logo"
            className="h-10 w-auto object-contain"
          />
          <span className="sr-only">RISE</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-6 text-slate-700 font-semibold font-manrope">
          <li><a href="#about" className="hover:text-secondaryorange transition">About</a></li>
          <li><a href="#race" className="hover:text-secondaryorange transition">Race</a></li>
          <li><a href="#events" className="hover:text-secondaryorange transition">Events</a></li>
          <li><a href="#features" className="hover:text-secondaryorange transition">Features</a></li>
          <li><a href="#community" className="hover:text-secondaryorange transition">Community</a></li>
        </ul>

        {/* CTA */}
        <a
          href="#download"
          className="hidden md:inline-block bg-secondaryorange text-white px-5 py-3 rounded-full text-sm font-semibold hover:bg-primaryorange transition font-manrope"
        >
          Get Started
        </a>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-slate-800 focus:outline-none cursor-pointer"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-200 px-6 min-[540px]:px-8 sm:px-12 lg:px-16 py-6 flex flex-col gap-4 text-slate-700 font-semibold font-manrope shadow-md z-50">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#race" onClick={() => setMenuOpen(false)}>Race</a>
          <a href="#events" onClick={() => setMenuOpen(false)}>Events</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#community" onClick={() => setMenuOpen(false)}>Community</a>
          <a
            href="#download"
            onClick={() => setMenuOpen(false)}
            className="bg-secondaryorange text-white px-4 py-2 rounded-full text-sm font-semibold text-center hover:bg-primaryorange transition font-manrope"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  )
}

export default Header