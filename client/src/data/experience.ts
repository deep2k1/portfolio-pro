import type { ExperienceItem, EducationItem } from '../types'

export const experience: ExperienceItem[] = [
  {
    id: 1,
    role: 'MERN Stack Developer Intern',
    company: 'Xipra Technology',
    duration: 'Jan 2026 – Apr 2026',
    location: 'Ahmedabad, Gujarat',
    points: [
      'Developed a full-stack E-Commerce Smarttechstore application using React.js, Node.js, and Express.js.',
      'Designed and implemented secure RESTful APIs for authentication, product management, and order processing.',
      'Integrated JWT-based authentication and session handling using express-session and cookie-parser.',
      'Implemented payment gateway integration using Razorpay for handling online transactions.',
      'Built and managed relational database using MySQL (via phpMyAdmin), designing tables for users, products, and orders.',
      'Developed dynamic frontend with Redux Toolkit for state management and React Router for navigation.',
      'Used Axios for API communication and handled asynchronous data flow efficiently.',
      'Implemented form validation using React Hook Form and improved UX with toast notifications.',
      'Generated downloadable invoices using jsPDF and integrated email functionality using Nodemailer.',
      'Applied responsive UI design using Tailwind CSS and Material UI components.',
    ],
  },
]

export const education: EducationItem[] = [
  {
    id: 1,
    degree: 'Master of Computer Applications (MCA)',
    university: 'Gujarat Technological University',
    duration: '2024 – 2026',
    location: 'Ahmedabad, Gujarat',
  },
]
