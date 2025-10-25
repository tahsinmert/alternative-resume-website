"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { experience } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="relative py-24 md:py-32 bg-muted/30"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <div className="text-center">
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="inline-block rounded-full bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-500 dark:text-indigo-400">
                Journey
              </span>
            </motion.div>

            <motion.h2
              variants={fadeInUp}
              className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
            >
              Experience & Education
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="mx-auto mb-16 max-w-2xl text-lg text-muted-foreground"
            >
              My professional journey and academic background
            </motion.p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 opacity-30" />

            <div className="space-y-12">
              {experience.map((item, index) => {
                const isLeft = index % 2 === 0;
                const Icon = item.title.includes("Student")
                  ? GraduationCap
                  : Briefcase;

                return (
                  <motion.div
                    key={item.id}
                    variants={fadeInUp}
                    custom={index}
                    className={`relative grid grid-cols-1 gap-8 md:grid-cols-2 ${
                      isLeft ? "" : "md:text-right"
                    }`}
                  >
                    {/* Content */}
                    <div className={isLeft ? "md:pr-12" : "md:order-2 md:pl-12"}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10"
                      >
                        {/* Period Badge */}
                        <div
                          className={`mb-4 flex items-center gap-2 ${
                            isLeft ? "" : "md:justify-end"
                          }`}
                        >
                          <span className="inline-flex items-center rounded-full bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-500">
                            {item.period}
                          </span>
                          {item.current && (
                            <span className="flex h-3 w-3">
                              <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-green-400 opacity-75"></span>
                              <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500"></span>
                            </span>
                          )}
                        </div>

                        <h3 className="mb-2 text-2xl font-bold">{item.title}</h3>
                        <p className="mb-3 text-lg font-semibold text-indigo-500">
                          {item.company}
                        </p>
                        <p className="text-muted-foreground">{item.description}</p>

                        {/* Decorative gradient */}
                        <motion.div
                          className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      </motion.div>
                    </div>

                    {/* Icon in center */}
                    <div className="absolute left-1/2 top-0 hidden -translate-x-1/2 md:block">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={
                          isInView
                            ? { scale: 1, rotate: 0 }
                            : { scale: 0, rotate: -180 }
                        }
                        transition={{
                          delay: index * 0.2,
                          type: "spring",
                          stiffness: 200,
                        }}
                        className="relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-background bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/50"
                      >
                        <Icon className="h-7 w-7 text-white" />

                        {/* Pulse effect for current */}
                        {item.current && (
                          <motion.div
                            className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600"
                            animate={{
                              scale: [1, 1.3, 1],
                              opacity: [0.5, 0, 0.5],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                            }}
                          />
                        )}
                      </motion.div>
                    </div>

                    {/* Empty space for alternating layout */}
                    <div className={isLeft ? "md:order-2" : ""} />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

