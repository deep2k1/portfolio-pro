import type { Project } from "../types";

// Add your future projects here — UI updates automatically
export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Web Application",
    description:
      "A scalable full-stack e-commerce platform with user authentication, product browsing, cart system, and order management. Integrated Razorpay payment gateway for secure checkout and Redux Toolkit for global state management.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Redux Toolkit",
      "Razorpay",
      "JWT",
    ],
    github: "https://github.com/your-username/smarttechstore",
    live: "",
    featured: true,
  },
  {
    id: 2,
    title: "Architecture Drafting Website",
    description:
      "A responsive portfolio website for an architecture firm. Integrated backend services using Node.js and Nodemailer with an automated contact form. Deployed on GitHub Pages with clean navigation.",
    tags: ["React.js", "Tailwind CSS", "Node.js", "Nodemailer", "GitHub Pages"],
    github: "https://github.com/your-username/architecture-site",
    live: "",
    featured: true,
  },
];
