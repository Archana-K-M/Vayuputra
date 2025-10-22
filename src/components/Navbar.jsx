import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:flex bg-black shadow-md shadow-orange-500/30 py-5 px-6 justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl md:text-3xl font-bold text-orange-500">LOGO</h1>
        <ul className="flex gap-8 text-white">
          <li className="hover:text-orange-500 transition-colors md:text-xl font-bold">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-orange-500 transition-colors md:text-xl font-bold">
            <Link to="/team">Team</Link>
          </li>
          <li className="hover:text-orange-500 transition-colors md:text-xl font-bold">
            <Link to="/events">Events</Link>
          </li>
          <li className="hover:text-orange-500 transition-colors md:text-xl font-bold">
            <Link to="/support">Support Us</Link>
          </li>
        </ul>
      </nav>

      {/* Mobile Navbar */}
      <nav className="md:hidden bg-black shadow-lg shadow-orange-500/50 py-4 px-6 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl font-bold text-orange-500">LOGO</h1>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
          <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="md:hidden bg-black/95 fixed inset-0 z-40 pt-20 px-6"
          >
          <ul className="flex flex-col gap-6 text-white text-xl">
            <li>
              <Link 
                to="/" 
                className="block py-3 hover:text-orange-500 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/team" 
                className="block py-3 hover:text-orange-500 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Team
              </Link>
            </li>
            <li>
              <Link 
                to="/events" 
                className="block py-3 hover:text-orange-500 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Events
              </Link>
            </li>
            <li>
              <Link 
                to="/support" 
                className="block py-3 hover:text-orange-500 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Support Us
              </Link>
            </li>
          </ul>
        </motion.div>
        
      )}
    </>
  );
};

export default Navbar;
