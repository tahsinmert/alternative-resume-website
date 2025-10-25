"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Palette, Zap, Award } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { fadeInUp, slideInLeft, slideInRight, staggerContainer } from "@/lib/animations";

const highlights = [
  {
    icon: Code,
    title: "AI Integration",
    description: "Building intelligent systems with ML and Computer Vision",
  },
  {
    icon: Palette,
    title: "Full-Stack",
    description: "From React frontends to Python backends, end-to-end solutions",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimized experiences with lightning-fast load times",
  },
  {
    icon: Award,
    title: "15+ Projects",
    description: "Diverse portfolio spanning AI, web apps, and computer vision",
  },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid gap-12 lg:grid-cols-2 lg:gap-16"
        >
          {/* Left: Image */}
          <motion.div variants={slideInLeft} className="relative">
            <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-3xl lg:max-w-none">
              {/* Glassmorphism Frame */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-sm" />
              
              {/* Placeholder for profile image */}
              <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
                <div className="text-9xl font-bold text-white/20">
                  {personalInfo.name.split(" ").map(n => n[0]).join("")}
                </div>
              </div>

              {/* Decorative Elements */}
              <motion.div
                className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 opacity-50 blur-2xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.7, 0.5],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 opacity-50 blur-2xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  delay: 1,
                }}
              />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div variants={slideInRight} className="flex flex-col justify-center">
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="inline-block rounded-full bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-500 dark:text-indigo-400">
                About Me
              </span>
            </motion.div>

            <motion.h2
              variants={fadeInUp}
              className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl"
            >
              Building Digital Experiences
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="mb-8 text-lg leading-relaxed text-muted-foreground"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div
              variants={staggerContainer}
              className="grid gap-4 sm:grid-cols-2"
            >
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05 }}
                  className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-all hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-gradient-to-br from-indigo-500/10 to-purple-600/10 p-2">
                      <highlight.icon className="h-5 w-5 text-indigo-500" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1 font-semibold">{highlight.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {highlight.description}
                      </p>
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <motion.div
                    className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 to-purple-600/5"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

