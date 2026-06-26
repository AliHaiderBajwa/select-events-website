import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "parallax end"]
  });

  const photos = [
    { src: '/photos/1.webp', title: 'Elegant Reception Hall', description: 'Perfect for weddings and celebrations' },
    { src: '/photos/2.webp', title: 'Modern Event Space', description: 'Versatile venue for all occasions' },
    { src: '/photos/3.webp', title: 'Intimate Dining Area', description: 'Cozy atmosphere for special dinners' },
    { src: '/photos/4.webp', title: 'Grand Ballroom', description: 'Spacious setting for large events' },
    { src: '/photos/5.webp', title: 'Outdoor Terrace', description: 'Beautiful outdoor event space' },
    { src: '/photos/6.webp', title: 'Professional Kitchen', description: 'State-of-the-art catering facilities' },
    { src: '/photos/7.webp', title: 'Luxury Lounge', description: 'Premium seating and relaxation area' },
    { src: '/photos/8.webp', title: 'Conference Room', description: 'Perfect for corporate events' },
    { src: '/photos/9.webp', title: 'Ceremony Space', description: 'Sacred and beautiful for weddings' },
    { src: '/photos/10.webp', title: 'Entertainment Area', description: 'Dynamic space for live performances' },
    { src: '/photos/11.webp', title: 'Garden View', description: 'Natural beauty and fresh air' },
    { src: '/photos/12.webp', title: 'VIP Lounge', description: 'Exclusive area for special guests' },
  ];

  return (
    <section ref={containerRef} className="relative py-32 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ 
            y: useTransform(scrollYProgress, [0, 1], [100, -100]),
            opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
          }}
          className="absolute top-1/4 left-1/4 w-[800px] h-[800px] rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%)',
          }}
        />
        <motion.div
          style={{ 
            y: useTransform(scrollYProgress, [0, 1], [-80, 80]),
            opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
          }}
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-24"
        >
          
          <h2 className="text-6xl md:text-7xl font-black text-white mb-8 leading-tight">
            Discover{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 text-transparent bg-clip-text animate-gradient">
              The Brookside Hall
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Explore our beautiful venue spaces through an immersive gallery experience
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="relative">
          {photos.map((photo, index) => {
            const isEven = index % 2 === 0;
            const delay = index * 0.1;
            
            return (
              <motion.div
                key={index}
                initial={{ 
                  opacity: 0, 
                  x: isEven ? -200 : 200,
                  y: 100,
                  rotateY: isEven ? -45 : 45,
                  scale: 0.8
                }}
                whileInView={{ 
                  opacity: 1, 
                  x: 0,
                  y: 0,
                  rotateY: 0,
                  scale: 1
                }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ 
                  duration: 1.2, 
                  delay: delay,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: isEven ? 5 : -5,
                  transition: { duration: 0.4, ease: "easeOut" }
                }}
                className={`relative mb-16 ${isEven ? 'ml-0' : 'ml-auto'} w-3/4`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="relative group">
                  {/* Image Container */}
                  <motion.div
                    whileHover={{ 
                      boxShadow: "0 25px 50px -12px rgba(6, 182, 212, 0.25), 0 0 0 1px rgba(236, 72, 153, 0.1)"
                    }}
                    transition={{ duration: 0.3 }}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-500/20 to-pink-500/20 p-2"
                  >
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="w-full h-[400px] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800`;
                        }}
                      />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-2 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-2xl" />
                    
                    {/* Content Overlay */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, delay: delay + 0.3 }}
                        className="space-y-2"
                      >
                        <h3 className="text-2xl font-bold text-white">
                          {photo.title}
                        </h3>
                        <p className="text-cyan-200 text-lg">
                          {photo.description}
                        </p>
                      </motion.div>
                    </div>

                    {/* Floating Elements */}
                    <motion.div
                      animate={{ 
                        y: [0, -10, 0],
                        rotate: [0, 5, 0]
                      }}
                      transition={{ 
                        duration: 4, 
                        repeat: Infinity, 
                        ease: "easeInOut",
                        delay: index * 0.2
                      }}
                      className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-cyan-400/20 to-pink-400/20 backdrop-blur-lg rounded-xl border border-white/20 flex items-center justify-center"
                    >
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </motion.div>
                  </motion.div>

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

                  {/* Connection Line */}
                  {index < photos.length - 1 && (
                    <motion.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 1, delay: delay + 0.5 }}
                      className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-1 h-16 bg-gradient-to-b from-cyan-400 to-pink-400 rounded-full"
                      style={{ originY: 0 }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-center mt-24"
        >
          <div className="relative">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-pink-500/20 rounded-3xl blur-xl"
            />
            <div className="relative p-8 bg-gradient-to-r from-cyan-500/10 to-pink-500/10 rounded-3xl border border-cyan-500/20 backdrop-blur-lg">
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Experience Our Venue?
              </h3>
              <p className="text-gray-300 text-lg mb-6 max-w-2xl mx-auto">
                Book a personal tour and see how The Brookside Hall can make your event unforgettable
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-pink-500 to-purple-500 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300"
              >
                Schedule a Tour
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}