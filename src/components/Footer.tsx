import { MapPin, Mail, Facebook } from 'lucide-react';

interface FooterProps {
  onBookNow: () => void;
}

export default function Footer({ onBookNow }: FooterProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-gray-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-3xl font-black tracking-tighter mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text">
                SELECT
              </span>
              <span className="text-white ml-2">EVENTS</span>
            </h3>
            <p className="text-gray-400 mb-6">
              Creating Unforgettable Celebrations in Northampton Since 2023
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/615506028744432/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border-2 border-blue-500 flex items-center justify-center hover:scale-110 hover:bg-blue-500/10 transition-all group"
              >
                <Facebook size={22} className="text-blue-500 group-hover:text-blue-400" strokeWidth={2} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-4">Quick Links</h4>
            <div className="space-y-3">
              <button
                onClick={() => scrollToSection('about')}
                className="block text-gray-400 hover:text-cyan-400 transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="block text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Our Services
              </button>
              <button
                onClick={onBookNow}
                className="block text-gray-400 hover:text-cyan-400 transition-colors text-left"
              >
                Book Now
              </button>
              <button
                onClick={onBookNow}
                className="block text-gray-400 hover:text-cyan-400 transition-colors text-left"
              >
                Contact Us
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-4">Location</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin size={20} className="text-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <p>The Brookside Hall</p>
                  <p>15 Billing Brook Road</p>
                  <p>Northampton, NN3 8NQ</p>
                  <a
                    href="https://maps.app.goo.gl/Ykrwcsg7x5Vw4TXT9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline text-sm"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-gray-400">
                <Mail size={20} className="text-pink-400 mt-1 flex-shrink-0" />
                <div>
                  <a href="mailto:info@selectevents-northampton.co.uk" className="hover:text-pink-400 transition-colors block">
                    info@selectevents-northampton.co.uk
                  </a>
                  <div className="mt-2 space-y-1">
                    <a href="tel:07503206454" className="hover:text-pink-400 transition-colors block text-sm">
                      07503 206454
                    </a>
                    <a href="tel:07936116954" className="hover:text-pink-400 transition-colors block text-sm">
                      07936 116954
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 rounded-2xl overflow-hidden h-48 border-2 border-cyan-500/30">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2430.8475!2d-0.8975!3d52.2405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4877c3b5c7b5c7b5%3A0x7b5c7b5c7b5c7b5c!2sSelect%20Events%2C%20The%20Brookside%20Hall%2C%2015%20Billing%20Brook%20Road%2C%20Northampton%20NN3%208NQ%2C%20UK!5e0!3m2!1sen!2suk!4v1736952000000!5m2!1sen!2suk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>© 2025 Select Events Ltd. All rights reserved.</p>
          <p className="text-sm mt-2">Company No. 14654689 | Registered in England & Wales</p>
        </div>
      </div>
    </footer>
  );
}
