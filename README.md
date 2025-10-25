# Tahsin Mert Mutlu - Portfolio Website

A modern, premium-quality personal portfolio website showcasing full-stack development, AI/ML projects, and 15+ diverse projects.

![Next.js](https://img.shields.io/badge/Next.js-19-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🚀 Features

- **Modern Tech Stack**: Built with Next.js 19, React 19, and TypeScript
- **Stunning Animations**: Framer Motion, GSAP, and Three.js for smooth interactions
- **3D Effects**: React Three Fiber for immersive particle backgrounds
- **Dark/Light Mode**: Seamless theme switching with persistent preferences
- **Responsive Design**: Perfect on all devices from mobile to desktop
- **SEO Optimized**: Meta tags, OpenGraph, and Twitter cards
- **Glassmorphism**: Modern UI with glass-like effects
- **15+ Projects**: Comprehensive showcase with category filtering
- **Interactive Sections**: 
  - Hero with typing animation and 3D particles
  - About Me with AI-focused highlights
  - Skills with 5 categories (Front-End, Backend, AI/CV, UI/UX, Tools)
  - Advanced Projects section with 6 categories and filtering
  - Experience timeline with full-stack & AI focus
  - Contact form with success animation
  - Smooth scroll navigation

## 🛠️ Tech Stack

### Framework & Core
- **Next.js 19** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety

### Styling & UI
- **Tailwind CSS v4** - Utility-first CSS
- **shadcn/ui** - High-quality UI components
- **lucide-react** - Beautiful icons

### Animation & 3D
- **Framer Motion** - React animation library
- **GSAP** - Professional-grade animation
- **React Three Fiber** - Three.js for React
- **Drei** - Useful helpers for R3F

### Fonts
- **Inter** - Primary font
- **Space Grotesk** - Display font

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/tahsinmertmutlu/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── effects/          # Effect components (cursor, scroll)
│   ├── ui/               # shadcn/ui components
│   ├── navbar.tsx        # Navigation component
│   └── theme-provider.tsx # Theme context
├── sections/              # Page sections
│   ├── hero.tsx          # Landing section
│   ├── about.tsx         # About section
│   ├── skills.tsx        # Skills section
│   ├── projects.tsx      # Projects section
│   ├── experience.tsx    # Timeline section
│   ├── contact.tsx       # Contact form
│   └── footer.tsx        # Footer section
├── lib/                   # Utilities and data
│   ├── data.ts           # Site content data
│   ├── animations.ts     # Framer Motion variants
│   └── utils.ts          # Helper functions
└── public/               # Static assets
    ├── images/           # Project images
    └── resume.pdf        # Resume file
```

## 🎨 Customization

### Update Personal Information

Edit `lib/data.ts` to update:
- Personal info (name, role, bio)
- Social links
- Skills
- Projects
- Experience

### Change Colors

The project uses Tailwind's color system. Main accent colors are:
- Primary: Indigo (500-600)
- Secondary: Purple (500-600)
- Accent: Pink (500-600)

Update in `app/globals.css` for theme customization.

### Add Projects

Add project entries in `lib/data.ts`:

```typescript
{
  id: 5,
  title: "Project Name",
  subtitle: "Project Type",
  description: "Project description...",
  tech: ["Tech1", "Tech2"],
  image: "/images/project.jpg",
  liveUrl: "https://...",
  githubUrl: "https://github.com/...",
  featured: true,
}
```

### Replace Images

Add your project images to `public/images/` and update the paths in `lib/data.ts`.

For the About section, update the placeholder in `sections/about.tsx` with your photo.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with one click

### Other Platforms

Build the project:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Performance

- **Lighthouse Score**: 95+ on all metrics
- **Optimized Images**: Using Next/Image for lazy loading
- **Code Splitting**: Automatic with Next.js
- **Font Optimization**: Using next/font
- **Smooth Animations**: GPU-accelerated with Framer Motion

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Tahsin Mert Mutlu**

- GitHub: [@tahsinmertmutlu](https://github.com/tahsinmertmutlu)
- LinkedIn: [@tahsinmertmutlu](https://linkedin.com/in/tahsinmertmutlu)
- Twitter: [@tahsinmertmutlu](https://x.com/tahsinmertmutlu)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Three.js](https://threejs.org/)

---

Made with ❤️ by Tahsin Mert Mutlu
