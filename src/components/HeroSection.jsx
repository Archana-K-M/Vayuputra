import { motion } from 'framer-motion';
import DroneViewer from './DroneViewer';

const HeroSection = () => {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-evenly min-h-screen px-4 md:px-10 pt-0 pb-0 bg-black overflow-hidden">
      {/* Left side - Text content */}
      <div className="md:w-1/2 space-y-6 text-center md:text-left mb-0 z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-orange-500"
        >
          Vayuputra
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:text-2xl text-white max-w-md"
        >
          Lorem ipsum dolor sit, amet consectetur adipisicing elit.
        </motion.p>
        <motion.a
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-5 px-8 py-3 hover:bg-orange-500 hover:text-white text-orange-500 font-bold rounded-lg border border-orange-600 transition-colors duration-300 text-lg cursor-pointer inline-block"
          href={'#about'}
        >
          Explore More
        </motion.a>
      </div>

      {/* Right side */}
      <div className="md:w-1/2 w-full h-[50vh] md:h-[90vh] relative">
        {/* Orange half-circle background */}
        <div className="absolute top-1/2 -translate-y-1/2 w-[100%] h-[100%] md:w-[150%] md:h-[120%] rounded-full bg-orange-500 overflow-hidden">
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-l from-black via-black/60 to-transparent"></div>
        </div>
        
        {/* Drone container */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <div className="w-full h-full">
            <DroneViewer />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
