/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  ArrowRight,
  ArrowUp,
} from "lucide-react";
import HPLogo from "../assets/HPLogo.png";

const Footer = () => {
  // Staggered animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="bg-zinc-950 pt-32 pb-8 border-t border-zinc-900 relative overflow-hidden"
    >
      {/* Ambient Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-[300px] bg-amber-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 mb-24"
        >
          {/* Brand & Bio */}
          <motion.div variants={itemVariants} className="md:col-span-5">
            <div className="flex items-center gap-3 mb-8 cursor-pointer group w-max">
              <img
                src={HPLogo}
                alt="Hotel Privilon Logo"
                className="h-20 w-auto object-contain "
              />
              <h2 className="text-2xl font-light tracking-[0.2em] text-zinc-100 uppercase">
                Privilon
              </h2>
            </div>
            <p className="text-zinc-400 mb-10 leading-relaxed text-sm max-w-sm font-light">
              Strategically located on CG Road, Hotel Privilon offers an
              unparalleled boutique experience combining modern architectural
              luxury with personalized, world-class hospitality.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-amber-400 hover:border-amber-400/50 hover:bg-amber-400/10 transition-all duration-300 group"
                >
                  <Icon
                    size={18}
                    className="group-hover:scale-110 transition-transform"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Details */}
          <motion.div variants={itemVariants} className="md:col-span-4">
            <h4 className="text-[10px] font-bold mb-8 text-amber-400 uppercase tracking-[0.3em]">
              Contact Directory
            </h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start text-zinc-400 text-sm group">
                <div className="p-2 rounded-sm bg-zinc-900 border border-zinc-800 group-hover:border-amber-500/30 transition-colors mt-0.5">
                  <MapPin className="text-amber-400" size={16} />
                </div>
                {/* Updated Address from Card */}
                <span className="leading-relaxed font-light group-hover:text-zinc-200 transition-colors">
                  3rd Floor, Aditya Arcade, Nr. Choice Restaurant,
                  <br />
                  Opp. Karnavati Pagharkha Bazar, C. G. Road,
                  <br />
                  Navrangpura, Ahmedabad-380009.
                </span>
              </li>
              <li className="flex gap-4 items-center text-zinc-400 text-sm group">
                <div className="p-2 rounded-sm bg-zinc-900 border border-zinc-800 group-hover:border-amber-500/30 transition-colors">
                  <Phone className="text-amber-400" size={16} />
                </div>
                {/* Updated Phone from Card */}
                <span className="font-light tracking-wide group-hover:text-zinc-200 transition-colors">
                  +91 76002 85022
                </span>
              </li>
              <li className="flex gap-4 items-center text-zinc-400 text-sm group cursor-pointer">
                <div className="p-2 rounded-sm bg-zinc-900 border border-zinc-800 group-hover:border-amber-500/30 transition-colors">
                  <Mail className="text-amber-400" size={16} />
                </div>
                {/* Updated Email from Card */}
                <a
                  href="mailto:hotelprivilon@gmail.com"
                  className="font-light tracking-wide group-hover:text-amber-400 transition-colors"
                >
                  hotelprivilon@gmail.com
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Premium Newsletter Input */}
          <motion.div variants={itemVariants} className="md:col-span-3">
            <h4 className="text-[10px] font-bold mb-8 text-amber-400 uppercase tracking-[0.3em]">
              Newsletter
            </h4>
            <p className="text-zinc-400 mb-6 text-sm leading-relaxed font-light">
              Subscribe for exclusive seasonal offers and curated local
              experiences.
            </p>
            <div className="relative group mt-2">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-sm pl-4 pr-12 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 focus:bg-zinc-900 transition-all shadow-inner"
              />
              <button className="absolute right-1.5 top-1.5 bottom-1.5 w-10 bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-sm flex items-center justify-center transition-all shadow-[0_0_15px_rgba(251,191,36,0.2)] hover:shadow-[0_0_20px_rgba(251,191,36,0.4)]">
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1 }}
          className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <p className="text-zinc-600 text-[10px] tracking-widest uppercase font-medium">
            &copy; {new Date().getFullYear()} Hotel Privilon. All rights
            reserved.
          </p>
          <div className="flex items-center gap-8 text-zinc-600 text-[10px] tracking-widest uppercase font-medium">
            <a href="#" className="hover:text-amber-400 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-amber-400 transition-colors">
              Terms
            </a>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="ml-4 w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-amber-400 hover:border-amber-400/50 transition-all group"
            >
              <ArrowUp
                size={14}
                className="group-hover:-translate-y-0.5 transition-transform"
              />
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
