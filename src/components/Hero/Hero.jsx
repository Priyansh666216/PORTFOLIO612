import React, { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import {
  FaGithub, FaLinkedin, FaInstagram,
  FaDownload, FaArrowDown, FaJava
} from 'react-icons/fa'
import { SiSpringboot, SiReact, SiMysql } from 'react-icons/si'

const ROLES = [
  'Full Stack Java Developer',
  'Spring Boot Developer',
  'React JS Developer',
  'Problem Solver',
]

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const current = ROLES[roleIndex]
    if (typing) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), 1800)
        return () => clearTimeout(t)
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
        return () => clearTimeout(t)
      } else {
        setRoleIndex((roleIndex + 1) % ROLES.length)
        setTyping(true)
      }
    }
  }, [displayed, typing, roleIndex])

  const socials = [
    { icon: <FaGithub size={20} />, href: 'https://github.com/Priyansh666216', label: 'GitHub' },
    { icon: <FaLinkedin size={20} />, href: 'https://www.linkedin.com/in/priyanshu-shukla-101a5827b', label: 'LinkedIn' },
    { icon: <FaInstagram size={20} />, href: 'https://www.instagram.com/priyanshuu__64', label: 'Instagram' },
  ]

  const techBadges = [
    { icon: <FaJava size={16} />, label: 'Java' },
    { icon: <SiSpringboot size={16} />, label: 'Spring Boot' },
    { icon: <SiReact size={16} />, label: 'React' },
    { icon: <SiMysql size={16} />, label: 'MySQL' },
  ]

  return (
    <section
      id="home"
      name="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark bg-grid"
    >
      {/* Purple orbs background */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-700/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-800/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">

        {/* Left — Text */}
        <div className="flex-1 text-center lg:text-left fade-in-up">
          {/* Greeting badge */}
          <div className="inline-flex items-center gap-2 bg-purple-900/40 border border-purple-500/30 px-4 py-2 rounded-full text-sm text-purple-300 mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Available for Work
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            Hi, I'm{' '}
            <span className="gradient-text">Priyanshu</span>
            <br />
            <span className="gradient-text">Shukla</span>
          </h1>

          {/* Typewriter */}
          <div className="text-xl sm:text-2xl font-semibold text-purple-300 mb-6 h-8">
            {displayed}
            <span className="blink text-purple-400 ml-0.5">|</span>
          </div>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
            A passionate Full Stack Java Developer from{' '}
            <span className="text-purple-400 font-medium">KIIT University</span>, building
            robust web applications with Spring Boot and React. I turn complex problems
            into clean, scalable solutions.
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8">
            {techBadges.map((t, i) => (
              <span key={i} className="flex items-center gap-1.5 bg-card border border-purple-500/20 text-purple-300 px-3 py-1.5 rounded-full text-xs font-medium">
                {t.icon} {t.label}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
            <Link
              to="projects"
              smooth
              duration={500}
              offset={-70}
              className="cursor-pointer bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-full font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105 text-center"
            >
              View My Work
            </Link>
            <a
              href="/c:\Users\KIIT0001\Downloads\Priyanshu_shukla-resume1.pdf"
              download
              className="flex items-center justify-center gap-2 border border-purple-500/50 text-purple-300 hover:text-white hover:border-purple-400 px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:bg-purple-900/30"
            >
              <FaDownload size={13} />
              Download CV
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 justify-center lg:justify-start">
            {socials.map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-10 h-10 bg-card border border-purple-500/20 rounded-full flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-400 transition-all duration-300 hover:scale-110"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Right — Avatar */}
        <div className="flex-shrink-0 flex flex-col items-center gap-6">
          {/* Avatar circle */}
          <div className="relative">
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-primary via-secondary to-pink-500 p-1 animate-float">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                {/* 
                  ===== HOW TO ADD YOUR PHOTO =====
                  1. Save your photo as "profile.jpg" inside the "public" folder
                  2. Replace the div below with:
                  <img src="/profile.jpg" alt="Priyanshu Shukla" className="w-full h-full object-cover rounded-full" />
                */}
                <div className="text-center">
                  <div className="text-7xl font-bold gradient-text">PS</div>
                  <div className="text-gray-500 text-xs mt-2">Add photo in<br/>public/profile.jpg</div>
                </div>
              </div>
            </div>
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 blur-xl -z-10" />
          </div>

          {/* Stats */}
          <div className="flex gap-6">
            {[
              { value: '1+', label: 'Years Coding' },
              { value: '5+', label: 'Projects' },
              { value: '10+', label: 'Technologies' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-bold gradient-text">{s.value}</div>
                <div className="text-gray-500 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <Link
        to="about"
        smooth
        duration={500}
        offset={-70}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer text-gray-500 hover:text-purple-400 transition-colors duration-300 animate-bounce"
      >
        <FaArrowDown size={18} />
      </Link>
    </section>
  )
}

export default Hero
