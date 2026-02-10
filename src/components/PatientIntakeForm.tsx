import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Clock, 
  Video, 
  Building2,
  CheckCircle,
  Shield,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

interface FormData {
  // Step 1: Patient Info
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  zipCode: string;
  // Step 2: Appointment Type
  visitType: 'in-person' | 'telehealth';
  appointmentReason: string;
  provider: string;
  // Step 3: Schedule
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

const initialFormData: FormData = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  email: '',
  phone: '',
  zipCode: '',
  visitType: 'in-person',
  appointmentReason: '',
  provider: '',
  preferredDate: '',
  preferredTime: '',
  notes: ''
};

const appointmentReasons = [
  'Annual Physical',
  'Sick Visit',
  'Follow-up Appointment',
  'Urgent Care',
  'Vaccination',
  'Lab Results Review',
  'Pediatric Checkup',
  'Other'
];

const providers = [
  'Dr. Sarah Chen',
  'Dr. Michael Rodriguez',
  'Dr. Emily Thompson',
  'Dr. James Okonkwo',
  'No Preference'
];

const timeSlots = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM'
];

export default function PatientIntakeForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isValidatingZip, setIsValidatingZip] = useState(false);
  const [zipValidated, setZipValidated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateZipCode = async () => {
    if (formData.zipCode.length === 5) {
      setIsValidatingZip(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsValidatingZip(false);
      setZipValidated(true);
    }
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsComplete(true);
  };

  const isStep1Valid = formData.firstName && formData.lastName && formData.email && formData.phone && zipValidated;
  const isStep2Valid = formData.appointmentReason && formData.provider;
  const isStep3Valid = formData.preferredDate && formData.preferredTime;

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center py-16"
      >
        <div className="w-20 h-20 bg-sage-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-slate-blue-900 mb-4">Appointment Requested!</h2>
        <p className="text-lg text-slate-blue-600 mb-8">
          Thank you, {formData.firstName}! We've received your appointment request and will contact you within 24 hours to confirm.
        </p>
        <div className="bg-slate-blue-50 rounded-2xl p-6 text-left max-w-md mx-auto">
          <h3 className="text-lg text-slate-blue-900 mb-4">Request Summary</h3>
          <div className="space-y-2 text-sm text-slate-blue-600">
            <div className="flex justify-between">
              <span>Type:</span>
              <span className="font-medium">{formData.visitType === 'in-person' ? 'In-Person' : 'Telehealth'}</span>
            </div>
            <div className="flex justify-between">
              <span>Reason:</span>
              <span className="font-medium">{formData.appointmentReason}</span>
            </div>
            <div className="flex justify-between">
              <span>Provider:</span>
              <span className="font-medium">{formData.provider}</span>
            </div>
            <div className="flex justify-between">
              <span>Date:</span>
              <span className="font-medium">{formData.preferredDate}</span>
            </div>
            <div className="flex justify-between">
              <span>Time:</span>
              <span className="font-medium">{formData.preferredTime}</span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3].map((stepNum) => (
            <div key={stepNum} className="flex items-center flex-1">
              <div className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    step >= stepNum
                      ? 'bg-gradient-to-r from-slate-blue-600 to-sage-green-600 text-white'
                      : 'bg-slate-blue-100 text-slate-blue-400'
                  }`}
                >
                  {step > stepNum ? <CheckCircle className="w-5 h-5" /> : stepNum}
                </div>
                <div className="ml-3 text-sm">
                  <div className={`font-medium ${step >= stepNum ? 'text-slate-blue-900' : 'text-slate-blue-400'}`}>
                    {stepNum === 1 && 'Patient Info'}
                    {stepNum === 2 && 'Appointment Type'}
                    {stepNum === 3 && 'Schedule'}
                  </div>
                </div>
              </div>
              {stepNum < 3 && (
                <div className={`flex-1 h-1 mx-4 rounded ${step > stepNum ? 'bg-sage-green-400' : 'bg-slate-blue-100'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Patient Info */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl shadow-xl p-8 border border-slate-blue-100"
          >
            <h3 className="text-2xl text-slate-blue-900 mb-6">Patient Information</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* First Name */}
              <div>
                <label className="block text-sm font-medium text-slate-blue-700 mb-2">
                  First Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-blue-400" />
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => updateFormData('firstName', e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-blue-200 rounded-xl focus:border-sage-green-500 focus:outline-none transition-colors"
                    placeholder="John"
                  />
                </div>
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-sm font-medium text-slate-blue-700 mb-2">
                  Last Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-blue-400" />
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => updateFormData('lastName', e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-blue-200 rounded-xl focus:border-sage-green-500 focus:outline-none transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              {/* Date of Birth */}
              <div>
                <label className="block text-sm font-medium text-slate-blue-700 mb-2">
                  Date of Birth *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-blue-400" />
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-blue-200 rounded-xl focus:border-sage-green-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-blue-700 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-blue-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-blue-200 rounded-xl focus:border-sage-green-500 focus:outline-none transition-colors"
                    placeholder="john.doe@email.com"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-slate-blue-700 mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-blue-400" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateFormData('phone', e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-blue-200 rounded-xl focus:border-sage-green-500 focus:outline-none transition-colors"
                    placeholder="(415) 782-9633"
                  />
                </div>
              </div>

              {/* ZIP Code */}
              <div>
                <label className="block text-sm font-medium text-slate-blue-700 mb-2">
                  ZIP Code *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-blue-400" />
                  <input
                    type="text"
                    value={formData.zipCode}
                    onChange={(e) => {
                      updateFormData('zipCode', e.target.value);
                      setZipValidated(false);
                    }}
                    onBlur={validateZipCode}
                    maxLength={5}
                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-blue-200 rounded-xl focus:border-sage-green-500 focus:outline-none transition-colors"
                    placeholder="94103"
                  />
                  {isValidatingZip && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <div className="w-5 h-5 border-2 border-sage-green-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                  {zipValidated && (
                    <CheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage-green-500" />
                  )}
                </div>
                {isValidatingZip && (
                  <p className="text-xs text-sage-green-600 mt-1">Checking availability in {formData.zipCode}...</p>
                )}
                {zipValidated && (
                  <p className="text-xs text-sage-green-600 mt-1">✓ We serve your area!</p>
                )}
              </div>
            </div>

            {/* Privacy Badge */}
            <div className="flex items-center justify-center space-x-2 text-sm text-slate-blue-600 bg-slate-blue-50 rounded-xl p-4 mb-6">
              <Shield className="w-5 h-5 text-sage-green-600" />
              <span>All data is encrypted and HIPAA-compliant</span>
            </div>

            <button
              onClick={handleNext}
              disabled={!isStep1Valid}
              className="w-full flex items-center justify-center px-8 py-4 bg-gradient-to-r from-slate-blue-600 to-slate-blue-700 text-white rounded-full hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Continue to Appointment Type
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </motion.div>
        )}

        {/* Step 2: Appointment Type */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl shadow-xl p-8 border border-slate-blue-100"
          >
            <h3 className="text-2xl text-slate-blue-900 mb-6">Appointment Details</h3>

            {/* Visit Type Toggle */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-blue-700 mb-3">
                Visit Type
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => updateFormData('visitType', 'in-person')}
                  className={`flex items-center justify-center space-x-3 p-6 rounded-2xl border-2 transition-all ${
                    formData.visitType === 'in-person'
                      ? 'border-sage-green-500 bg-sage-green-50'
                      : 'border-slate-blue-200 hover:border-slate-blue-300'
                  }`}
                >
                  <Building2 className={`w-6 h-6 ${formData.visitType === 'in-person' ? 'text-sage-green-600' : 'text-slate-blue-400'}`} />
                  <span className={formData.visitType === 'in-person' ? 'text-sage-green-700 font-medium' : 'text-slate-blue-600'}>
                    In-Person
                  </span>
                </button>
                <button
                  onClick={() => updateFormData('visitType', 'telehealth')}
                  className={`flex items-center justify-center space-x-3 p-6 rounded-2xl border-2 transition-all ${
                    formData.visitType === 'telehealth'
                      ? 'border-sage-green-500 bg-sage-green-50'
                      : 'border-slate-blue-200 hover:border-slate-blue-300'
                  }`}
                >
                  <Video className={`w-6 h-6 ${formData.visitType === 'telehealth' ? 'text-sage-green-600' : 'text-slate-blue-400'}`} />
                  <span className={formData.visitType === 'telehealth' ? 'text-sage-green-700 font-medium' : 'text-slate-blue-600'}>
                    Telehealth
                  </span>
                </button>
              </div>
            </div>

            {/* Appointment Reason */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-blue-700 mb-3">
                Reason for Visit *
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {appointmentReasons.map((reason) => (
                  <button
                    key={reason}
                    onClick={() => updateFormData('appointmentReason', reason)}
                    className={`p-4 text-left rounded-xl border-2 transition-all ${
                      formData.appointmentReason === reason
                        ? 'border-sage-green-500 bg-sage-green-50 text-sage-green-700'
                        : 'border-slate-blue-200 hover:border-slate-blue-300 text-slate-blue-600'
                    }`}
                  >
                    {reason}
                  </button>
                ))}
              </div>
            </div>

            {/* Provider Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-blue-700 mb-3">
                Preferred Provider *
              </label>
              <select
                value={formData.provider}
                onChange={(e) => updateFormData('provider', e.target.value)}
                className="w-full px-4 py-3 border-2 border-slate-blue-200 rounded-xl focus:border-sage-green-500 focus:outline-none transition-colors"
              >
                <option value="">Select a provider...</option>
                {providers.map((provider) => (
                  <option key={provider} value={provider}>{provider}</option>
                ))}
              </select>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={handleBack}
                className="flex items-center justify-center px-8 py-4 border-2 border-slate-blue-300 text-slate-blue-700 rounded-full hover:bg-slate-blue-50 transition-all"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </button>
              <button
                onClick={handleNext}
                disabled={!isStep2Valid}
                className="flex-1 flex items-center justify-center px-8 py-4 bg-gradient-to-r from-slate-blue-600 to-slate-blue-700 text-white rounded-full hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Continue to Schedule
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Schedule */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl shadow-xl p-8 border border-slate-blue-100"
          >
            <h3 className="text-2xl text-slate-blue-900 mb-6">Choose Date & Time</h3>

            {/* Preferred Date */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-blue-700 mb-3">
                Preferred Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-blue-400" />
                <input
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => updateFormData('preferredDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full pl-12 pr-4 py-3 border-2 border-slate-blue-200 rounded-xl focus:border-sage-green-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Preferred Time */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-blue-700 mb-3">
                Preferred Time *
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => updateFormData('preferredTime', time)}
                    className={`p-3 text-sm rounded-xl border-2 transition-all ${
                      formData.preferredTime === time
                        ? 'border-sage-green-500 bg-sage-green-50 text-sage-green-700'
                        : 'border-slate-blue-200 hover:border-slate-blue-300 text-slate-blue-600'
                    }`}
                  >
                    <Clock className="w-4 h-4 mx-auto mb-1" />
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Additional Notes */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-blue-700 mb-3">
                Additional Notes (Optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => updateFormData('notes', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border-2 border-slate-blue-200 rounded-xl focus:border-sage-green-500 focus:outline-none transition-colors resize-none"
                placeholder="Any specific concerns or information we should know?"
              />
            </div>

            <div className="flex space-x-4">
              <button
                onClick={handleBack}
                className="flex items-center justify-center px-8 py-4 border-2 border-slate-blue-300 text-slate-blue-700 rounded-full hover:bg-slate-blue-50 transition-all"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={!isStep3Valid || isSubmitting}
                className="flex-1 flex items-center justify-center px-8 py-4 bg-gradient-to-r from-sage-green-600 to-sage-green-700 text-white rounded-full hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Request Appointment
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}