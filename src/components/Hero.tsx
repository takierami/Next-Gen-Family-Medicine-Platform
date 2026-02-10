import { Link } from 'react-router';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-blue-50 via-white to-sage-green-50 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-sage-green-200/30 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-4 py-2 bg-sage-green-100 rounded-full mb-6">
              <span className="pulse-dot w-2 h-2 bg-sage-green-500 rounded-full mr-2"></span>
              <span className="text-sm text-sage-green-700 font-medium">Taking New Patients in San Francisco</span>
            </div>

            <h1 className="text-slate-blue-900 mb-6">
              Modern Care.<br />
              Traditional Values.
            </h1>

            <p className="text-xl text-slate-blue-600 mb-8 leading-relaxed">
              Experience healthcare that combines cutting-edge technology with the personal touch of family medicine. 
              Same-day appointments available.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                to="/book"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-slate-blue-600 to-slate-blue-700 text-white rounded-full hover:shadow-xl hover:scale-105 transition-all"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Appointment
              </Link>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-slate-blue-300 text-slate-blue-700 rounded-full hover:bg-slate-blue-50 transition-all"
              >
                Explore Services
              </a>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3 p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-blue-100">
                <Clock className="w-5 h-5 text-sage-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium text-slate-blue-900">Next Available</div>
                  <div className="text-sm text-slate-blue-600">Today at 2:00 PM</div>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-blue-100">
                <MapPin className="w-5 h-5 text-sage-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium text-slate-blue-900">Location</div>
                  <div className="text-sm text-slate-blue-600">Downtown SF & Telehealth</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80"
                alt="Modern medical clinic interior"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-blue-900/20 to-transparent"></div>
            </div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 border border-slate-blue-100"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-sage-green-100 flex items-center justify-center">
                  <span className="text-2xl">⭐</span>
                </div>
                <div>
                  <div className="text-2xl font-semibold text-slate-blue-900">4.9/5</div>
                  <div className="text-sm text-slate-blue-600">Patient Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
