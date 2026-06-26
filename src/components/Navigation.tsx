import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface NavigationProps {
  onBookNow: () => void;
}

export default function Navigation({ onBookNow }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6">
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 300, damping: 30, mass: 0.8 }}
        className={`max-w-7xl mx-auto transition-all duration-300 ${
          isMobileMenuOpen
            ? 'rounded-3xl bg-gray-900/95 backdrop-blur-lg shadow-2xl shadow-cyan-500/20 px-6 py-6'
            : `rounded-full ${
                isScrolled
                  ? 'bg-gray-900/95 backdrop-blur-lg shadow-2xl shadow-cyan-500/20 px-8 py-4'
                  : 'bg-transparent px-6 py-4'
              }`
        }`}
      >
        <div className="flex items-center justify-between">
          <button onClick={() => scrollToSection('hero')} className="text-2xl font-black tracking-tighter">
            <span className="bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text">
              SELECT
            </span>
            <span className="text-white ml-2">EVENTS</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-cyan-400 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-cyan-400 transition-colors">
              Our Services
            </button>
            <button
              onClick={onBookNow}
              className="bg-gradient-to-r from-cyan-500 to-pink-500 text-white px-6 py-2 rounded-full font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              Book Now
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden mt-4 pt-4 space-y-4 border-t border-cyan-500/20"
          >
            <button onClick={() => scrollToSection('about')} className="block text-gray-300 hover:text-cyan-400 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="block text-gray-300 hover:text-cyan-400 transition-colors">
              Our Services
            </button>
            <button
              onClick={onBookNow}
              className="w-full bg-gradient-to-r from-cyan-500 to-pink-500 text-white px-6 py-2 rounded-full font-bold"
            >
              Book Now
            </button>
          </motion.div>
        )}
      </motion.div>
    </nav>
  );
}
