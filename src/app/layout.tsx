import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Yarab Bumber | Data & Business Analyst",
  description:
    "Portfolio of Yarab Bumber — Data & Business Analyst specializing in Python, SQL, Power BI, and Machine Learning. ETL pipelines, BI dashboards, and ML-driven forecasting.",
  keywords: [
    "Data Analyst",
    "Business Analyst",
    "Power BI",
    "Python",
    "SQL",
    "Machine Learning",
    "Yarab Bumber",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
