import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Extracurriculars from '@/components/Extracurriculars';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Extracurriculars />
        <Skills />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
