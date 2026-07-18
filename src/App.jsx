import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import FeaturedCoffee from './components/FeaturedCoffee.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import AboutUs from './components/AboutUs.jsx';
import PopularMenu from './components/PopularMenu.jsx';
import Testimonials from './components/Testimonials.jsx';
import Gallery from './components/Gallery.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="min-h-screen bg-background text-ink font-body">
      <Navbar />
      <main>
        <Hero />
        <FeaturedCoffee />
        <WhyChooseUs />
        <AboutUs />
        <PopularMenu />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
