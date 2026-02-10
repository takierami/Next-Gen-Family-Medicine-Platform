import { Link } from 'react-router';
import { Calendar, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export default function CallToAction() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-blue-600 via-slate-blue-700 to-sage-green-700 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sage-green-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-slate-blue-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-white mb-6">Ready to Experience Better Healthcare?</h2>
          <p className="text-xl text-slate-blue-100 max-w-2xl mx-auto mb-10">
            Join thousands of families who trust FamilyCare for their health needs. 
            Book your first appointment today and discover the difference.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/book"
              className="inline-flex items-center px-8 py-4 bg-white text-slate-blue-700 rounded-full hover:shadow-2xl hover:scale-105 transition-all font-medium"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Schedule Appointment
            </Link>
            <a
              href="tel:415-782-9633"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white/10 transition-all font-medium"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Now: (415) 782-9633
            </a>
          </div>

          <p className="text-sm text-slate-blue-200 mt-8">
            Most insurance plans accepted • Same-day appointments available • Telehealth options
          </p>
        </motion.div>
      </div>
    </section>
  );
}