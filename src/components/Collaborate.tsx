import { Music2, Handshake, Bell, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Collaborate() {
  const opportunities = [
    {
      icon: Music2,
      title: 'For Artists',
      description: 'Are you a DJ, performer, or musician? Join our roster and showcase your talent at our events.',
      buttonText: 'Apply to Perform',
      link: 'https://docs.google.com/forms/d/e/1FAIpQLSfkaxLz3CdgwpPwU8nKolW4fRB-KJFSKMQ9cF-bBou9jfqY_g/viewform',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Handshake,
      title: 'For Collaborators',
      description: 'Event brands, suppliers, food & drink vendors - let\'s create something amazing together.',
      buttonText: 'Partner With Us',
      link: 'https://docs.google.com/forms/d/e/1FAIpQLSffbWSfL5ef9ltoyKsuU___lw5k21MXLexLLG9BWW5vu5CGiw/viewform',
      gradient: 'from-pink-500 to-purple-500',
    },
  ];

  const mainCard = {
    icon: Bell,
    title: 'For Attendees',
    description: 'Never miss an event. Get exclusive early access to tickets and updates on upcoming shows.',
    buttonText: 'Subscribe for Updates',
    link: 'https://docs.google.com/forms/d/e/1FAIpQLSflSs-kHnXgBhYkxynpc02rW_U8ztvuU9RPD4mLA6doFLS2xg/viewform',
    gradient: 'from-purple-500 to-cyan-500',
  };

  return (
    <section id="collaborate" className="relative py-32 bg-black overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(236, 72, 153, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(236, 72, 153, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)',
          }}
        ></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.5 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
            Join the{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text">
              Select Family
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Whether you're an artist, a brand, or just love great music - there's a place for you here
          </p>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
            className="relative group bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-10 border border-purple-500/30 hover:border-purple-500/60 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 max-w-3xl mx-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity rounded-3xl from-purple-500 to-cyan-500"></div>

            <div className="flex flex-col items-center text-center">
              <div className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${mainCard.gradient} mb-6`}>
                <Bell size={40} className="text-white" />
              </div>

              <h3 className="text-3xl font-bold text-white mb-4">
                {mainCard.title}
              </h3>

              <p className="text-gray-300 leading-relaxed mb-8 text-lg max-w-xl">
                {mainCard.description}
              </p>

              <a
                href={mainCard.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group/btn inline-flex items-center gap-2 bg-gradient-to-r ${mainCard.gradient} text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all hover:scale-105`}
              >
                {mainCard.buttonText}
                <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {opportunities.map((opportunity, index) => {
              const Icon = opportunity.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2 + index * 0.1,
                    ease: [0.6, -0.05, 0.01, 0.99],
                  }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                  className="relative group bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 border border-gray-800 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity rounded-3xl from-cyan-500 to-pink-500"></div>

                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${opportunity.gradient} mb-6`}>
                    <Icon size={32} className="text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4">
                    {opportunity.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed mb-8">
                    {opportunity.description}
                  </p>

                  <a
                    href={opportunity.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/btn inline-flex items-center gap-2 bg-gradient-to-r ${opportunity.gradient} text-white px-6 py-3 rounded-full font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all w-full justify-center`}
                  >
                    {opportunity.buttonText}
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
