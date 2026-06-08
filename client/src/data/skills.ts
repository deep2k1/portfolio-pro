import type { SkillGroup } from '../types'

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: '🎨',
    tags: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    tags: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'Nodemailer', 'Razorpay'],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    tags: ['MySQL', 'MongoDB', 'Mongoose', 'phpMyAdmin'],
  },
  {
    category: 'Tools & Libraries',
    icon: '🛠️',
    tags: ['Git', 'GitHub', 'Redux Toolkit', 'Axios', 'React Hook Form', 'jsPDF', 'NPM', 'Vite'],
  },
]
