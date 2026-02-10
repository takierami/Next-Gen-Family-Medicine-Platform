import { motion } from 'motion/react';
import PatientIntakeForm from '../components/PatientIntakeForm';
import { Link } from 'react-router';
import { ArrowLeft, Phone, MessageCircle } from 'lucide-react';

export default function BookAppointment() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-blue-50 via-white to-sage-green-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center text-slate-blue-600 hover:text-slate-blue-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-slate-blue-900 mb-4">Book Your Appointment</h1>
          <p className="text-xl text-slate-blue-600 max-w-2xl mx-auto mb-8">
            Complete the form below and we'll contact you within 24 hours to confirm your appointment.
          </p>

          {/* Quick Contact Options */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center text-sm text-slate-blue-600">
              <Phone className="w-4 h-4 mr-2 text-sage-green-600" />
              <span>Prefer to call?</span>
              <a href="tel:415-782-9633" className="ml-1 text-sage-green-600 font-medium hover:underline">
                (415) 782-9633
              </a>
            </div>
            <div className="flex items-center text-sm text-slate-blue-600">
              <MessageCircle className="w-4 h-4 mr-2 text-sage-green-600" />
              <span>Live chat available 8 AM - 6 PM</span>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <PatientIntakeForm />
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          <div className="text-center p-6 bg-white rounded-2xl border border-slate-blue-100">
            <div className="text-3xl mb-2">🔒</div>
            <div className="text-sm font-medium text-slate-blue-900">HIPAA Compliant</div>
            <div className="text-xs text-slate-blue-600 mt-1">Your data is secure</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl border border-slate-blue-100">
            <div className="text-3xl mb-2">⚡</div>
            <div className="text-sm font-medium text-slate-blue-900">Fast Response</div>
            <div className="text-xs text-slate-blue-600 mt-1">24-hour confirmation</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl border border-slate-blue-100">
            <div className="text-3xl mb-2">✨</div>
            <div className="text-sm font-medium text-slate-blue-900">Easy Scheduling</div>
            <div className="text-xs text-slate-blue-600 mt-1">Simple 3-step process</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}