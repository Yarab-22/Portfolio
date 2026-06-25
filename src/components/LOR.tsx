"use client";

import { motion } from "framer-motion";
import { FileText, ArrowUpRight } from "lucide-react";

export default function LOR() {
  return (
    <section id="lor" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card-shadow mx-auto max-w-2xl rounded-2xl bg-white p-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#eef2ff]">
            <FileText size={24} className="text-[#1a56db]" />
          </div>

          <span className="inline-block rounded-full bg-[#eef2ff] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1a56db]">
            Reference Available
          </span>

          <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-2xl font-bold text-[#0f172a]">
            Letters of Recommendation
          </h2>

          <a
            href="https://drive.google.com/drive/folders/1k8pWxMN0I_TATTyvp6lmc8-73OWzOXLg?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1a56db] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1648c0]"
          >
            View LOR
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
