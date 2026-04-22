import React from 'react'
import { Link } from 'react-scroll'
import { FaGithub, FaLinkedin, FaInstagram, FaCode, FaHeart } from 'react-icons/fa'

const Footer = () => {
  const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']
  const socials = [
    { icon: <FaGithub size={18} />, href: 'https://github.com/Priyansh666216', label: 'GitHub' },
    { icon: <FaLinkedin size={18} />, href: 'https://www.linkedin.com/in/priyanshu-shukla-101a5827b', label: 'LinkedIn' },
    { icon: <FaInstagram size={18} />, href: 'https://www.instagram.com/priyanshuu__64', label: 'Instagram' },
  ]

  return (
    <footer className="bg-darker border-t border-purple-500/10 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <FaCode className="text-white text-xs" />
              </div>
              <span className="gradient-text font-bold text-lg">Priyanshu Shukla</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Full Stack Java Developer passionate about building scalable web applications
              with Spring Boot and React.
            </p>
            <div className="flex gap-3 mt-5">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 bg-card border border-purple-500/20 rounded-lg flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-400 transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {links.map((l, i) => (
                <li key={i}>
                  <Link
                    to={l.toLowerCase()}
                    smooth
                    duration={500}
                    offset={-70}
                    className="text-gray-500 text-sm hover:text-purple-400 cursor-pointer transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-purple-500 rounded-full" />
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <div className="space-y-2">
              <p className="text-gray-500 text-sm">priyanshushukla7045@gmail.com</p>
              <p className="text-gray-500 text-sm">+91 9569841558</p>
              <p className="text-gray-500 text-sm">Gorakhpur, U.P, India</p>
              <div className="mt-4">
                <span className="inline-flex items-center gap-1.5 text-xs bg-purple-900/30 text-purple-400 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  B.Tech IT — KIIT University
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-purple-500/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-xs">
            © 2025 Priyanshu Shukla. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs flex items-center gap-1">
            Made with <FaHeart className="text-purple-400 text-xs" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
