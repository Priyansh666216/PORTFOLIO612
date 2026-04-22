import React from 'react'
import { FaGraduationCap, FaMapMarkerAlt, FaEnvelope, FaPhone, FaCode, FaLaptopCode } from 'react-icons/fa'
import { SiSpringboot, SiReact } from 'react-icons/si'

const About = () => {
  const info = [
    { icon: <FaGraduationCap className="text-purple-400" />, label: 'University', value: 'KIIT University, Bhubaneswar' },
    { icon: <FaCode className="text-purple-400" />, label: 'Branch', value: 'Information Technology' },
    { icon: <FaLaptopCode className="text-purple-400" />, label: 'Roll Number', value: '2306212' },
    { icon: <FaMapMarkerAlt className="text-purple-400" />, label: 'Location', value: 'Gorakhpur, Uttar Pradesh' },
    { icon: <FaEnvelope className="text-purple-400" />, label: 'Email', value: 'priyanshushukla7045@gmail.com' },
    { icon: <FaPhone className="text-purple-400" />, label: 'Phone', value: '+91 9569841558' },
  ]

  return (
    <section id="about" name="about" className="py-24 bg-darker relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-2">Get To Know</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Description */}
          <div className="space-y-6">
            <div className="bg-card border border-purple-500/10 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-purple-900/50 rounded-lg flex items-center justify-center">
                  <SiReact className="text-purple-400" size={16} />
                </span>
                Who Am I?
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm mb-4">
                I'm <span className="text-purple-300 font-semibold">Priyanshu Shukla</span>, a dedicated
                Full Stack Java Developer and B.Tech Information Technology student at KIIT University.
                I am passionate about building end-to-end web applications that are fast, reliable and user-friendly.
              </p>
              <p className="text-gray-400 leading-relaxed text-sm mb-4">
                With strong expertise in <span className="text-purple-300 font-semibold">Spring Boot</span> for
                backend development and <span className="text-purple-300 font-semibold">React.js</span> for
                frontend, I enjoy crafting full-stack solutions that solve real-world problems. I believe in
                writing clean, scalable, and maintainable code.
              </p>
              <p className="text-gray-400 leading-relaxed text-sm">
                When I'm not coding, I'm constantly learning new technologies and contributing to projects
                that make an impact. I'm always open to exciting opportunities and collaborations!
              </p>
            </div>

            {/* What I Do Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-purple-500/10 rounded-xl p-5 card-hover">
                <SiSpringboot className="text-purple-400 text-2xl mb-3" />
                <h4 className="text-white font-semibold text-sm mb-1">Backend Dev</h4>
                <p className="text-gray-500 text-xs">Spring Boot, REST APIs, JPA, MySQL</p>
              </div>
              <div className="bg-card border border-purple-500/10 rounded-xl p-5 card-hover">
                <SiReact className="text-purple-400 text-2xl mb-3" />
                <h4 className="text-white font-semibold text-sm mb-1">Frontend Dev</h4>
                <p className="text-gray-500 text-xs">React, HTML, CSS, JavaScript, Bootstrap</p>
              </div>
            </div>
          </div>

          {/* Right — Info Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white mb-6">Personal Information</h3>
            {info.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 bg-card border border-purple-500/10 rounded-xl px-5 py-4 card-hover group"
              >
                <div className="w-9 h-9 bg-purple-900/40 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-purple-800/50 transition-colors duration-300">
                  {item.icon}
                </div>
                <div className="overflow-hidden">
                  <p className="text-gray-500 text-xs">{item.label}</p>
                  <p className="text-gray-200 text-sm font-medium truncate">{item.value}</p>
                </div>
              </div>
            ))}

            {/* CTA */}
            <a
              href="mailto:priyanshushukla7045@gmail.com"
              className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 hover:scale-105 mt-2"
            >
              <FaEnvelope size={14} />
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
