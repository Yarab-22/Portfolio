"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, Users, Brain, Settings } from "lucide-react";
import { personalInfo, coreExpertise } from "@/data/portfolio";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "layout-dashboard": LayoutDashboard,
  users: Users,
  brain: Brain,
  cog: Settings,
};

export default function Services() {
  return (
    <section id="services" className="gradient-section py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#0f172a] sm:text-4xl">
              Core <span className="text-[#1a56db]">Expertise</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              I design analytics solutions that help organizations automate
              reporting, improve operational efficiency, uncover growth
              opportunities, and support strategic decision-making through data.
            </p>
            <a
              href={personalInfo.resumePath}
              download
              className="mt-8 inline-block rounded-lg bg-[#1a56db] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1648c0]"
            >
              Download Resume
            </a>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {coreExpertise.map((item, i) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="card-shadow group rounded-2xl bg-white p-6 transition-transform hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eef2ff] transition-colors group-hover:bg-[#1a56db]">
                      <Icon
                        size={22}
                        className="text-[#1a56db] transition-colors group-hover:text-white"
                      />
                    </div>
                    <h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-[#0f172a]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-[#eef2ff] px-3 py-1 text-xs font-medium text-[#1a56db]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
