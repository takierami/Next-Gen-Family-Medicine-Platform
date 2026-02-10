import { Link } from 'react-router';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-blue-500 to-sage-green-500 flex items-center justify-center">
                <span className="text-white font-semibold text-lg">FC</span>
              </div>
              <div>
                <div className="font-serif text-xl">FamilyCare</div>
                <div className="text-xs text-slate-blue-300 -mt-1">Medical Group</div>
              </div>
            </div>
            <p className="text-sm text-slate-blue-300 leading-relaxed">
              Modern care with traditional values. Serving San Francisco families since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/#services" className="text-slate-blue-300 hover:text-white transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/#providers" className="text-slate-blue-300 hover:text-white transition-colors">
                  Meet Our Team
                </Link>
              </li>
              <li>
                <Link to="/book" className="text-slate-blue-300 hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <a href="#" className="text-slate-blue-300 hover:text-white transition-colors">
                  Patient Resources
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-sage-green-400" />
                <a href="tel:415-782-9633" className="text-slate-blue-300 hover:text-white transition-colors">
                  (415) 782-9633
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-sage-green-400" />
                <a href="mailto:info@familycare.health" className="text-slate-blue-300 hover:text-white transition-colors">
                  info@familycare.health
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-sage-green-400" />
                <span className="text-slate-blue-300">
                  123 Market Street, Suite 400<br />
                  San Francisco, CA 94103
                </span>
              </li>
            </ul>
          </div>

          {/* Hours & Patient Portal */}
          <div>
            <h4 className="font-semibold mb-4">Office Hours</h4>
            <div className="flex items-start space-x-2 text-sm mb-6">
              <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-sage-green-400" />
              <div className="text-slate-blue-300">
                <div>Mon-Fri: 8:00 AM - 6:00 PM</div>
                <div>Sat: 9:00 AM - 2:00 PM</div>
                <div>Sun: Closed</div>
              </div>
            </div>

            {/* Patient Portal Button */}
            <a
              href="#"
              className="inline-flex items-center px-6 py-3 bg-sage-green-600 hover:bg-sage-green-700 text-white rounded-full transition-all hover:shadow-lg"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Patient Portal
            </a>
          </div>
        </div>

        {/* Map Section */}
        <div className="border-t border-slate-blue-800 pt-8 mb-8">
          <h4 className="font-semibold mb-4">Find Us</h4>
          <div className="bg-slate-blue-800 rounded-2xl overflow-hidden h-64 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0191383426894!2d-122.40121168468188!3d37.78964497975757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085807c4e6e0a55%3A0x4c9b5d3a8c7e5f8f!2sMarket%20St%2C%20San%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all"
            ></iframe>
            <a
              href="https://maps.google.com/?q=123+Market+Street+San+Francisco+CA"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 px-4 py-2 bg-white text-slate-blue-900 rounded-full text-sm font-medium hover:shadow-lg transition-all"
            >
              Get Directions →
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-blue-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-blue-300">
          <p>© 2026 FamilyCare Medical Group. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">HIPAA Notice</a>
          </div>
        </div>
      </div>
    </footer>
  );
}