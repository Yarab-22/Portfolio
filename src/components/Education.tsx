"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#0f172a] sm:text-4xl">
            <span className="text-[#1a56db]">Education</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card-shadow mx-auto max-w-2xl rounded-2xl bg-white p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#eef2ff]">
              <GraduationCap size={28} className="text-[#1a56db]" />
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#0f172a]">
                {education.institution}
              </h3>
              <p className="mt-2 font-semibold text-[#1a56db]">
                {education.degree}
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-[#475569]">
                <span>GPA: {education.gpa}</span>
                <span>{education.period}</span>
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {education.location}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
