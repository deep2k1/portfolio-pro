# Vaishnav Deep — Portfolio

A professional full-stack portfolio built with **Vite + React + TypeScript** on the frontend and **Express + Node.js + MongoDB** on the backend.

---

## Tech Stack

**Frontend**
- Vite + React 18 + TypeScript (TSX/TS)
- Tailwind CSS v3
- Framer Motion
- React Hook Form
- Axios
- React Hot Toast
- React Icons

**Backend**
- Node.js + Express.js
- MongoDB + Mongoose
- Nodemailer
- express-validator
- express-rate-limit
- helmet, cors, morgan

---

## Project Structure

```
portfolio-pro/
├── client/                  # Vite + React frontend
│   └── src/
│       ├── types/index.ts   # TypeScript interfaces
│       ├── lib/             # axios instance, cn() utility
│       ├── data/            # Static data files
│       ├── hooks/           # Custom React hooks
│       ├── components/      # Navbar, Footer, UI components
│       ├── sections/        # Page sections
│       └── App.tsx
└── server/                  # Express backend
    ├── config/              # DB + Nodemailer config
    ├── models/              # Mongoose models
    ├── controllers/         # Business logic (MVC)
    ├── routes/              # API routes
    ├── middleware/          # Validation middleware
    └── index.ts
```

---

## Getting Started

### 1. Frontend setup
```bash
cd client
npm install
cp .env.example .env
npm run dev
```

### 2. Backend setup
```bash
cd server
npm install
cp .env.example .env
# Fill in your MongoDB URI, Gmail credentials
npm run dev
```

---

## Environment Variables

### server/.env
```
PORT=5000
MONGO_URI=mongodb+srv://...
EMAIL_USER=your@gmail.com
EMAIL_PASS=your-app-password
CLIENT_URL=http://localhost:5173
```

### Gmail App Password Setup
1. Go to Google Account → Security
2. Enable 2-Step Verification
3. Go to App Passwords → Generate
4. Use the 16-character password as EMAIL_PASS

---

## Customization

### Add a new project
Edit `client/src/data/projects.ts` — add a new object to the array:
```ts
{
  id: 3,
  title: 'Your New Project',
  description: 'Description here',
  tags: ['React', 'Node.js'],
  github: 'https://github.com/...',
  live: 'https://...',
}
```

### Update personal links
- `client/src/components/Navbar.tsx` — GitHub, LinkedIn
- `client/src/components/Footer.tsx` — social links
- `client/src/sections/Hero.tsx` — social links, email
- `client/src/sections/Contact.tsx` — contact links

---

## Deployment

### Frontend → Vercel
1. Push `client/` folder to GitHub
2. Import repo on vercel.com
3. Set `VITE_API_URL` to your backend URL
4. Deploy

### Backend → Vercel / Render
1. Push `server/` folder to GitHub
2. Add all environment variables
3. Deploy

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/contact` | Submit contact form |
| GET | `/api/health` | Health check |

---

Built by Vaishnav Deep · 2026
