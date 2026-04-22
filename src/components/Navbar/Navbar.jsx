import React, { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { FaBars, FaTimes, FaCode } from 'react-icons/fa'

const Navbar = () => {
  const [nav, setNav] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { id: 1, link: 'home', label: 'Home' },
    { id: 2, link: 'about', label: 'About' },
    { id: 3, link: 'skills', label: 'Skills' },
    { id: 4, link: 'projects', label: 'Projects' },
    { id: 5, link: 'contact', label: 'Contact' },
  ]

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-darker/95 backdrop-blur-md shadow-lg shadow-purple-900/20 py-3'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <FaCode className="text-white text-sm" />
          </div>
          <span className="text-white font-bold text-lg">
            <span className="gradient-text">PS</span>
            <span className="text-gray-400 text-sm font-normal ml-1 hidden sm:inline">/ Portfolio</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8">
          {links.map(({ id, link, label }) => (
            <li key={id}>
              <Link
                to={link}
                smooth duration={500}
                offset={-70}
                className="nav-link text-gray-300 hover:text-white cursor-pointer text-sm font-medium transition-colors duration-200"
                activeClass="text-purple-400"
                spy
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hire Me Button */}
        <a
          href="mailto:priyanshushukla7045@gmail.com"
          className="hidden md:flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-5 py-2 rounded-full text-sm font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 hover:scale-105"
        >
          Hire Me
        </a>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setNav(!nav)}
          className="md:hidden text-gray-300 hover:text-white z-50"
        >
          {nav ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {nav && (
        <div className="md:hidden fixed inset-0 bg-darker/98 backdrop-blur-md flex flex-col items-center justify-center z-40">
          <ul className="flex flex-col items-center gap-8">
            {links.map(({ id, link, label }) => (
              <li key={id}>
                <Link
                  to={link}
                  smooth
                  duration={500}
                  offset={-70}
                  onClick={() => setNav(false)}
                  className="text-2xl font-semibold text-gray-300 hover:text-purple-400 cursor-pointer transition-colors duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="mailto:priyanshushukla7045@gmail.com"
                onClick={() => setNav(false)}
                className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-full text-lg font-medium"
              >
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navbar
