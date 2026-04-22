import React, { useState } from 'react'
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaGithub, FaLinkedin, FaInstagram, FaPaperPlane
} from 'react-icons/fa'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailtoLink = `mailto:priyanshushukla7045@gmail.com?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    window.open(mailtoLink, '_blank')
    setStatus('opening')
    setTimeout(() => setStatus(''), 3000)
  }

  const contactInfo = [
    { icon: <FaEnvelope className="text-purple-400" />, label: 'Email', value: 'priyanshushukla7045@gmail.com', href: 'mailto:priyanshushukla7045@gmail.com' },
    { icon: <FaPhone className="text-purple-400" />, label: 'Phone', value: '+91 9569841558', href: 'tel:+919569841558' },
    { icon: <FaMapMarkerAlt className="text-purple-400" />, label: 'Location', value: 'Gorakhpur, Uttar Pradesh, India', href: null },
  ]

  const socials = [
    { icon: <FaGithub size={18} />, href: 'https://github.com/Priyansh666216', label: 'GitHub', color: 'hover:text-white' },
    { icon: <FaLinkedin size={18} />, href: 'https://www.linkedin.com/in/priyanshu-shukla-101a5827b', label: 'LinkedIn', color: 'hover:text-blue-400' },
    { icon: <FaInstagram size={18} />, href: 'https://www.instagram.com/priyanshuu__64', label: 'Instagram', color: 'hover:text-pink-400' },
  ]

  return (
    <section id="contact" name="contact" className="py-24 bg-dark relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-2">Reach Out</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 text-sm mt-4 max-w-md mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left — Contact Info */}
          <div className="space-y-6">
            <div className="bg-card border border-purple-500/10 rounded-2xl p-8">
              <h3 className="text-white font-bold text-lg mb-6">Contact Information</h3>
              <div className="space-y-5">
                {contactInfo.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 bg-purple-900/40 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-purple-800/50 transition-colors duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-gray-200 text-sm hover:text-purple-400 transition-colors duration-200">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-gray-200 text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-purple-500/10">
                <p className="text-gray-500 text-sm mb-4">Connect with me</p>
                <div className="flex gap-3">
                  {socials.map((s, i) => (
                    <a
                      key={i}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className={`w-10 h-10 bg-gray-800/50 border border-purple-500/20 rounded-xl flex items-center justify-center text-gray-400 ${s.color} hover:border-purple-400 transition-all duration-300 hover:scale-110`}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Availability card */}
            <div className="bg-gradient-to-br from-purple-900/40 to-indigo-900/40 border border-purple-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 font-semibold text-sm">Available for Opportunities</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                I'm currently open to <span className="text-purple-300">internships</span>,
                {' '}<span className="text-purple-300">freelance projects</span>, and
                {' '}<span className="text-purple-300">full-time opportunities</span>.
                Let's build something amazing together!
              </p>
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="bg-card border border-purple-500/10 rounded-2xl p-8">
            <h3 className="text-white font-bold text-lg mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-xs font-medium mb-2 block">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Rahul Sharma"
                    className="w-full bg-darker border border-purple-500/20 text-gray-200 placeholder-gray-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 transition-colors duration-300"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium mb-2 block">Your Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="rahul@email.com"
                    className="w-full bg-darker border border-purple-500/20 text-gray-200 placeholder-gray-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 transition-colors duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-xs font-medium mb-2 block">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project Inquiry / Job Opportunity"
                  className="w-full bg-darker border border-purple-500/20 text-gray-200 placeholder-gray-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 transition-colors duration-300"
                />
              </div>

              <div>
                <label className="text-gray-400 text-xs font-medium mb-2 block">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full bg-darker border border-purple-500/20 text-gray-200 placeholder-gray-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 transition-colors duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105"
              >
                <FaPaperPlane size={13} />
                {status === 'opening' ? 'Opening Email Client...' : 'Send Message'}
              </button>

              <p className="text-gray-600 text-xs text-center">
                This will open your email client with the message pre-filled
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
