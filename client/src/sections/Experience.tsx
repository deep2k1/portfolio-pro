import { motion } from 'framer-motion'
import { experience } from '../data/experience'
import SectionLabel from '../components/ui/SectionLabel'

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-bg-primary">
      <SectionLabel label="Work history" title="Internship Experience" />

      <div className="flex flex-col gap-6">
        {experience.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative bg-bg-surface border border-white/10 rounded-2xl p-8 md:p-10 overflow-hidden"
          >
            {/* Left accent bar */}
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent-purple to-accent-green rounded-l-2xl" />

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
              <div>
                <h3 className="font-syne font-bold text-xl text-white">{item.role}</h3>
                <p className="text-accent-green text-base mt-1">{item.company}</p>
                <p className="text-gray-600 text-sm mt-1">{item.location}</p>
              </div>
              <span className="self-start px-4 py-1.5 text-xs text-accent-purple bg-accent-purple/10 border border-accent-purple/25 rounded-full whitespace-nowrap">
                {item.duration}
              </span>
            </div>

            {/* Points */}
            <ul className="flex flex-col gap-3">
              {item.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-gray-400 font-light">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-green shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
