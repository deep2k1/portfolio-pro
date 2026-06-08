import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { projects } from '../data/projects'
import Badge from '../components/ui/Badge'
import SectionLabel from '../components/ui/SectionLabel'

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-bg-secondary">
      <SectionLabel
        label="Work"
        title="Featured Projects"
        subtitle="Full-stack applications built with modern web technologies."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative bg-bg-surface border border-white/10 rounded-2xl p-8 flex flex-col overflow-hidden hover:-translate-y-1 hover:border-white/20 transition-all duration-200"
          >
            {/* Top hover gradient line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-purple to-accent-green opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

            {/* Project number */}
            <p className="text-xs text-gray-600 font-bold tracking-[0.1em] uppercase mb-4">
              {String(i + 1).padStart(2, '0')} / Project
            </p>

            {/* Title */}
            <h3 className="font-syne font-bold text-lg text-white mb-3">{project.title}</h3>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed flex-1 font-light">
              {project.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="green">{tag}</Badge>
              ))}
            </div>

            {/* Links */}
            <div className="flex items-center gap-5 mt-6 pt-5 border-t border-white/10">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <FiGithub size={14} />
                  GitHub
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <FiExternalLink size={14} />
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        ))}

        {/* Add more projects placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: projects.length * 0.1 }}
          className="border border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[200px] hover:border-accent-purple/30 transition-colors duration-200"
        >
          <p className="text-gray-600 text-sm font-light">More projects coming soon</p>
          <p className="text-gray-700 text-xs mt-2">
            Add new entries in <code className="text-accent-purple/60">src/data/projects.ts</code>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
