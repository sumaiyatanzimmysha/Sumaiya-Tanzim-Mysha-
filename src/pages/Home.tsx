import Hero from '../components/Hero';
import Stats from '../components/Stats';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Services from '../components/Services';
import Process from '../components/Process';
import WhyWorkWithMe from '../components/WhyWorkWithMe';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Process />
      <WhyWorkWithMe />
      <Contact />
    </>
  );
}
