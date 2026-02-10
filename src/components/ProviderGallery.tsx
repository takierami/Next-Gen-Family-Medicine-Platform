import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { providers } from '../data/providers';
import { X, CheckCircle, Calendar, GraduationCap, Award, Globe } from 'lucide-react';
import { Link } from 'react-router';

const providerImages: Record<string, string> = {
  'dr-sarah-chen': 'https://images.unsplash.com/photo-1576669802218-d535933f897c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMGRvY3RvcnxlbnwxfHx8fDE3NzA2NjI4MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'dr-michael-rodriguez': 'https://images.unsplash.com/photo-1659353887488-b3c443982a57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXNwYW5pYyUyMG1hbGUlMjBkb2N0b3J8ZW58MXx8fHwxNzcwNjczMzI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'dr-emily-thompson': 'https://images.unsplash.com/photo-1706565029539-d09af5896340?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXVjYXNpYW4lMjBmZW1hbGUlMjBwZWRpYXRyaWNpYW58ZW58MXx8fHwxNzcwNjczMzI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'dr-james-okonkwo': 'https://images.unsplash.com/photo-1632054229795-4097870879b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFsZSUyMGRvY3RvcnxlbnwxfHx8fDE3NzA2NzMzMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
};

export default function ProviderGallery() {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);

  const provider = providers.find(p => p.id === selectedProvider);

  return (
    <section id="providers" className="py-24 bg-gradient-to-br from-slate-blue-50 to-sage-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-slate-blue-900 mb-4">Meet Our Providers</h2>
          <p className="text-xl text-slate-blue-600 max-w-2xl mx-auto">
            Our team of board-certified physicians brings decades of combined experience and genuine care.
          </p>
        </motion.div>

        {/* Providers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {providers.map((provider, index) => (
            <motion.div
              key={provider.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProvider(provider.id)}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={providerImages[provider.id]}
                    alt={provider.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Verified Badge */}
                  <div className="absolute top-4 right-4 bg-sage-green-500 text-white px-3 py-1 rounded-full flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Verified
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="text-lg text-slate-blue-900 mb-1">{provider.name}</h3>
                  <p className="text-sm text-sage-green-600 mb-2">{provider.title}</p>
                  <p className="text-sm text-slate-blue-600 mb-4">{provider.specialty}</p>
                  <button className="text-sm text-slate-blue-700 hover:text-slate-blue-900 font-medium">
                    View Full Profile →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Provider Modal */}
      <AnimatePresence>
        {selectedProvider && provider && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProvider(null)}
              className="fixed inset-0 bg-slate-blue-900/50 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-2xl bg-white shadow-2xl z-50 overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProvider(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-blue-100 hover:bg-slate-blue-200 transition-colors z-10"
              >
                <X className="w-6 h-6 text-slate-blue-900" />
              </button>

              {/* Header Image */}
              <div className="relative h-72">
                <img
                  src={providerImages[provider.id]}
                  alt={provider.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-blue-900/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h2 className="mb-2">{provider.name}</h2>
                  <p className="text-lg opacity-90">{provider.specialty}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Bio */}
                <div className="mb-8">
                  <h3 className="text-slate-blue-900 mb-3">About</h3>
                  <p className="text-slate-blue-600 leading-relaxed mb-4">{provider.bio}</p>
                  <p className="text-sm text-slate-blue-500">{provider.experience}</p>
                </div>

                {/* Education */}
                <div className="mb-8">
                  <div className="flex items-center mb-3">
                    <GraduationCap className="w-5 h-5 text-sage-green-600 mr-2" />
                    <h3 className="text-lg text-slate-blue-900">Education</h3>
                  </div>
                  <ul className="space-y-2">
                    {provider.education.map((edu, index) => (
                      <li key={index} className="text-sm text-slate-blue-600 pl-7">
                        • {edu}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Certifications */}
                <div className="mb-8">
                  <div className="flex items-center mb-3">
                    <Award className="w-5 h-5 text-sage-green-600 mr-2" />
                    <h3 className="text-lg text-slate-blue-900">Certifications</h3>
                  </div>
                  <ul className="space-y-2">
                    {provider.certifications.map((cert, index) => (
                      <li key={index} className="text-sm text-slate-blue-600 pl-7">
                        • {cert}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Languages */}
                <div className="mb-8">
                  <div className="flex items-center mb-3">
                    <Globe className="w-5 h-5 text-sage-green-600 mr-2" />
                    <h3 className="text-lg text-slate-blue-900">Languages</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {provider.languages.map((lang, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-sage-green-100 text-sage-green-700 text-sm rounded-full"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <Link
                  to="/book"
                  className="flex items-center justify-center w-full px-8 py-4 bg-gradient-to-r from-slate-blue-600 to-slate-blue-700 text-white rounded-full hover:shadow-xl hover:scale-105 transition-all"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book with {provider.name.split(' ')[1]}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
