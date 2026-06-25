"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";

export default function WorkExperience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#0f172a] sm:text-4xl">
            Work <span className="text-[#1a56db]">Experience</span>
          </h2>
        </motion.div>

        <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-[#e0e7ff] md:before:left-8">
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pl-12 md:pl-20"
            >
              <div className="absolute left-2 top-6 h-4 w-4 rounded-full border-4 border-[#1a56db] bg-white md:left-6" />

              <div className="card-shadow rounded-2xl bg-white p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Briefcase size={18} className="text-[#1a56db]" />
                      <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#0f172a]">
                        {job.company}
                      </h3>
                    </div>
                    <p className="mt-1 font-semibold text-[#1a56db]">
                      {job.role}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-sm text-[#475569]">
                      <MapPin size={14} />
                      {job.location}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#eef2ff] px-4 py-1.5 text-xs font-semibold text-[#1a56db]">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {job.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-[#475569]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1a56db]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
