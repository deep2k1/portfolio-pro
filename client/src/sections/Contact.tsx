import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import toast, { Toaster } from 'react-hot-toast'
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'
import { submitContact } from '../lib/axios'
import type { ContactForm } from '../types'
import { cn } from '../lib/utils'
import SectionLabel from '../components/ui/SectionLabel'

const contactLinks = [
  { icon: FiMail,     label: 'deepvaishnav08@gmail.com', href: 'mailto:deepvaishnav08@gmail.com' },
  { icon: FiPhone,    label: '+91 9023214946',           href: 'tel:9023214946' },
  { icon: FiLinkedin, label: 'LinkedIn Profile',         href: 'https://linkedin.com/in/your-profile' },
  { icon: FiGithub,   label: 'GitHub Profile',           href: 'https://github.com/your-username' },
]

const inputClass = cn(
  'w-full px-4 py-3 rounded-lg text-sm text-white placeholder:text-gray-600 font-light',
  'bg-white/5 border border-white/10',
  'focus:outline-none focus:border-accent-purple/60',
  'transition-colors duration-200'
)

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>()

  const onSubmit = async (data: ContactForm): Promise<void> => {
    try {
      await submitContact(data)
      toast.success('Message sent! I\'ll get back to you soon.')
      reset()
    } catch {
      toast.error('Something went wrong. Please try again.')
    }
  }

  return (
    <section id="contact" className="section-padding bg-bg-secondary">
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1e1e2a', color: '#f0f0f8', border: '1px solid rgba(255,255,255,0.1)' },
        }}
      />

      <SectionLabel
        label="Let's connect"
        title="Get in Touch"
        subtitle="Open to full-time roles, freelance projects, and collaborations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left — info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4"
        >
          <div className="bg-bg-surface border border-white/10 rounded-2xl p-8 flex-1">
            <h3 className="font-syne font-bold text-xl text-white mb-2">Open to opportunities</h3>
            <p className="text-gray-400 text-sm font-light leading-relaxed mb-8">
              I'm actively looking for MERN Stack roles. If you have a project or position
              that's a good fit, I'd love to hear from you.
            </p>

            <div className="flex flex-col gap-3">
              {contactLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl border border-transparent hover:bg-accent-purple/8 hover:border-accent-purple/20 text-gray-400 hover:text-white transition-all duration-200 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-accent-purple/30 transition-colors duration-200">
                    <Icon size={15} />
                  </div>
                  <span className="text-sm">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right — form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-bg-surface border border-white/10 rounded-2xl p-8"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-400 font-light">Your Name</label>
              <input
                {...register('name', { required: 'Name is required' })}
                placeholder="Vaishnav Deep"
                className={inputClass}
              />
              {errors.name && (
                <p className="text-xs text-red-400">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-400 font-light">Email Address</label>
              <input
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Invalid email address',
                  },
                })}
                placeholder="you@example.com"
                type="email"
                className={inputClass}
              />
              {errors.email && (
                <p className="text-xs text-red-400">{errors.email.message}</p>
              )}
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-400 font-light">Message</label>
              <textarea
                {...register('message', {
                  required: 'Message is required',
                  minLength: { value: 10, message: 'Minimum 10 characters' },
                })}
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                className={cn(inputClass, 'resize-none')}
              />
              {errors.message && (
                <p className="text-xs text-red-400">{errors.message.message}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                'w-full py-3 rounded-lg text-sm font-medium transition-all duration-200',
                'inline-flex items-center justify-center gap-2',
                isSubmitting
                  ? 'bg-accent-purple/40 text-white/50 cursor-not-allowed'
                  : 'bg-accent-purple text-white hover:bg-accent-purple/80'
              )}
            >
              {isSubmitting ? (
                'Sending...'
              ) : (
                <>
                  <FiSend size={14} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
