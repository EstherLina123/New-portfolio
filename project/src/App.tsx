import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Interests from './components/Interests';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Nav />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Skills />
      <Interests />
      <Resume />
      <Contact />
      <Footer />
    </div>
  );
}
