import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Hackathons from './components/Hackathons';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';
import Preloader from './components/Preloader';

export default function App() {
  return (
    <div className="tech-grid-bg" style={{ minHeight: '100vh', position: 'relative' }}>
      <Preloader />
      <CursorGlow />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <TechStack />
        <Hackathons />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
