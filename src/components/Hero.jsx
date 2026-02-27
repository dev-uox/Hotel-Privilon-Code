/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import { Calendar, Users, ArrowRight } from "lucide-react";

const Hero = ({ lobbyImage }) => {
  // Framer Motion variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative h-screen flex flex-col justify-center overflow-hidden bg-zinc-950 font-sans">
      {/* Background Image with Overlay & Blur */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${lobbyImage})` }}
        />
        {/* FIX 1: Simplified the overlay and added backdrop-blur-sm. 
            This softens the sharp lines in the background hotel room so the text is legible,
            while your CSS maps bg-zinc-950/80 to a nice 88% warm white overlay. */}
        <div className="absolute inset-0 bg-zinc-950/40 backdrop-blur-xs   z-10" />
      </div>

      {/* Ambient Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none z-10" />

      <div className="container mx-auto px-4 md:px-8 relative z-20 flex-1 flex flex-col justify-center items-center text-center mt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto"
        >
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-px w-8 bg-gold/50" />
            <span className="text-gold uppercase text-[10px] md:text-xs font-bold tracking-[0.4em]">
              A New Standard of Luxury
            </span>
            <div className="h-px w-8 bg-gold/50" />
          </motion.div>

          {/* FIX 2: Added font-medium to "Hotel" for better presence */}
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-8xl lg:text-[9rem] font-medium tracking-tight text-white mb-6 leading-none"
          >
            Hotel <br className="md:hidden" />
            {/* FIX 3: Removed drop-shadow completely. This fixes the ugly box rendering issue behind the text. */}
            <span className="font-serif italic font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-200 via-amber-400 to-amber-600">
              Privilon
            </span>
          </motion.h1>

          {/* FIX 4: Changed text-zinc-400 to text-zinc-300 (which maps to a darker brown in your CSS) 
              and changed font-light to font-normal so it doesn't get washed out. */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto mb-10 font-normal leading-relaxed"
          >
            Discover a sophisticated urban retreat on CG Road. Where modern
            architectural elegance meets unparalleled comfort.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="#rooms" className="w-full sm:w-auto px-8 py-4 cursor-pointer btn-primary flex items-center justify-center gap-2 group">
              Explore Rooms
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#gallery"
              className="w-full sm:w-auto px-8 py-4 bg-zinc-900/50 backdrop-blur-md cursor-pointer text-white border border-zinc-700 hover:border-amber-400/50 hover:text-amber-400 font-bold tracking-wide uppercase text-sm transition-all"
            >
              View Gallery
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
