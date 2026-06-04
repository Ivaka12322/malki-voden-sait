import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Accommodation from './components/Accommodation';
import Amenities from './components/Amenities';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useScrollReveal();

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Accommodation />
      <Amenities />
      <Contact />
      <Footer />
    </>
  );
}
