import { useState } from 'react';
import { X, Calendar, Users, Utensils, Home, Phone, Mail, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface BookingPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingPopup({ isOpen, onClose }: BookingPopupProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    services: [] as string[],
    specialRequirements: '',
    budget: '',
    venuePreference: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const eventTypes = [
    'Wedding',
    'Birthday Party',
    'Corporate Event',
    'Anniversary',
    'Christening',
    'Funeral Reception',
    'Community Event',
    'Other'
  ];

  const serviceOptions = [
    'Event Catering',
    'Venue Hire',
    'Full Event Management',
    'Table Decorations',
    'Audio/Visual Equipment',
    'Photography Services',
    'Transportation'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Create the email content
      const emailContent = `
New Event Booking Inquiry - Select Events

Contact Information:
Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone}

Event Details:
Event Type: ${formData.eventType}
Event Date: ${formData.eventDate}
Number of Guests: ${formData.guestCount}
Budget Range: ${formData.budget}
Venue Preference: ${formData.venuePreference}

Services Required:
${formData.services.length > 0 ? formData.services.map(service => `- ${service}`).join('\n') : 'None selected'}

Special Requirements:
${formData.specialRequirements || 'None specified'}

---
Submitted via Select Events Website
Date: ${new Date().toLocaleString()}
      `;

      // Create mailto link with proper encoding
      const subject = `New Event Booking Inquiry - ${formData.fullName}`;
      const mailtoLink = `mailto:i243102@isb.nu.edu.pk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailContent)}`;
      
      // Open email client
      window.open(mailtoLink, '_blank');
      
      // Also copy to clipboard as backup
      navigator.clipboard.writeText(emailContent).catch(() => {
        // Fallback if clipboard access fails
      });

      setSubmitStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          eventType: '',
          eventDate: '',
          guestCount: '',
          services: [],
          specialRequirements: '',
          budget: '',
          venuePreference: ''
        });
        setSubmitStatus('idle');
        onClose();
      }, 3000);

    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-gray-900 rounded-3xl border border-gray-800 shadow-2xl shadow-cyan-500/20 custom-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 bg-gray-900/95 backdrop-blur-lg border-b border-gray-800 px-8 py-6 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-black text-white">
                    Book Your{' '}
                    <span className="bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text">
                      Event
                    </span>
                  </h2>
                  <p className="text-gray-400 mt-2">Let's make your celebration unforgettable</p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors group"
                >
                  <X size={20} className="text-gray-400 group-hover:text-white" />
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              {/* Contact Information */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <User size={20} className="text-cyan-400" />
                  Contact Information
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
                      placeholder="+44 123 456 7890"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 transition-colors"
                    >
                      <option value="">Select budget range</option>
                      <option value="Under £500">Under £500</option>
                      <option value="£500 - £1,000">£500 - £1,000</option>
                      <option value="£1,000 - £2,500">£1,000 - £2,500</option>
                      <option value="£2,500 - £5,000">£2,500 - £5,000</option>
                      <option value="Over £5,000">Over £5,000</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Event Details */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Calendar size={20} className="text-pink-400" />
                  Event Details
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Event Type *
                    </label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 transition-colors"
                    >
                      <option value="">Select event type</option>
                      {eventTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Event Date *
                    </label>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Number of Guests *
                    </label>
                    <input
                      type="number"
                      name="guestCount"
                      value={formData.guestCount}
                      onChange={handleInputChange}
                      required
                      min="1"
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
                      placeholder="e.g., 50"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Venue Preference
                    </label>
                    <select
                      name="venuePreference"
                      value={formData.venuePreference}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 transition-colors"
                    >
                      <option value="">Select venue preference</option>
                      <option value="The Brookside Hall">The Brookside Hall</option>
                      <option value="External Venue">External Venue</option>
                      <option value="No Preference">No Preference</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Services */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Utensils size={20} className="text-purple-400" />
                  Services Required
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {serviceOptions.map(service => (
                    <label key={service} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={formData.services.includes(service)}
                        onChange={() => handleServiceChange(service)}
                        className="w-5 h-5 rounded border-2 border-gray-600 bg-gray-800 text-cyan-500 focus:ring-cyan-500 focus:ring-2"
                      />
                      <span className="text-gray-300 group-hover:text-white transition-colors">
                        {service}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Special Requirements */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Special Requirements or Comments
                </label>
                <textarea
                  name="specialRequirements"
                  value={formData.specialRequirements}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                  placeholder="Any dietary requirements, accessibility needs, or special requests..."
                />
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 text-center"
                  >
                    <div className="font-semibold mb-2">✓ Thank you for your booking request!</div>
                    <div className="text-sm">
                      Your email client should have opened with a pre-filled message. 
                      If not, the details have been copied to your clipboard.
                      <br />
                      <span className="font-medium">We'll contact you within 24 hours!</span>
                    </div>
                  </motion.div>
                )}
                
                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-center"
                  >
                    ✗ There was an error submitting your request. Please try again.
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-pink-500 hover:from-cyan-400 hover:to-pink-400 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 disabled:hover:scale-100 disabled:hover:shadow-none"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
