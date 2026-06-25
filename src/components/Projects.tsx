"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#0f172a] sm:text-4xl">
            Relevant Projects &amp; <span className="text-[#1a56db]">Case Studies</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div
                className={`flex aspect-[4/5] flex-col justify-between bg-gradient-to-br ${project.gradient} p-6`}
              >
                <span className="text-4xl">{project.emoji}</span>
                <div>
                  <h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-white/80">
                    {project.stack}
                  </p>
                  <p className="mt-2 text-xs text-white/70">{project.stat}</p>
                </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center bg-[#1a56db]/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#1a56db]">
                  View Project
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
