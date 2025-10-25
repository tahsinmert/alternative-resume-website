"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { projects, projectCategories, type ProjectCategory } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All Projects");

  const filteredProjects = selectedCategory === "All Projects" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  const featuredProjects = filteredProjects.filter(p => p.featured);
  const displayProjects = featuredProjects.length > 0 ? filteredProjects : projects;

  return (
    <section id="projects" ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <div className="text-center">
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="inline-block rounded-full bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-500 dark:text-indigo-400">
                Portfolio
              </span>
            </motion.div>

            <motion.h2
              variants={fadeInUp}
              className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
            >
              Featured Projects
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground"
            >
              A comprehensive showcase of {projects.length}+ projects spanning AI/ML, Full-Stack Development, and Computer Vision
            </motion.p>

            {/* Category Filter */}
            <motion.div
              variants={fadeInUp}
              className="mb-12 flex flex-wrap items-center justify-center gap-2"
            >
              <Filter className="h-4 w-4 text-muted-foreground" />
              {projectCategories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category
                      ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
                      : "hover:border-indigo-500"
                  }
                >
                  {category}
                  {category !== "All Projects" && (
                    <span className="ml-2 text-xs opacity-70">
                      ({projects.filter(p => p.category === category).length})
                    </span>
                  )}
                </Button>
              ))}
            </motion.div>

            {/* Project Count */}
            <motion.p
              variants={fadeInUp}
              className="mb-8 text-sm text-muted-foreground"
            >
              Showing {displayProjects.length} {selectedCategory === "All Projects" ? "projects" : `project${displayProjects.length !== 1 ? 's' : ''}`}
              {selectedCategory !== "All Projects" && ` in ${selectedCategory}`}
            </motion.p>
          </div>

          <motion.div 
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            layout
          >
            {displayProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={fadeInUp}
                custom={index}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Card className="relative h-full overflow-hidden border-2 transition-all hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/20">
                  <CardContent className="p-0">
                    {/* Image */}
                    <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20">
                      <div className="flex h-full w-full items-center justify-center">
                        <div className="text-6xl font-bold text-white/10">
                          {project.title.substring(0, 2).toUpperCase()}
                        </div>
                      </div>

                      {/* Gradient Overlay on Hover */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />

                      {/* Quick Links on Hover */}
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center gap-3"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {project.liveUrl && (
                          <Button
                            size="sm"
                            asChild
                            className="bg-white text-black hover:bg-white/90"
                          >
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Live
                            </a>
                          </Button>
                        )}
                        {project.githubUrl && (
                          <Button
                            size="sm"
                            variant="outline"
                            asChild
                            className="border-white bg-black/50 text-white hover:bg-black/70"
                          >
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Github className="mr-2 h-4 w-4" />
                              Code
                            </a>
                          </Button>
                        )}
                      </motion.div>

                      {/* Badges */}
                      <div className="absolute left-4 top-4 flex gap-2">
                        {project.featured && (
                          <span className="rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                            Featured
                          </span>
                        )}
                        {project.year && (
                          <span className="rounded-full bg-purple-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                            {project.year}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="mb-2 flex items-start justify-between">
                        <h3 className="text-xl font-bold group-hover:text-indigo-500 transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <p className="mb-2 text-sm font-medium text-indigo-500">
                        {project.subtitle}
                      </p>
                      <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg bg-muted px-2.5 py-1 text-xs font-medium transition-all hover:bg-indigo-500/10 hover:text-indigo-500"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </CardContent>

                  {/* Decorative Elements */}
                  <motion.div
                    className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-600/20 blur-3xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  />
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeInUp}
            className="mt-16 grid gap-6 sm:grid-cols-3"
          >
            <Card className="border-2 border-indigo-500/20 bg-gradient-to-br from-indigo-500/5 to-purple-500/5">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-indigo-500">{projects.length}+</div>
                <p className="mt-2 text-sm text-muted-foreground">Total Projects</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-pink-500/5">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-purple-500">
                  {projects.filter(p => p.featured).length}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Featured Projects</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-pink-500/20 bg-gradient-to-br from-pink-500/5 to-indigo-500/5">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-pink-500">
                  {projectCategories.length - 1}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Categories</p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
