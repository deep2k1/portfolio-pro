import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" },
  }),
};

const stats = [
  { num: "4+", label: "Months internship" },
  { num: "2", label: "Full-stack projects" },
  { num: "10+", label: "Technologies" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center section-padding overflow-hidden bg-bg-primary"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(124,111,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(124,111,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Purple glow */}
      <div
        className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(124,111,255,0.1) 0%, transparent 65%)",
        }}
      />
      {/* Green glow */}
      <div
        className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(93,232,197,0.07) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-4xl">
        {/* Available badge */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-accent-purple/30 bg-accent-purple/10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse-slow" />
          <span className="text-xs text-accent-purple tracking-[0.12em] uppercase font-medium">
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-syne font-extrabold leading-none tracking-tight mb-6"
          style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
        >
          <span className="block text-white">Vaishnav Deep</span>
          <span className="block gradient-text">MERN Stack Developer</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-gray-400 text-lg font-light max-w-xl mb-10 leading-relaxed"
        >
          Building full-stack web applications with React.js, Node.js,
          Express.js, and MySQL. Passionate about clean code, scalable
          architecture, and great user experiences.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center gap-4 mb-16"
        >
          <a
            href="#projects"
            className="px-7 py-3 rounded-lg bg-accent-purple text-white text-sm font-medium hover:bg-accent-purple/80 transition-colors duration-200"
          >
            View Projects →
          </a>
          <a
            href="#contact"
            className="px-7 py-3 rounded-lg border border-white/15 text-white text-sm font-normal hover:bg-white/5 transition-colors duration-200"
          >
            Get in touch
          </a>
          <a
            href="/public/deep_vaishnav_resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-accent-green/25 text-accent-green text-sm font-normal hover:bg-accent-green/10 transition-colors duration-200"
          >
            <FiDownload size={14} />
            Resume
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-5 mb-16"
        >
          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-white transition-colors duration-200"
          >
            <FiGithub size={20} />
          </a>
          <a
            href="https://linkedin.com/in/your-profile"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-white transition-colors duration-200"
          >
            <FiLinkedin size={20} />
          </a>
          <div className="w-16 h-px bg-white/10" />
          <span className="text-xs text-gray-600 tracking-widest">
            deepvaishnav08@gmail.com
          </span>
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-10 pt-8 border-t border-white/10"
        >
          {stats.map(({ num, label }) => (
            <div key={label}>
              <p className="font-syne font-extrabold text-4xl text-white leading-none">
                {num}
              </p>
              <p className="text-xs text-gray-500 tracking-widest mt-1.5 uppercase">
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
