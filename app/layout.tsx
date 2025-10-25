import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { CursorGlow } from "@/components/effects/cursor-glow";
import { ScrollToTop } from "@/components/effects/scroll-to-top";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tahsin Mert Mutlu | Full-Stack Developer & AI Enthusiast",
  description:
    "Portfolio of Tahsin Mert Mutlu - A passionate full-stack developer specializing in AI/ML, Computer Vision, React, Next.js, Python, and modern web technologies. Creating intelligent, elegant interfaces.",
  keywords: [
    "Full-Stack Developer",
    "AI Developer",
    "Machine Learning",
    "Computer Vision",
    "React Developer",
    "Next.js",
    "Python",
    "TypeScript",
    "TensorFlow",
    "MediaPipe",
    "Web Developer",
    "Portfolio",
    "Tahsin Mert Mutlu",
  ],
  authors: [{ name: "Tahsin Mert Mutlu" }],
  creator: "Tahsin Mert Mutlu",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://tahsinmert.dev",
    title: "Tahsin Mert Mutlu | Full-Stack Developer & AI Enthusiast",
    description:
      "Portfolio of Tahsin Mert Mutlu - A passionate full-stack developer specializing in AI/ML, Computer Vision, and modern web technologies.",
    siteName: "Tahsin Mert Mutlu Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tahsin Mert Mutlu | Full-Stack Developer & AI Enthusiast",
    description:
      "Portfolio of Tahsin Mert Mutlu - Creating intelligent, elegant interfaces powered by AI.",
    creator: "@tahsinmertmutlu",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
          <CursorGlow />
          <Navbar />
          <main className="relative">{children}</main>
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
