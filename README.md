<div align="center">

# ✨ Manshi Kumawat — Developer Portfolio

A premium, animated personal portfolio showcasing frontend development work, UI/UX designs, professional experience, and achievements.

**🔗 [Live Site](https://manshi-portfolio-six.vercel.app/)**



## 🚀 Features

| | |
|---|---|
| 🎬 | Animated loading screen with progress counter |
| 🌗 | Dark / light theme toggle with system preference detection & persistence |
| 🧈 | Buttery smooth scrolling powered by Lenis + GSAP ScrollTrigger |
| ✨ | Custom cursor glow and animated background (dotted grid + floating blobs) |
| 📜 | Scroll-triggered animations across every section |
| 🔢 | Animated statistics counters in the About section |
| 🗂️ | Filterable project showcase — Dev projects and Figma UI/UX designs |
| 🛠️ | Filterable skills grid with animated proficiency bars |
| 🕒 | Alternating timeline layout for experience and education |
| 📩 | Working contact form via EmailJS with success/error states |
| 📱 | Fully responsive across mobile, tablet, and desktop |
| 🧊 | Glassmorphism UI throughout |

## 🧰 Tech Stack

| Category | Technology |
|---|---|
| ⚛️ Framework | React 19 + TypeScript |
| ⚡ Build Tool | Vite 8 |
| 🎨 Styling | Tailwind CSS 4 |
| 🎞️ Animations | GSAP (ScrollTrigger), Framer Motion |
| 🧭 Smooth Scroll | Lenis |
| 🔀 Routing | React Router DOM 7 |
| 🧩 Icons | React Icons |
| 📧 Contact Form | EmailJS (`@emailjs/browser`) |
| 🧹 Linting | oxlint |

## ✅ Prerequisites

- Node.js 18+
- npm

## 🏁 Getting Started

```bash
git clone <repository-url>
cd manshi-port
npm install
```

### 💻 Development

```bash
npm run dev
```

Runs at `http://localhost:5173` by default.

### 🏗️ Build

Type-checks and creates an optimized production build:

```bash
npm run build
```

### 👀 Preview

```bash
npm run preview
```

### 🔍 Lint

```bash
npm run lint
```

## 📁 Project Structure

```
manshi-port/
├── public/
│   ├── favicon.svg
│   ├── myPhoto.png
│   ├── home.png
│   └── portfolio.png
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── CursorGlow.tsx
│   │   ├── AnimatedBackground.tsx
│   │   └── MagneticButton.tsx
│   ├── hooks/
│   │   ├── useLenis.ts
│   │   └── useMousePosition.ts
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Education.tsx
│   │   ├── Achievements.tsx
│   │   ├── Leadership.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── portfolioData.ts     # All personal info, projects, skills, experience content
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── .oxlintrc.json
```

## ✏️ Editing Content

All personal information, projects, skills, experience, education, and achievements are centralized in a single file:

```
src/data/portfolioData.ts
```

Update `personalInfo`, `skillCategories`, `experiences`, `projects`, `educationList`, and `achievementsList` there — the UI components consume this data automatically, no need to touch section files for content changes.

## 🚢 Deployment

Builds to static files and deploys cleanly on Vercel, Netlify, or GitHub Pages.

```bash
npm run build
```

Deploy the contents of the generated `dist/` folder. This project is currently deployed on **▲ Vercel**.


## 📄 License

Personal portfolio project. Feel free to reference the code structure, but please don't copy the content or design directly.

---

<div align="center">
Built with ❤️ using React, GSAP, and Tailwind CSS
</div>
