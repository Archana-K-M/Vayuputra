import HeroSection from '../components/HeroSection';
import About from '../components/About';
import Mission from '../components/Mission';
import Vision from '../components/Vision';
import Gallery from '../components/Gallery';

const Home = () => {
  return (
    <div className="bg-white">
      <HeroSection />
      <About />
      <Mission />
      <Vision />
      <Gallery />
    </div>
  );
};

export default Home;
