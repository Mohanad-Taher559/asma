'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  const floatingItems = [
    { icon: '✏️', delay: 0, duration: 6, x: '10%', y: '20%' },
    { icon: '🖊️', delay: 1, duration: 7, x: '80%', y: '15%' },
    { icon: '📓', delay: 2, duration: 8, x: '15%', y: '70%' },
    { icon: '🖍️', delay: 0.5, duration: 6.5, x: '85%', y: '65%' },
    { icon: '📐', delay: 1.5, duration: 7.5, x: '25%', y: '40%' },
    { icon: '✂️', delay: 2.5, duration: 6, x: '75%', y: '45%' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-peach-50 via-lavender-50 to-mint-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingItems.map((item, index) => (
          <motion.div
            key={index}
            className="absolute text-6xl opacity-20"
            style={{ left: item.x, top: item.y }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-coral-500 via-lavender-500 to-mint-500 bg-clip-text text-transparent">
              Unleash Your Creativity
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-4 font-script">
            with Premium Stationery
          </p>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Discover our curated collection of premium pens, notebooks, art supplies, and office essentials. 
            Every piece designed to inspire your creative journey.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#featured"
              className="group relative px-8 py-4 bg-gradient-to-r from-coral-500 to-lavender-500 text-white font-semibold rounded-full overflow-hidden transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span className="relative z-10">Shop Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-lavender-500 to-coral-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link
              href="#categories"
              className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-full border-2 border-gray-200 hover:border-coral-500 hover:text-coral-500 transform hover:scale-105 transition-all duration-300 shadow-soft"
            >
              Browse Categories
            </Link>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg
            className="w-6 h-6 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </div>

      {/* Decorative Shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-coral-200 rounded-full opacity-30 blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-lavender-200 rounded-full opacity-30 blur-xl"></div>
      <div className="absolute top-1/2 right-20 w-24 h-24 bg-mint-200 rounded-full opacity-30 blur-xl"></div>
    </section>
  );
}
