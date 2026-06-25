"use client";

import { motion } from "framer-motion";
import {
  Code,
  BarChart3,
  PieChart,
  Database,
  Brain,
  Cloud,
} from "lucide-react";
import { technicalSkills } from "@/data/portfolio";

const iconMap: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  code: Code,
  "bar-chart": BarChart3,
  "pie-chart": PieChart,
  database: Database,
  brain: Brain,
  cloud: Cloud,
};

const gradients = [
  "from-blue-600 to-indigo-600",
  "from-indigo-600 to-purple-600",
  "from-purple-600 to-fuchsia-600",
  "from-sky-500 to-blue-600",
  "from-violet-600 to-indigo-600",
  "from-cyan-500 to-blue-500",
];

export default function TechnicalSkills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#0f172a] sm:text-4xl">
            Technical <span className="text-[#1a56db]">Skills</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {technicalSkills.map((category, i) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-shadow group relative overflow-hidden rounded-2xl bg-white"
              >
                {/* Gradient top stripe */}
                <div
                  className={`h-1.5 bg-gradient-to-r ${gradients[i % gradients.length]}`}
                />

                <div className="p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef2ff]">
                      <Icon size={20} className="text-[#1a56db]" />
                    </div>
                    <h3 className="font-[family-name:var(--font-poppins)] text-base font-bold text-[#0f172a]">
                      {category.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#e0e7ff] bg-[#f8faff] px-3 py-1 text-xs font-medium text-[#475569] transition-colors hover:border-[#1a56db] hover:text-[#1a56db]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
