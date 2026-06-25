import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WorkExperience from "@/components/WorkExperience";
import LOR from "@/components/LOR";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import TechnicalSkills from "@/components/TechnicalSkills";
import Certifications from "@/components/Certifications";
import Education from "@/components/Education";
import Leadership from "@/components/Leadership";
import Contact, { Footer } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WorkExperience />
        <LOR />
        <Projects />
        <Services />
        <TechnicalSkills />
        <Certifications />
        <Education />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
