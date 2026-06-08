import { motion } from 'framer-motion'
import { HiAcademicCap } from 'react-icons/hi'
import { education } from '../data/experience'
import SectionLabel from '../components/ui/SectionLabel'

export default function Education() {
  return (
    <section id="education" className="section-padding bg-bg-primary">
      <SectionLabel label="Background" title="Education" />

      <div className="flex flex-col gap-5">
        {education.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex items-start gap-5 bg-bg-surface border border-white/10 rounded-2xl p-7 hover:border-white/20 transition-colors duration-200"
          >
            <div className="w-12 h-12 rounded-xl bg-accent-purple/10 border border-accent-purple/25 flex items-center justify-center shrink-0">
              <HiAcademicCap className="text-accent-purple" size={22} />
            </div>
            <div>
              <h3 className="font-syne font-bold text-lg text-white">{item.degree}</h3>
              <p className="text-accent-green mt-1 text-sm">{item.university}</p>
              <p className="text-gray-500 text-sm mt-1">
                {item.duration} · {item.location}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
