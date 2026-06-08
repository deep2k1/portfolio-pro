import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-bg-primary border-t border-white/10 px-6 md:px-12 py-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-syne font-extrabold text-lg text-white tracking-tight">
          V<span className="text-accent-purple">.</span>Deep
        </p>

        <p className="text-xs text-gray-600 tracking-widest">
          Designed &amp; built by Vaishnav Deep · 2026
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-white transition-colors duration-200"
          >
            <FiGithub size={18} />
          </a>
          <a
            href="https://linkedin.com/in/your-profile"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-white transition-colors duration-200"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href="mailto:deepvaishnav08@gmail.com"
            className="text-gray-500 hover:text-white transition-colors duration-200"
          >
            <FiMail size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
