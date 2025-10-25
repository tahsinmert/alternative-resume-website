"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, Linkedin, Twitter, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { socialLinks } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const socialIcons = [
  { icon: Github, href: socialLinks.github, label: "GitHub" },
  { icon: Linkedin, href: socialLinks.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: socialLinks.twitter, label: "Twitter/X" },
];

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <div className="text-center">
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="inline-block rounded-full bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-500 dark:text-indigo-400">
                Get In Touch
              </span>
            </motion.div>

            <motion.h2
              variants={fadeInUp}
              className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
            >
              Let's Build Something Amazing Together 🚀
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground"
            >
              Feel free to reach out for collaborations or freelance opportunities
            </motion.p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Contact Form */}
            <motion.div variants={fadeInUp} className="lg:col-span-2">
              <Card className="overflow-hidden border-2 transition-all hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10">
                <CardContent className="p-6 sm:p-8">
                  {!isSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-medium"
                        >
                          Your Name
                        </label>
                        <Input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="John Doe"
                          className="h-12 border-2 transition-all focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-medium"
                        >
                          Your Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="john@example.com"
                          className="h-12 border-2 transition-all focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="mb-2 block text-sm font-medium"
                        >
                          Your Message
                        </label>
                        <Textarea
                          id="message"
                          required
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          placeholder="Tell me about your project..."
                          rows={6}
                          className="resize-none border-2 transition-all focus:border-indigo-500"
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-lg font-semibold shadow-lg shadow-indigo-500/50 transition-all hover:shadow-xl hover:shadow-indigo-500/70"
                      >
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </Button>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex min-h-[400px] flex-col items-center justify-center text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          delay: 0.2,
                        }}
                      >
                        <CheckCircle2 className="mb-4 h-20 w-20 text-green-500" />
                      </motion.div>
                      <h3 className="mb-2 text-2xl font-bold">Message Sent!</h3>
                      <p className="text-muted-foreground">
                        Thank you for reaching out. I'll get back to you soon.
                      </p>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={fadeInUp} className="space-y-6">
              <Card className="overflow-hidden border-2 transition-all hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10">
                <CardContent className="p-6">
                  <h3 className="mb-6 text-xl font-bold">Connect With Me</h3>
                  <div className="space-y-4">
                    {socialIcons.map((social, index) => (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 rounded-lg border border-border p-4 transition-all hover:border-indigo-500 hover:bg-indigo-500/5"
                        whileHover={{ scale: 1.05, x: 10 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, x: -20 }}
                        animate={
                          isInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -20 }
                        }
                        transition={{ delay: index * 0.1 + 0.3 }}
                      >
                        <div className="rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 p-2">
                          <social.icon className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-medium">{social.label}</span>
                      </motion.a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Decorative Card */}
              <Card className="overflow-hidden border-2 border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10">
                <CardContent className="p-6">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    💡 <strong>Quick Response</strong>
                    <br />
                    I typically respond within 24 hours. Looking forward to
                    hearing from you!
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

