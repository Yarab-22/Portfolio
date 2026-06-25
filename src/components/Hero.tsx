"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, BarChart3, Download, Trophy } from "lucide-react";
import { brandLogos, heroStats, personalInfo } from "@/data/portfolio";

const statIcons = {
  chart: BarChart3,
  target: Trophy,
  cert: Award,
};

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-gradient relative min-h-screen overflow-hidden pt-28 pb-16"
    >
      <div className="pointer-events-none absolute -right-20 top-32 h-72 w-72 rounded-full bg-[#3b82f6]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-20 h-56 w-56 rounded-full bg-[#1a56db]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#1a56db]">
            Portfolio
          </p>
          <h1 className="font-[family-name:var(--font-poppins)] text-4xl font-bold leading-tight text-[#0f172a] sm:text-5xl lg:text-[56px]">
            Hi! I Am{" "}
            <span className="text-[#1a56db]">{personalInfo.name.split(" ")[0]}</span>{" "}
            {personalInfo.name.split(" ")[1]}
          </h1>
          <p className="mt-4 text-lg font-semibold leading-snug text-[#0f172a]">
            {personalInfo.heroSubheadline}
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#475569]">
            {personalInfo.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-[#1a56db] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1648c0]"
            >
              Let&apos;s Connect
            </a>
            <a
              href={personalInfo.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[#1a56db] px-7 py-3 text-sm font-semibold text-[#1a56db] transition-colors hover:bg-[#1a56db]/5"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>
        </motion.div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto flex h-80 w-72 items-end justify-center sm:h-96 sm:w-80"
          >
            <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-[#1a56db] to-[#3b82f6] opacity-20" />
            <div className="relative h-full w-full overflow-hidden rounded-[40px] bg-gradient-to-br from-[#eef2ff] to-[#e0e7ff]">
              <Image
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 288px, 320px"
              />
            </div>

            {heroStats.map((stat, i) => {
              const Icon = statIcons[stat.icon as keyof typeof statIcons];
              const positions = [
                "absolute -left-4 top-8 sm:-left-16",
                "absolute -right-2 bottom-24 sm:-right-12",
                "absolute -right-4 top-4 sm:-right-8",
              ];
              const animations = [
                "animate-float",
                "animate-float-delayed",
                "animate-float-slow",
              ];
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
                  className={`${positions[i]} ${animations[i]} card-shadow max-w-[200px] rounded-2xl bg-white p-4`}
                >
                  <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef2ff]">
                    <Icon size={16} className="text-[#1a56db]" />
                  </div>
                  <p className="text-xs font-bold text-[#0f172a]">{stat.label}</p>
                  <p className="mt-0.5 text-[10px] text-[#475569]">
                    {stat.sublabel}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-6">
        <p className="mb-6 text-center text-sm font-semibold uppercase tracking-wider text-[#475569]">
          Certified Through
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {brandLogos.map((brand) => (
            <span
              key={brand}
              className="text-lg font-bold text-[#94a3b8] transition-colors hover:text-[#64748b]"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
