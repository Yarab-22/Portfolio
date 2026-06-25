"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { certifications } from "@/data/portfolio";

/* Inline SVG logos for each provider — kept minimal for performance */
function GoogleLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function CourseLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L2 7l10 5 10-5-10-5z" fill="#0056D2"/>
      <path d="M2 17l10 5 10-5" stroke="#0056D2" strokeWidth="2" fill="none"/>
      <path d="M2 12l10 5 10-5" stroke="#0056D2" strokeWidth="2" fill="none"/>
    </svg>
  );
}

function DatabricksLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L2 7.5v9L12 22l10-5.5v-9L12 2z" fill="#FF3621"/>
      <path d="M12 7L7 9.75v5.5L12 18l5-2.75v-5.5L12 7z" fill="#fff" fillOpacity="0.4"/>
    </svg>
  );
}

function DeloitteLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="#86BC25"/>
      <path d="M8 12h8M12 8v8" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function MicrosoftLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="9" height="9" fill="#F25022"/>
      <rect x="13" y="2" width="9" height="9" fill="#7FBA00"/>
      <rect x="2" y="13" width="9" height="9" fill="#00A4EF"/>
      <rect x="13" y="13" width="9" height="9" fill="#FFB900"/>
    </svg>
  );
}

function IBMLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="2" fill="#054ADA"/>
      <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold" fontFamily="Arial">IBM</text>
    </svg>
  );
}

function UdemyLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="#A435F0"/>
      <path d="M10 8l6 4-6 4V8z" fill="#fff"/>
    </svg>
  );
}

const providerLogos: Record<string, React.ComponentType<{ className?: string }>> = {
  google: GoogleLogo,
  coursera: CourseLogo,
  databricks: DatabricksLogo,
  deloitte: DeloitteLogo,
  microsoft: MicrosoftLogo,
  ibm: IBMLogo,
  udemy: UdemyLogo,
};

export default function Certifications() {
  return (
    <section id="certifications" className="gradient-section py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#0f172a] sm:text-4xl">
            Certifications &amp;{" "}
            <span className="text-[#1a56db]">Credentials</span>
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => {
            const Logo = providerLogos[cert.provider] || providerLogos.google;
            return (
              <motion.a
                key={cert.name}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="card-shadow group flex items-start gap-4 rounded-2xl bg-white p-5 transition-transform hover:-translate-y-1"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eef2ff] p-2">
                  <Logo className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[#0f172a] group-hover:text-[#1a56db]">
                    {cert.name}
                  </p>
                  <p className="mt-1 text-sm text-[#475569]">{cert.issuer}</p>
                </div>
                <ExternalLink
                  size={16}
                  className="shrink-0 text-[#94a3b8] transition-colors group-hover:text-[#1a56db]"
                />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
