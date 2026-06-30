import { useEffect, useState } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import LoadingScreen from './components/ui/LoadingScreen';
import ScrollProgressBar from './components/ui/ScrollProgressBar';
import BackToTop from './components/ui/BackToTop';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import FeaturedDishes from './components/sections/FeaturedDishes';
import About from './components/sections/About';
import WhyChooseUs from './components/sections/WhyChooseUs';
import DiningExperience from './components/sections/DiningExperience';
import Chefs from './components/sections/Chefs';
import Gallery from './components/sections/Gallery';
import Reservations from './components/sections/Reservations';
import Testimonials from './components/sections/Testimonials';
import Location from './components/sections/Location';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [loading]);

  return (
    <ThemeProvider>
      <LoadingScreen show={loading} />
      <ScrollProgressBar />
      <div className="bg-bone dark:bg-ink min-h-screen transition-colors duration-500">
        <Navbar />
        <main>
          <Hero />
          <FeaturedDishes />
          <About />
          <WhyChooseUs />
          <DiningExperience />
          <Chefs />
          <Gallery />
          <Reservations />
          <Testimonials />
          <Location />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}

export default App;
