import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Bestsellers from './components/Bestsellers';
import Story from './components/Story';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import Cta from './components/Cta';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Bestsellers />
        <Story />
        <Process />
        <Testimonials />
        <Location />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

export default App;
