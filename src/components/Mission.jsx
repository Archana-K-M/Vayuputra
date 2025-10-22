import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Mission = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-28 px-4 md:px-10 bg-black border-t border-orange-500/20">
      {/* Geometric pattern background */}
      <div className="absolute inset-0 opacity-5 [background:radial-gradient(circle_at_center,orange_0%,transparent_20%)]"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-4xl mx-auto relative z-10"
      >
        <div className="flex flex-col items-center mb-12">
          <div className="w-16 h-1 bg-orange-500 mb-4"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500 text-center">Our Mission</h2>
          <div className="w-16 h-1 bg-orange-500 mt-4"></div>
        </div>
        
        <div className="space-y-6 text-lg text-white/90 text-center max-w-3xl mx-auto">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi facilis quae natus ipsa blanditiis reiciendis nobis esse sapiente, officiis commodi qui laudantium inventore placeat illo, rerum velit officia. Ab, neque.
          </p>
        </div>

        {/* Icon grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {[
            { icon: "🛡️", title: "Lorem Ipsum" },
            { icon: "⚡", title: "Lorem Ipsum" },
            { icon: "🌍", title: "Lorem Ipsum" },
            { icon: "🤝", title: "Lorem Ipsum" }
          ].map((item, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center p-6 bg-black/50 border-3 border-orange-500/20 rounded-xl"
            >
              <motion.span className="text-3xl mb-3" whileHover={{ scale: 1.5, rotate: 5 }}>{item.icon}</motion.span>
              <h3 className="text-orange-500 font-medium">{item.title}</h3>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Mission;
