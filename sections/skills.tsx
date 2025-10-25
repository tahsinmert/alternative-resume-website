"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="relative py-24 md:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="text-center"
        >
          <motion.div variants={fadeInUp} className="mb-4">
            <span className="inline-block rounded-full bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-500 dark:text-indigo-400">
              My Expertise
            </span>
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Skills & Technologies
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="mx-auto mb-16 max-w-2xl text-lg text-muted-foreground"
          >
            Constantly learning and mastering the tools that bring ideas to life
          </motion.p>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                variants={fadeInUp}
                custom={categoryIndex}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10"
              >
                <motion.div
                  className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 opacity-0 transition-opacity group-hover:opacity-100"
                />

                <h3 className="mb-6 text-xl font-bold">{category.category}</h3>

                <div className="space-y-4">
                  {category.items.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={
                        isInView
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -20 }
                      }
                      transition={{
                        delay: categoryIndex * 0.2 + skillIndex * 0.1,
                      }}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="relative h-2 overflow-hidden rounded-full bg-muted">
                        <motion.div
                          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600"
                          initial={{ width: 0 }}
                          animate={
                            isInView ? { width: `${skill.level}%` } : { width: 0 }
                          }
                          transition={{
                            duration: 1,
                            delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3,
                            ease: "easeOut",
                          }}
                        />

                        {/* Glow effect */}
                        <motion.div
                          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 blur-sm"
                          initial={{ width: 0, opacity: 0 }}
                          animate={
                            isInView
                              ? { width: `${skill.level}%`, opacity: 0.5 }
                              : { width: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 1,
                            delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Decorative corner accent */}
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-indigo-500/10 to-purple-600/10 blur-2xl transition-all group-hover:scale-150" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

