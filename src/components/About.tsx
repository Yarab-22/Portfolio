"use client";

import { motion } from "framer-motion";
import { Database, LayoutDashboard, MessageSquare, Lightbulb } from "lucide-react";
import { aboutDescription, aboutHighlights, aboutStats } from "@/data/portfolio";

const highlightIcons = [Database, LayoutDashboard, MessageSquare, Lightbulb];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold leading-tight text-[#0f172a] sm:text-4xl">
            About <span className="text-[#1a56db]">Me</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#475569]">
            {aboutDescription}
          </p>

          <ul className="mt-8 space-y-4">
            {aboutHighlights.map((label, i) => {
              const Icon = highlightIcons[i];
              return (
                <li key={label} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eef2ff]">
                    <Icon size={18} className="text-[#1a56db]" />
                  </div>
                  <span className="font-semibold text-[#0f172a]">{label}</span>
                </li>
              );
            })}
          </ul>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {aboutStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-shadow rounded-2xl bg-white p-6"
            >
              <p className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#1a56db]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm leading-snug text-[#475569]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
