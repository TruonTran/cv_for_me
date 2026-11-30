import { LangProvider } from "./i18n/LangContext";
import { Header } from "./components/Header";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Certificates } from "./sections/Certificates";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";


export default function App() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  );
}
