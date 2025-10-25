"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParticleBackground } from "@/components/effects/particle-background";
import { personalInfo } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const roles = [
  "Full-Stack Developer",
  "AI/ML Enthusiast",
  "Computer Vision Expert",
  "UI/UX Designer",
  "Creative Coder",
];

export function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = roles[currentRole];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentWord.length) {
            setDisplayText(currentWord.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <ParticleBackground />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8"
      >
        <motion.div variants={fadeInUp} className="mb-6">
          <span className="inline-block rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-600/10 px-4 py-2 text-sm font-medium text-indigo-500 dark:text-indigo-400 backdrop-blur-sm border border-indigo-500/20">
            Welcome to my portfolio
          </span>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="mb-4 bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Hi, I'm {personalInfo.name.split(" ")[0]}{" "}
          <motion.span
            animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              repeatDelay: 1,
            }}
            className="inline-block origin-[70%_70%]"
          >
            👋
          </motion.span>
        </motion.h1>

        <motion.div
          variants={fadeInUp}
          className="mb-6 h-16 sm:h-20"
        >
          <h2 className="text-2xl font-semibold text-indigo-500 dark:text-indigo-400 sm:text-3xl md:text-4xl">
            {displayText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="ml-1"
            >
              |
            </motion.span>
          </h2>
        </motion.div>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground sm:text-xl"
        >
          {personalInfo.tagline}
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button
            size="lg"
            onClick={scrollToProjects}
            className="group relative overflow-hidden bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-6 text-lg font-semibold shadow-lg shadow-indigo-500/50 transition-all hover:shadow-xl hover:shadow-indigo-500/70"
          >
            <span className="relative z-10">View My Work</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-500"
              initial={{ x: "100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </Button>

          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-2 px-8 py-6 text-lg font-semibold transition-all hover:border-indigo-500 hover:bg-indigo-500/10"
          >
            <a href={personalInfo.resumeUrl} download>
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </a>
          </Button>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="cursor-pointer"
            onClick={scrollToProjects}
          >
            <ArrowDown className="h-6 w-6 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

