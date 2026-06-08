import { motion } from 'framer-motion'
import { skills } from '../data/skills'
import SectionLabel from '../components/ui/SectionLabel'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' },
  }),
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-bg-secondary">
      <SectionLabel
        label="Tech stack"
        title="Skills & Technologies"
        subtitle="From pixel-perfect frontends to robust backend APIs and databases."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px border border-white/10 rounded-2xl overflow-hidden">
        {skills.map((group, i) => (
          <motion.div
            key={group.category}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-bg-surface hover:bg-bg-hover transition-colors duration-200 p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">{group.icon}</span>
              <p className="text-xs text-accent-purple uppercase tracking-[0.1em] font-medium">
                {group.category}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs text-white/80 bg-white/5 border border-white/10 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
