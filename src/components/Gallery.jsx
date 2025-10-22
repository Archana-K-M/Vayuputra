import { useState, useEffect, useRef } from 'react';
import { FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [direction, setDirection] = useState(1);
  const intervalRef = useRef(null);
  
  const carouselItems = [
    {
      id: 1,
      title: "Drone Workshop",
      description: "Learn the basics of drone technology",
      image: "/img1.jpg"
    },
    {
      id: 2,
      title: "Tech Expo 2023",
      description: "Showcasing our latest drone innovations",
      image: "/img2.jpg"
    },
    {
      id: 3,
      title: "Team Vayuputra",
      description: "Our team at the national championships",
      image: "/img3.jpg"
    }
  ];

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev === carouselItems.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev === 0 ? carouselItems.length - 1 : prev - 1));
  };

  // Auto-scroll
  useEffect(() => {
    const startInterval = () => {
      intervalRef.current = setInterval(() => {
        if (!isHovered) {
          nextSlide();
        }
      }, 3000);
    };

    startInterval();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isHovered]);

  return (
    <section className="relative py-28 px-4 md:px-10 bg-black">
      {/* Subtle orange gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/6 to-transparent pointer-events-none"></div>
      {/* Diagonal pattern */}
      <div className="absolute inset-0 opacity-10 [background:repeating-linear-gradient(-45deg,transparent,transparent_10px,orange_10px,orange_12px)]"></div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-4"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500">Our Gallery</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mt-4"></div>
        </div>
        
        <div 
          className="relative h-64 md:h-[500px] rounded-lg border border-orange-500/30 overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentSlide}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? '100%' : '-100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? '-100%' : '100%' }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="absolute w-full h-full"
            >
              <img 
                src={carouselItems[currentSlide].image} 
                alt={carouselItems[currentSlide].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                <h3 className="text-2xl font-bold text-white">{carouselItems[currentSlide].title}</h3>
                <p className="text-orange-100">{carouselItems[currentSlide].description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          
          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-orange-500 p-3 rounded-full backdrop-blur-sm transition-all duration-300 z-10"
          >
            <FiArrowLeft className="text-white text-2xl" />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-orange-500 p-3 rounded-full backdrop-blur-sm transition-all duration-300 z-10"
          >
            <FiArrowRight className="text-white text-2xl" />
          </button>
          
          {/* Indicators */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
            {carouselItems.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentSlide ? 1 : -1);
                  setCurrentSlide(index);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-orange-500 w-6' : 'bg-white/50'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
