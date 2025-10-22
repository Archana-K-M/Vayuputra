import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id='about' className="relative py-28 px-4 md:px-10 bg-black border-t border-orange-500/20">
      {/* Subtle orange gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/6 to-transparent pointer-events-none"></div>
      
      {/* Diagonal pattern */}
      <div className="absolute inset-0 opacity-10 [background:repeating-linear-gradient(-45deg,transparent,transparent_10px,orange_10px,orange_12px)]"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto relative z-10"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-1 bg-orange-500"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500">About Us</h2>
        </div>
        
        <div className="space-y-6 text-lg text-white/90">
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Architecto dolorem quia eos, distinctio maxime earum sunt voluptates repellendus repellat eum delectus! Natus dicta dignissimos ipsa officiis quae possimus minus cum?
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {[
            { value: "XX", label: "Lorem Ipsum" },
            { value: "XX", label: "Lorem Ipsum" },
            { value: "XX", label: "Lorem Ipsum" },
            { value: "XX", label: "Lorem Ipsum" }
          ].map((stat, index) => (
            <div key={index} className="p-4 border-2 border-orange-500/20 rounded-lg">
              <p className="text-2xl font-bold text-orange-500">{stat.value}</p>
              <p className="text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
