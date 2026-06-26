import { Twitch } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LiveStream() {
  return (
    <section className="relative py-32 bg-gray-900 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(168, 85, 247, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(168, 85, 247, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        ></div>
        <div
          className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)',
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -80, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.6, -0.05, 0.01, 0.99] }}
          >
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl font-black text-white mb-6"
            >
              Tune In{' '}
              <motion.span
                animate={{
                  textShadow: [
                    '0 0 20px rgba(168, 85, 247, 0.5)',
                    '0 0 40px rgba(168, 85, 247, 0.8)',
                    '0 0 20px rgba(168, 85, 247, 0.5)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text"
              >
                Live
              </motion.span>
            </motion.h2>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Can't make it in person? Catch our DJs live on Twitch with high-quality streams bringing the energy of our events directly to your screen.
            </p>

            <motion.a
              href="https://www.twitch.tv/vibecollectiverecords"
              target="_blank"
              rel="noopener noreferrer"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-3 bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50"
            >
              <Twitch size={24} />
              Watch on Twitch
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100, filter: 'blur(20px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="relative group"
          >
            <motion.div
              animate={{
                opacity: [0.5, 0.75, 0.5],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl"
            ></motion.div>
            <div className="relative aspect-video bg-gray-800 rounded-3xl overflow-hidden border-4 border-purple-500/50">
              <img
                src="https://images.pexels.com/photos/2102568/pexels-photo-2102568.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Live stream"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-center pb-8">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-3 h-3 bg-red-500 rounded-full"
                  ></motion.div>
                  <span className="text-white font-bold text-lg">LIVE</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
