import React, { useState } from 'react'
import {
  FaJava, FaReact, FaHtml5, FaCss3Alt,
  FaGitAlt, FaGithub, FaDatabase
} from 'react-icons/fa'
import {
  SiSpringboot, SiHibernate, SiMysql,
  SiJavascript, SiBootstrap, SiTailwindcss,
  SiPostman, SiIntellijidea, SiApachemaven, SiJsonwebtokens
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const CATEGORIES = ['All', 'Backend', 'Frontend', 'Database', 'Tools']

const SKILLS = [
  // Backend
  { name: 'Java', icon: <FaJava />, level: 85, color: '#f89820', category: 'Backend', desc: 'Core Java, OOP, Collections, Multithreading' },
  { name: 'Spring Boot', icon: <SiSpringboot />, level: 80, color: '#6db33f', category: 'Backend', desc: 'REST APIs, Auto-configuration, Embedded Tomcat' },
  { name: 'Spring MVC', icon: <SiSpringboot />, level: 75, color: '#6db33f', category: 'Backend', desc: 'MVC Pattern, Controllers, Request Mapping' },
  { name: 'Spring Data JPA', icon: <SiHibernate />, level: 78, color: '#59666c', category: 'Backend', desc: 'ORM, Repository Pattern, JPQL' },
  { name: 'Hibernate', icon: <SiHibernate />, level: 75, color: '#59666c', category: 'Backend', desc: 'Entity Mapping, Relationships, Transactions' },
  { name: 'REST API', icon: <SiJsonwebtokens />, level: 82, color: '#ff6b6b', category: 'Backend', desc: 'CRUD, HTTP Methods, JSON, Status Codes' },
  { name: 'Maven', icon: <SiApachemaven />, level: 70, color: '#c71a36', category: 'Backend', desc: 'Dependency Management, Build Lifecycle' },
  // Frontend
  { name: 'HTML5', icon: <FaHtml5 />, level: 90, color: '#e34c26', category: 'Frontend', desc: 'Semantic HTML, Forms, Accessibility' },
  { name: 'CSS3', icon: <FaCss3Alt />, level: 85, color: '#1572b6', category: 'Frontend', desc: 'Flexbox, Grid, Animations, Responsive Design' },
  { name: 'JavaScript', icon: <SiJavascript />, level: 78, color: '#f7df1e', category: 'Frontend', desc: 'ES6+, DOM, Fetch API, Async/Await' },
  { name: 'React.js', icon: <FaReact />, level: 75, color: '#61dafb', category: 'Frontend', desc: 'Hooks, Components, State Management, Axios' },
  { name: 'Bootstrap', icon: <SiBootstrap />, level: 82, color: '#563d7c', category: 'Frontend', desc: 'Responsive Grid, Components, Utilities' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 70, color: '#38bdf8', category: 'Frontend', desc: 'Utility-First CSS, Custom Themes' },
  // Database
  { name: 'MySQL', icon: <SiMysql />, level: 80, color: '#4479a1', category: 'Database', desc: 'DDL, DML, Joins, Indexes, Stored Procedures' },
  { name: 'JDBC', icon: <FaDatabase />, level: 72, color: '#336791', category: 'Database', desc: 'Database Connectivity, PreparedStatement' },
  // Tools
  { name: 'Git', icon: <FaGitAlt />, level: 78, color: '#f1502f', category: 'Tools', desc: 'Version Control, Branching, Merging' },
  { name: 'GitHub', icon: <FaGithub />, level: 80, color: '#fff', category: 'Tools', desc: 'Remote Repos, Pull Requests, Collaboration' },
  { name: 'Postman', icon: <SiPostman />, level: 82, color: '#ff6c37', category: 'Tools', desc: 'API Testing, Collections, Environment Variables' },
  { name: 'IntelliJ IDEA', icon: <SiIntellijidea />, level: 85, color: '#ff318c', category: 'Tools', desc: 'Java IDE, Debugging, Refactoring' },
  { name: 'VS Code', icon: <VscVscode />, level: 83, color: '#007acc', category: 'Tools', desc: 'Frontend Development, Extensions' },
]

const SkillCard = ({ skill }) => (
  <div className="bg-card border border-purple-500/10 rounded-xl p-5 card-hover group">
    <div className="flex items-center gap-3 mb-3">
      <div
        className="text-2xl transition-transform duration-300 group-hover:scale-110"
        style={{ color: skill.color }}
      >
        {skill.icon}
      </div>
      <div>
        <h4 className="text-white font-semibold text-sm">{skill.name}</h4>
        <span className="text-xs text-purple-400/70">{skill.category}</span>
      </div>
      <span className="ml-auto text-xs font-bold text-purple-400">{skill.level}%</span>
    </div>
    {/* Progress bar */}
    <div className="w-full h-1.5 bg-purple-900/30 rounded-full overflow-hidden mb-2">
      <div
        className="h-full rounded-full bg-gradient-to-r from-primary to-secondary skill-bar"
        style={{ width: `${skill.level}%` }}
      />
    </div>
    <p className="text-gray-500 text-xs">{skill.desc}</p>
  </div>
)

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? SKILLS
    : SKILLS.filter(s => s.category === activeCategory)

  return (
    <section id="skills" name="skills" className="py-24 bg-dark relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-2">What I Know</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 text-sm mt-4 max-w-md mx-auto">
            Technologies and tools I use to build full-stack web applications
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

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((skill, i) => (
            <SkillCard key={i} skill={skill} />
          ))}
        </div>

        {/* Stack Summary */}
        <div className="mt-16 bg-card border border-purple-500/10 rounded-2xl p-8">
          <h3 className="text-center text-white font-bold text-lg mb-6">Full Stack Architecture</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                title: 'Frontend',
                color: 'from-blue-500 to-cyan-400',
                items: ['React.js', 'HTML5 / CSS3', 'JavaScript ES6+', 'Bootstrap 5', 'Tailwind CSS', 'Axios'],
              },
              {
                title: 'Backend',
                color: 'from-purple-500 to-pink-500',
                items: ['Java 17', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate ORM', 'REST API'],
              },
              {
                title: 'Database & Tools',
                color: 'from-orange-500 to-yellow-400',
                items: ['MySQL 8', 'JDBC', 'Maven', 'Git & GitHub', 'Postman', 'IntelliJ IDEA'],
              },
            ].map((col, i) => (
              <div key={i} className="text-center">
                <div className={`inline-block bg-gradient-to-r ${col.color} text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4`}>
                  {col.title}
                </div>
                <ul className="space-y-2">
                  {col.items.map((item, j) => (
                    <li key={j} className="text-gray-400 text-sm flex items-center justify-center gap-2">
                      <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
