import React, { useState } from 'react'
import { FaGithub, FaExternalLinkAlt, FaPlus, FaCode, FaLock } from 'react-icons/fa'

// ============================================================
// HOW TO ADD YOUR PROJECT — EASY GUIDE
// ============================================================
// 1. Copy one object from the PROJECTS array below
// 2. Paste it at the end of the array (before the closing bracket ])
// 3. Fill in your project details:
//    - title: "Your Project Name"
//    - desc: "2-3 line description of what the project does"
//    - tech: ["Technology1", "Technology2", "Technology3"]
//    - github: "https://github.com/your-username/your-repo"
//    - live: "https://your-live-site.com"  (or "" if no live link)
//    - category: "Full Stack" or "Backend" or "Frontend"
//    - status: "Live" or "In Progress" or "Completed"
//    - color: Any CSS gradient like "from-purple-600 to-blue-600"
// ============================================================

const PROJECTS = [
  {
    id: 1,
    title: 'Student Management System',
    desc: 'A complete full-stack web application to manage student records with CRUD operations, search functionality, and real-time data from MySQL database.',
    tech: ['Spring Boot', 'React.js', 'MySQL', 'JPA/Hibernate', 'Bootstrap', 'REST API'],
    github: 'https://github.com/Priyansh666216',
    live: '',
    category: 'Full Stack',
    status: 'Completed',
    color: 'from-purple-600 to-indigo-600',
  },
  // ──────────────────────────────────────────────
  // ADD YOUR NEXT PROJECT HERE 👇
  // Just copy the block above and fill in your details
  // ──────────────────────────────────────────────
]

const PLACEHOLDER = {
  title: 'Your Project Here',
  desc: 'Add your project details in the PROJECTS array inside Projects.jsx file. It\'s easy — just fill in the title, description, technologies used, and GitHub link!',
  tech: ['Your Tech', 'Stack Here'],
  github: '',
  live: '',
  category: 'Full Stack',
  status: 'Add Yours',
  isPlaceholder: true,
  color: 'from-gray-700 to-gray-600',
}

const ALL_PROJECTS = [...PROJECTS, PLACEHOLDER]

const CATEGORIES = ['All', 'Full Stack', 'Backend', 'Frontend']

const ProjectCard = ({ project }) => (
  <div className={`bg-card border ${project.isPlaceholder ? 'border-dashed border-purple-500/30' : 'border-purple-500/10'} rounded-2xl overflow-hidden card-hover group`}>
    {/* Card Header */}
    <div className={`h-2 bg-gradient-to-r ${project.color}`} />
    <div className="p-6">
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              project.status === 'Live' ? 'bg-green-900/40 text-green-400' :
              project.status === 'Completed' ? 'bg-blue-900/40 text-blue-400' :
              project.status === 'Add Yours' ? 'bg-purple-900/40 text-purple-400' :
              'bg-yellow-900/40 text-yellow-400'
            }`}>
              {project.status === 'Live' && <span className="inline-block w-1.5 h-1.5 bg-green-400 rounded-full mr-1 animate-pulse" />}
              {project.status}
            </span>
            <span className="text-xs text-gray-500 bg-gray-800/50 px-2 py-0.5 rounded-full">{project.category}</span>
          </div>
          <h3 className="text-white font-bold text-lg group-hover:text-purple-300 transition-colors duration-300">
            {project.title}
          </h3>
        </div>
        {project.isPlaceholder
          ? <FaPlus className="text-purple-500/40 text-xl flex-shrink-0" />
          : <FaCode className="text-purple-400/40 text-xl flex-shrink-0" />
        }
      </div>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed mb-5">
        {project.desc}
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((t, i) => (
          <span key={i} className="text-xs bg-purple-900/20 border border-purple-500/20 text-purple-300 px-2.5 py-1 rounded-full">
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      {!project.isPlaceholder ? (
        <div className="flex gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gray-800/60 hover:bg-purple-900/40 text-gray-300 hover:text-white px-4 py-2 rounded-lg text-xs font-medium transition-all duration-300"
            >
              <FaGithub size={13} />
              Code
            </a>
          )}
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-lg text-xs font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
            >
              <FaExternalLinkAlt size={11} />
              Live Demo
            </a>
          ) : (
            <span className="flex items-center gap-2 bg-gray-800/30 text-gray-500 px-4 py-2 rounded-lg text-xs">
              <FaLock size={11} />
              Local Project
            </span>
          )}
        </div>
      ) : (
        <div className="text-xs text-gray-600 border border-dashed border-gray-700 rounded-lg px-4 py-3 text-center">
          Open <code className="text-purple-400">src/components/Projects/Projects.jsx</code><br />
          and add your project to the PROJECTS array
        </div>
      )}
    </div>
  </div>
)

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? ALL_PROJECTS
    : [...PROJECTS.filter(p => p.category === activeCategory), PLACEHOLDER]

  return (
    <section id="projects" name="projects" className="py-24 bg-darker relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-64 h-64 bg-purple-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-2">My Work</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 text-sm mt-4 max-w-md mx-auto">
            Projects I've built using Java, Spring Boot, React and other technologies
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-purple-500/30'
                  : 'bg-card border border-purple-500/20 text-gray-400 hover:text-white hover:border-purple-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-14">
          <p className="text-gray-500 text-sm mb-4">Want to see more of my work?</p>
          <a
            href="https://github.com/Priyansh666216"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-card border border-purple-500/30 text-purple-300 hover:text-white hover:border-purple-400 px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:bg-purple-900/30"
          >
            <FaGithub size={16} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
