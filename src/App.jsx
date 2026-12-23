import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Hackathons from './components/Hackathons';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="tech-grid-bg" style={{ minHeight: '100vh', position: 'relative' }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Hackathons />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
