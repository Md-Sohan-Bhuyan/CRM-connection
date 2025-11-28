import React from "react";
import { FaPlay, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const Banner = ({
  title = "Supercharge your sales with CRM Connection",
  subtitle = "A modern CRM that helps teams close deals faster — built for growth and scalability.",
  ctaPrimary = { text: "Get Started", href: "/register" },
  ctaSecondary = { text: "Watch Demo", href: "/demo" },
  imageUrl = "https://images.unsplash.com/photo-1520333789090-1afc82db536a?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
}) => {
  return (
    <header className=" relative w-full min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-800 via-blue-900 to-indigo-900">
      {/* Background image */}
      {imageUrl && (
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      )}

      {/* Main content container */}
      <div className="relative z-10 w-full max-w-full px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight tracking-tight drop-shadow-lg">
            {title}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-6 sm:mt-8 text-lg sm:text-xl lg:text-2xl text-white/90 font-medium leading-relaxed max-w-4xl mx-auto drop-shadow-md"
          >
            {subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-center"
          >
            <a
              href={ctaPrimary.href}
              className="group relative inline-flex items-center gap-3 sm:gap-4 px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-yellow-500 text-black font-semibold text-base sm:text-lg shadow-lg transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10">{ctaPrimary.text}</span>
              <FaArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            <a
              href={ctaSecondary.href}
              className="group inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 rounded-xl bg-white text-black font-medium text-base sm:text-lg hover:bg-gray-200 transition-all duration-300 hover:scale-105"
            >
              <FaPlay className="w-3 h-3 group-hover:scale-110 transition-transform duration-300" />
              <span>{ctaSecondary.text}</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </header>
  );
};

export default Banner;
