import { useState } from 'react';
import { motion } from 'motion/react';
import { services, Service } from '../data/services';
import { Info } from 'lucide-react';

const categories = ['All', 'Preventive', 'Acute', 'Pediatric'] as const;

export default function ServiceModules() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  const filteredServices = activeCategory === 'All' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-slate-blue-900 mb-4">Comprehensive Care Services</h2>
          <p className="text-xl text-slate-blue-600 max-w-2xl mx-auto">
            From preventive care to urgent treatment, we're here for every stage of your family's health journey.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full transition-all ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-slate-blue-600 to-slate-blue-700 text-white shadow-lg'
                  : 'bg-slate-blue-50 text-slate-blue-700 hover:bg-slate-blue-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              className="relative group"
            >
              <div className="h-full bg-white border-2 border-slate-blue-100 rounded-2xl p-6 hover:border-sage-green-400 hover:shadow-xl transition-all cursor-pointer">
                {/* Icon */}
                <div className="text-4xl mb-4">{service.icon}</div>

                {/* Category Badge */}
                <div className="inline-block px-3 py-1 bg-sage-green-100 text-sage-green-700 text-xs rounded-full mb-3">
                  {service.category}
                </div>

                {/* Title */}
                <h3 className="text-lg text-slate-blue-900 mb-2">{service.title}</h3>

                {/* Description */}
                <p className="text-sm text-slate-blue-600 mb-4">{service.description}</p>

                {/* Info Icon */}
                <div className="flex items-center text-xs text-sage-green-600">
                  <Info className="w-3 h-3 mr-1" />
                  <span>Hover for details</span>
                </div>

                {/* Tooltip on Hover */}
                {hoveredService === service.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute left-0 right-0 -bottom-2 translate-y-full z-10 bg-slate-blue-900 text-white p-4 rounded-xl shadow-2xl"
                  >
                    <div className="font-medium mb-2 text-sm">What to Expect:</div>
                    <p className="text-xs leading-relaxed opacity-90">{service.expectation}</p>
                    <div className="absolute -top-2 left-8 w-4 h-4 bg-slate-blue-900 transform rotate-45"></div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-slate-blue-600 mb-4">Don't see what you're looking for?</p>
          <a
            href="tel:555-123-4567"
            className="inline-flex items-center px-6 py-3 border-2 border-slate-blue-300 text-slate-blue-700 rounded-full hover:bg-slate-blue-50 transition-all"
          >
            Call Us: (555) 123-4567
          </a>
        </motion.div>
      </div>
    </section>
  );
}
