# 🎨 Customization Guide

Quick reference for customizing your portfolio.

## 📝 Content Updates

### Personal Information

Edit `lib/data.ts`:

```typescript
export const personalInfo = {
  name: "Your Name",
  role: "Your Role",
  tagline: "Your tagline",
  bio: "Your bio...",
  // ...
};
```

### Social Links

```typescript
export const socialLinks = {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://x.com/yourusername",
};
```

### Projects

Add/edit projects in the `projects` array:

```typescript
{
  id: 1,
  title: "Project Name",
  subtitle: "Project Type",
  description: "Description...",
  tech: ["Tech1", "Tech2", "Tech3"],
  image: "/images/project.jpg", // Add image to public/images/
  liveUrl: "https://live-demo.com",
  githubUrl: "https://github.com/...",
  featured: true, // Shows "Featured" badge
}
```

### Skills

Update the `skills` array with your skill levels:

```typescript
{
  category: "Category Name",
  items: [
    { name: "Skill Name", level: 95 }, // 0-100
    // ...
  ],
}
```

### Experience

Update the `experience` array:

```typescript
{
  id: 1,
  title: "Job Title",
  company: "Company Name",
  period: "2022 – Present",
  description: "Description...",
  current: true, // Shows pulsing indicator
}
```

## 🎨 Visual Customization

### Colors

Main accent colors are defined in `app/globals.css`. To change the primary color scheme, search for:
- `indigo-500` → Your primary color
- `purple-600` → Your secondary color
- `pink-500` → Your accent color

Or update CSS variables in the `:root` and `.dark` selectors.

### Fonts

Change fonts in `app/layout.tsx`:

```typescript
import { Your_Font } from "next/font/google";

const yourFont = Your_Font({
  variable: "--font-your-font",
  subsets: ["latin"],
});
```

Then update the font in Tailwind config (CSS variables).

### Logo

Update the logo in `components/navbar.tsx`:

```typescript
<motion.a href="#home" className="...">
  Your Logo or Text
</motion.a>
```

### Profile Image

Replace the placeholder in `sections/about.tsx`:

```typescript
// Replace this div with an actual image:
<div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
  <Image
    src="/images/profile.jpg"
    alt="Your Name"
    fill
    className="object-cover"
  />
</div>
```

### Project Images

Add your project images to `public/images/` and update the paths in `lib/data.ts`.

## ⚙️ Feature Toggles

### Disable 3D Particles

In `sections/hero.tsx`, comment out or remove:

```typescript
<ParticleBackground />
```

### Disable Cursor Glow

In `app/layout.tsx`, remove:

```typescript
<CursorGlow />
```

### Disable Dark Mode Toggle

In `components/navbar.tsx`, remove the theme toggle button.

## 🔧 Advanced Customization

### Animation Speed

Adjust animation durations in `lib/animations.ts`:

```typescript
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6, // Change this
      ease: [0.22, 1, 0.36, 1],
    },
  },
};
```

### Hero Typing Effect

Change the typed roles in `sections/hero.tsx`:

```typescript
const roles = [
  "Your Role 1",
  "Your Role 2",
  "Your Role 3",
];
```

Adjust typing speed:

```typescript
setTimeout(
  () => {
    // ...
  },
  isDeleting ? 50 : 100 // Adjust these values
);
```

### Navbar Scroll Threshold

In `components/navbar.tsx`:

```typescript
setIsScrolled(window.scrollY > 50); // Change 50 to your preferred value
```

### Scroll-to-Top Button Appearance

In `components/effects/scroll-to-top.tsx`:

```typescript
if (window.pageYOffset > 300) { // Change 300 to your preferred value
  setIsVisible(true);
}
```

## 📱 SEO & Meta

Update in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Name | Your Title",
  description: "Your description...",
  // Update OpenGraph and Twitter cards
};
```

Update sitemap URL in `app/sitemap.ts`:

```typescript
{
  url: "https://yourdomain.com",
  // ...
}
```

## 🚀 Quick Tips

1. **Test Responsiveness**: Check on mobile, tablet, and desktop
2. **Check Dark Mode**: Toggle theme and ensure everything looks good
3. **Optimize Images**: Use WebP format and compress images
4. **Update Resume**: Replace `/public/resume.pdf` with your actual resume
5. **Social Links**: Test all external links
6. **Form Integration**: Consider adding email service (EmailJS, Resend, etc.)
7. **Analytics**: Add Google Analytics or Vercel Analytics
8. **Performance**: Run Lighthouse audit before deployment

## 📦 Before Deployment

- [ ] Update all personal information
- [ ] Add real project images
- [ ] Replace resume PDF
- [ ] Update social links
- [ ] Test all animations
- [ ] Check responsive design
- [ ] Run `npm run build` to check for errors
- [ ] Set up environment variables (if using email service)
- [ ] Configure custom domain
- [ ] Set up analytics (optional)

---

Need help? Check the main README.md or create an issue on GitHub.

