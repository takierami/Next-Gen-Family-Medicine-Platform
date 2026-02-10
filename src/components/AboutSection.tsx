import { motion } from 'motion/react';
import { Shield, Heart, Users, Award } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Privacy-First Care',
    description: 'HIPAA-compliant systems with end-to-end encryption for all patient data.'
  },
  {
    icon: Heart,
    title: 'Patient-Centered',
    description: 'We take time to listen and create personalized treatment plans.'
  },
  {
    icon: Users,
    title: 'Family Focus',
    description: 'Comprehensive care for patients of all ages, from newborns to seniors.'
  },
  {
    icon: Award,
    title: 'Nationally Recognized',
    description: 'All providers are board-certified with decades of combined experience.'
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-slate-blue-900 mb-6">Healthcare That Puts You First</h2>
            <p className="text-lg text-slate-blue-600 leading-relaxed mb-6">
              At FamilyCare Medical Group, we believe healthcare should be accessible, personal, and built on trust. 
              Our team combines the latest medical technology with the warmth and attention of old-fashioned family medicine.
            </p>
            <p className="text-lg text-slate-blue-600 leading-relaxed mb-8">
              Whether you need a routine checkup, urgent care, or ongoing management of chronic conditions, 
              we're here to support your family's health journey every step of the way.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-sage-green-50 p-6 rounded-2xl border border-sage-green-200">
                <div className="text-3xl font-semibold text-sage-green-700 mb-1">15+</div>
                <div className="text-sm text-slate-blue-600">Years Serving SF</div>
              </div>
              <div className="bg-sage-green-50 p-6 rounded-2xl border border-sage-green-200">
                <div className="text-3xl font-semibold text-sage-green-700 mb-1">10K+</div>
                <div className="text-sm text-slate-blue-600">Patients Served</div>
              </div>
              <div className="bg-sage-green-50 p-6 rounded-2xl border border-sage-green-200">
                <div className="text-3xl font-semibold text-sage-green-700 mb-1">4.9/5</div>
                <div className="text-sm text-slate-blue-600">Patient Satisfaction</div>
              </div>
              <div className="bg-sage-green-50 p-6 rounded-2xl border border-sage-green-200">
                <div className="text-3xl font-semibold text-sage-green-700 mb-1">24h</div>
                <div className="text-sm text-slate-blue-600">Lab Results Turnaround</div>
              </div>
            </div>
          </motion.div>

          {/* Right Features */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-4 p-6 bg-slate-blue-50 rounded-2xl hover:bg-slate-blue-100 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-slate-blue-600 to-sage-green-600 rounded-xl flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg text-slate-blue-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-blue-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
