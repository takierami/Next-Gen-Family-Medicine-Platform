import { Link } from 'react-router';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-blue-500 to-sage-green-500 flex items-center justify-center">
              <span className="text-white font-semibold text-lg">FC</span>
            </div>
            <div>
              <div className="font-serif text-xl text-slate-blue-900">FamilyCare</div>
              <div className="text-xs text-slate-blue-600 -mt-1">Medical Group</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('services')}
              className="text-slate-blue-700 hover:text-slate-blue-900 transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('providers')}
              className="text-slate-blue-700 hover:text-slate-blue-900 transition-colors"
            >
              Our Providers
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-slate-blue-700 hover:text-slate-blue-900 transition-colors"
            >
              About Us
            </button>
            <a href="tel:415-782-9633" className="flex items-center text-slate-blue-700 hover:text-slate-blue-900 transition-colors">
              <Phone className="w-4 h-4 mr-1" />
              (415) 782-9633
            </a>
            <Link
              to="/book"
              className="flex items-center px-6 py-3 bg-gradient-to-r from-slate-blue-600 to-slate-blue-700 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-blue-50 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-blue-100 bg-white"
          >
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection('services')}
                className="block w-full text-left py-2 text-slate-blue-700 hover:text-slate-blue-900"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('providers')}
                className="block w-full text-left py-2 text-slate-blue-700 hover:text-slate-blue-900"
              >
                Our Providers
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left py-2 text-slate-blue-700 hover:text-slate-blue-900"
              >
                About Us
              </button>
              <a href="tel:415-782-9633" className="flex items-center py-2 text-slate-blue-700">
                <Phone className="w-4 h-4 mr-2" />
                (415) 782-9633
              </a>
              <Link
                to="/book"
                className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-slate-blue-600 to-slate-blue-700 text-white rounded-full"
                onClick={() => setIsOpen(false)}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}