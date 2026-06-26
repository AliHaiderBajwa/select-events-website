import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface AboutProps {
  onBookNow: () => void;
}

export default function About({ onBookNow }: AboutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  return (
    <section ref={containerRef} id="about" className="relative py-48 bg-gradient-to-b from-gray-900 via-black to-gray-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 70%)',
          }}
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, transparent 70%)',
          }}
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [50, -50]) }}
          className="absolute top-1/2 left-1/2 w-[400px] h-[400px] rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, transparent 70%)',
          }}
        />
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              y: useTransform(scrollYProgress, [0, 1], [Math.random() * 100, Math.random() * -100]),
              x: useTransform(scrollYProgress, [0, 1], [Math.random() * 50, Math.random() * -50]),
            }}
            className="absolute w-2 h-2 bg-cyan-400/30 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          style={{ opacity, scale }}
          className="min-h-screen flex items-center"
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
            {/* Content Side */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-6xl md:text-7xl font-black text-white mb-6 leading-tight">
                  Crafting{' '}
                  <span className="bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 text-transparent bg-clip-text animate-gradient">
                    Memories
                  </span>
                  <br />
                  That Last Forever
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-6 text-gray-300 text-xl leading-relaxed"
              >
                <p className="text-2xl font-light">
                  At <span className="text-cyan-400 font-semibold">Select Events</span>, we don't just organize events—we create extraordinary experiences that become the stories you'll tell for years to come.
                </p>
                
                <p className="text-lg">
                  Nestled in the heart of Northampton at <span className="text-pink-400">The Brookside Hall</span>, we've been the architects of unforgettable celebrations since 2023. From intimate family gatherings to grand corporate galas, every event is a masterpiece of precision, creativity, and genuine care.
                </p>

                <p className="text-lg">
                  Our philosophy is simple: <span className="text-purple-400 font-medium">every moment matters</span>. That's why we pour our passion into every detail, ensuring your vision becomes reality while you focus on what truly matters—enjoying your special day.
                </p>
              </motion.div>

              {/* Statistics */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="grid grid-cols-2 gap-8 pt-8"
              >
                <div className="text-center p-6 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-2xl border border-cyan-500/20">
                  <div className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text mb-2">
                    200+
                  </div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">Events Catered</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-pink-500/10 to-transparent rounded-2xl border border-pink-500/20">
                  <div className="text-5xl font-black bg-gradient-to-r from-pink-400 to-purple-500 text-transparent bg-clip-text mb-2">
                    2023
                  </div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">Established</div>
                </div>
              </motion.div>

              {/* Call to Action */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="pt-8"
              >
                <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-cyan-500/10 to-pink-500/10 rounded-2xl border border-cyan-500/20">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                    <span className="text-cyan-400 font-medium text-lg">Ready to create your perfect event?</span>
                  </div>
                  <motion.button
                    onClick={onBookNow}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 whitespace-nowrap"
                  >
                    Book Now
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>

            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative"
            >
              <motion.div
                style={{
                  y: useTransform(scrollYProgress, [0, 1], [0, -50]),
                  rotate: useTransform(scrollYProgress, [0, 1], [0, 2]),
                }}
                className="relative"
              >
                {/* Main Event Image */}
                <div className="relative overflow-hidden rounded-3xl">
                  <img
                    src="https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Beautiful event celebration at Select Events"
                    className="w-full h-[600px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Floating Elements */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-8 right-8 p-4 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20"
                  >
                    <div className="text-white font-bold text-2xl">200+</div>
                    <div className="text-white/80 text-sm">Events</div>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-8 left-8 p-4 bg-cyan-500/20 backdrop-blur-lg rounded-2xl border border-cyan-500/30"
                  >
                    <div className="text-cyan-400 font-bold text-xl">2023</div>
                    <div className="text-cyan-300 text-sm">Established</div>
                  </motion.div>
                </div>

                {/* Decorative Elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-24 h-24 border-2 border-cyan-400/30 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-pink-400/30 rounded-full"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
