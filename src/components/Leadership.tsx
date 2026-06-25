"use client";

import { motion } from "framer-motion";
import { Heart, Palette } from "lucide-react";
import { leadership } from "@/data/portfolio";

const icons = [Heart, Palette];

export default function Leadership() {
  return (
    <section id="leadership" className="gradient-section py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#0f172a] sm:text-4xl">
            Leadership &amp;{" "}
            <span className="text-[#1a56db]">Extracurriculars</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {leadership.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-shadow rounded-2xl bg-white p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef2ff]">
                    <Icon size={20} className="text-[#1a56db]" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-[#0f172a]">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#1a56db]">
                      {item.role} · {item.period}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
