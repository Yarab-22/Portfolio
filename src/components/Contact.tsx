"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code, Link2, Mail, Phone } from "lucide-react";
import { navLinks, personalInfo } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-[family-name:var(--font-poppins)] text-4xl font-bold text-[#0f172a] sm:text-5xl">
              Ready To Get Started?
            </h2>
            <p className="mt-4 text-lg text-[#475569]">
              You Know About Me. Let&apos;s Talk About You.
            </p>

            <div className="relative mt-10 inline-block">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#1a56db]/20" />
              <a
                href={`mailto:${personalInfo.email}?subject=Portfolio%20Inquiry`}
                className="relative inline-flex items-center gap-3 font-[family-name:var(--font-poppins)] text-xl font-bold uppercase tracking-wider text-[#0f172a] transition-colors hover:text-[#1a56db]"
              >
                Shoot Message
                <ArrowUpRight size={24} className="text-[#1a56db]" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card-shadow rounded-2xl bg-white p-8"
          >
            <h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-[#0f172a]">
              Get In Touch
            </h3>

            <div className="mt-6 space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#1a56db]"
              >
                <Mail size={18} className="text-[#1a56db]" />
                {personalInfo.email}
              </a>
              <a
                href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#1a56db]"
              >
                <Phone size={18} className="text-[#1a56db]" />
                {personalInfo.phone}
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#1a56db]"
              >
                <Link2 size={18} className="text-[#1a56db]" />
                LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#1a56db]"
              >
                <Code size={18} className="text-[#1a56db]" />
                GitHub
              </a>
            </div>

            <form
              className="mt-8 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const name = (form.elements.namedItem("name") as HTMLInputElement).value;
                const message = (form.elements.namedItem("message") as HTMLInputElement).value;
                window.location.href = `mailto:${personalInfo.email}?subject=Message from ${name}&body=${encodeURIComponent(message)}`;
              }}
            >
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                required
                className="w-full rounded-lg border border-[#e0e7ff] px-4 py-3 text-sm text-[#0f172a] outline-none transition-colors focus:border-[#1a56db]"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows={4}
                required
                className="w-full resize-none rounded-lg border border-[#e0e7ff] px-4 py-3 text-sm text-[#0f172a] outline-none transition-colors focus:border-[#1a56db]"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#1a56db] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1648c0]"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#e0e7ff] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-[#475569]">
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
        <nav className="flex gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#475569] transition-colors hover:text-[#1a56db]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
