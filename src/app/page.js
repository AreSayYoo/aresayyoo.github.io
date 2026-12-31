import About from "../components/About";
import AiWork from "../components/AiWork";
import Contact from "../components/Contact";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Skills from "../components/Skills";

export default function Home() {
  return (
    <main className="home-page">
      <Hero />
      <AiWork />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
