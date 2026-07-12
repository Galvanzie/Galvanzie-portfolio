import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Services from './components/Services';
import { About, Contact } from './components/AboutContact';

function App() {
  return (
    <div className="bg-[#060606] text-white noise min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <Testimonials />
        <About />
        <Services />
        <Contact />
      </main>
    </div>
  );
}

export default App;
