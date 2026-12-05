import './App.css';
import type { JSX } from 'react';
import Navbar from './components/Navbar/Navbar';
import About from './components/About/About';
import Toolkit from './components/Toolkit/Toolkit';
import Services from './components/Services/Services';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Blog from './components/Blog/Blog';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

function App(): JSX.Element {
  return (
    <>
      <a
        href="#top"
        className="fixed left-4 top-3 z-50 -translate-y-24 rounded-lg bg-cyan px-4 py-2 font-medium text-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="top" className="mx-auto max-w-content px-6">
        <About />
        <Toolkit />
        <Services />
        <Experience />
        <Projects />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
