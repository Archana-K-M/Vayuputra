import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Vision = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-28 px-4 md:px-10 bg-black border-t border-orange-500/20">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-25 [background:radial-gradient(circle_at_center,orange_0%,transparent_75%)]"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto relative z-10"
      >
        {/* Section header */}
        <div className="flex flex-col items-center mb-16">
          <div className="w-24 h-1 bg-orange-500 mb-4"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500 text-center px-6">
            Our Vision
          </h2>
          <div className="w-24 h-1 bg-orange-500 mt-4"></div>
        </div>
        
        {/* Vision */}
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Lorem Ipsum",
              content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non nisi tempora earum accusamus eius beatae. Error, laudantium alias!"
            },
            {
              title: "Lorem Ipsum",
              content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non nisi tempora earum accusamus eius beatae. Error, laudantium alias!"
            },
            {
              title: "Lorem Ipsum",
              content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non nisi tempora earum accusamus eius beatae. Error, laudantium alias!"
            },
            {
              title: "Lorem Ipsum",
              content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non nisi tempora earum accusamus eius beatae. Error, laudantium alias!"
            }
          ].map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="p-6 border-l-4 border-orange-500 bg-black/30 hover:bg-black/50 transition-colors"
            >
              <h3 className="text-xl font-bold text-orange-500 mb-3">{point.title}</h3>
              <p className="text-white/90">{point.content}</p>
            </motion.div>
          ))}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-white/80 italic">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non nisi tempora earum accusamus eius beatae. Error, laudantium alias! Iure aliquam quidem non debitis veniam nulla, aspernatur praesentium natus odio voluptates!
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Vision;
