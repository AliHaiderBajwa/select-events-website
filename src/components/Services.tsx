import { Utensils, Home, Calendar, Sparkles, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface ServicesProps {
  onBookNow: () => void;
}

export default function Services({ onBookNow }: ServicesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const services = [
    {
      icon: Utensils,
      title: 'Event Catering',
      subtitle: 'Culinary Excellence',
      description: 'Professional catering with fresh ingredients and custom menus for every dietary need.',
      gradient: 'from-cyan-500 via-blue-500 to-cyan-600',
      bgGradient: 'from-cyan-500/20 via-blue-500/10 to-cyan-600/20',
      borderColor: 'border-cyan-500/30',
      shadowColor: 'shadow-cyan-500/25',
      features: ['Fresh Ingredients', 'Custom Menus', 'Dietary Needs'],
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Home,
      title: 'Venue Hire',
      subtitle: 'Perfect Settings',
      description: 'Beautiful, versatile venue in Northampton perfect for weddings, parties, and corporate events.',
      gradient: 'from-pink-500 via-purple-500 to-pink-600',
      bgGradient: 'from-pink-500/20 via-purple-500/10 to-pink-600/20',
      borderColor: 'border-pink-500/30',
      shadowColor: 'shadow-pink-500/25',
      features: ['Flexible Layouts', 'Modern Facilities', 'Professional Setup'],
      image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Calendar,
      title: 'Full Event Management',
      subtitle: 'Complete Solutions',
      description: 'End-to-end event planning so you can relax and enjoy your special day stress-free.',
      gradient: 'from-purple-500 via-cyan-500 to-purple-600',
      bgGradient: 'from-purple-500/20 via-cyan-500/10 to-purple-600/20',
      borderColor: 'border-purple-500/30',
      shadowColor: 'shadow-purple-500/25',
      features: ['Full Planning', 'Timeline Management', 'Vendor Coordination'],
      image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
  ];

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} id="services" className="relative py-48 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 70%)',
          }}
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [-80, 80]) }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, transparent 70%)',
          }}
        />
        
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(168, 85, 247, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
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
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-pink-500/10 rounded-full border border-cyan-500/20 mb-8"
          >
            <Sparkles size={20} className="text-cyan-400" />
            <span className="text-cyan-400 font-medium">Premium Services</span>
            <Sparkles size={20} className="text-pink-400" />
          </motion.div>
          
          <h2 className="text-6xl md:text-7xl font-black text-white mb-8 leading-tight">
            Our{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 text-transparent bg-clip-text animate-gradient">
              Services
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            From intimate gatherings to grand celebrations, we craft extraordinary experiences that exceed expectations
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100, rotateX: 20 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ 
                  duration: 1, 
                  delay: index * 0.2,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                whileHover={{ 
                  y: -20,
                  scale: 1.02,
                  transition: { duration: 0.4, ease: "easeOut" }
                }}
                className="group relative"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className={`
                  relative bg-gradient-to-br from-gray-900/80 to-gray-800/80 
                  backdrop-blur-xl rounded-3xl p-8 border-2 h-full flex flex-col
                  ${service.borderColor} hover:border-opacity-60
                  transition-all duration-500 hover:shadow-2xl 
                  ${service.shadowColor} overflow-hidden
                  group-hover:bg-gradient-to-br group-hover:from-gray-800/90 group-hover:to-gray-700/90
                `}>
                  {/* Background Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  {/* Decorative Elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-cyan-400/20 to-pink-400/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-cyan-400/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.gradient} mb-6 shadow-lg w-fit`}
                    >
                      <Icon size={32} className="text-white" />
                    </motion.div>

                    {/* Title & Subtitle */}
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-cyan-400 font-medium text-sm uppercase tracking-wider">
                        {service.subtitle}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 leading-relaxed mb-6 text-base">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-3 mb-6 flex-1">
                      {service.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.5, delay: featureIndex * 0.1 }}
                          className="flex items-center gap-3 text-gray-400"
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-full" />
                          <span className="text-sm">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Service Image */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      className="relative overflow-hidden rounded-2xl mb-6 group-hover:shadow-xl"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </motion.div>

                    {/* Learn More Button */}
                    <motion.button
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`
                        w-full flex items-center justify-center gap-3 px-6 py-4 
                        bg-gradient-to-r ${service.gradient}
                        text-white font-semibold rounded-xl
                        hover:shadow-lg transition-all duration-300
                        group-hover:shadow-xl mt-auto
                      `}
                    >
                      Learn More
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-center mt-12"
        >
          <div className="relative">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-pink-500/20 rounded-3xl blur-xl"
            />
            <button
              onClick={onBookNow}
              className="relative px-12 py-6 bg-gradient-to-r from-cyan-500 via-pink-500 to-purple-500 
                         text-white font-bold text-xl rounded-2xl 
                         hover:shadow-2xl hover:shadow-cyan-500/25 
                         transition-all duration-300 hover:scale-105
                         border border-white/20"
            >
              <span className="flex items-center gap-3">
                Book Your Dream Event
                <motion.div
                  animate={{ rotate: [0, 15, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Sparkles size={24} />
                </motion.div>
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
