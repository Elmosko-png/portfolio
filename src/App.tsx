import { About } from './components/About.tsx';
import { Contact } from './components/Contact.tsx';
import { Experience } from './components/Experience.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { Projects } from './components/Projects.tsx';
import { Skills } from './components/Skills.tsx';

/** One scrolling page. Section copy lives in src/data/profile.ts. */
export function App() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content">
        <div className="wrap">
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <About />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
