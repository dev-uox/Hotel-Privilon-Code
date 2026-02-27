/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import HPLogo from "../assets/HPLogo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/", isRoute: true },
    { name: "Rooms", href: "#rooms" },
    { name: "Amenities", href: "#amenities" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "/contact", isRoute: true },
  ];

  const handleNavClick = (e, link) => {
    if (link.isRoute) {
      e.preventDefault();
      navigate(link.href);
    }
  };

  // Mobile menu link animation variants
  const mobileLinkVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.4, ease: "easeOut" },
    }),
  };

  return (
    <>
      {/* Super thin top-bar for luxury feel (hides on scroll) */}
      <div
        className={`fixed top-0 w-full z-50 transition-all duration-500 hidden md:flex justify-between items-center px-8 py-2 border-b border-white/5 bg-zinc-950/40 backdrop-blur-sm ${scrolled ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}`}
      >
        <div className="flex items-center gap-6 text-[10px] text-zinc-400 uppercase tracking-widest font-medium">
          <span className="flex items-center gap-2 hover:text-amber-400 transition-colors cursor-pointer">
            <MapPin size={12} /> C. G. Road, Navrangpura
          </span>
          <span className="flex items-center gap-2 hover:text-amber-400 transition-colors cursor-pointer">
            <Phone size={12} /> +91 76002 85022
          </span>
        </div>
        <div className="flex items-center gap-4 text-[10px] text-zinc-400 uppercase tracking-widest font-medium">
          <span className="hover:text-amber-400 transition-colors cursor-pointer">
            EN
          </span>
          <span className="w-px h-3 bg-zinc-700"></span>
          <span className="hover:text-amber-400 transition-colors cursor-pointer">
            Login
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`fixed w-full z-40 transition-all duration-500 ${scrolled ? "top-0" : "top-0 md:top-8"}`}
        style={
          scrolled
            ? {
              background:
                "linear-gradient(to bottom, rgba(10,10,11,0.75) 0%, rgba(10,10,11,0.0) 100%)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }
            : {}
        }
      >
        <div className=" mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img
              src={HPLogo}
              alt="Hotel Privilon Logo"
              className="h-23 w-auto object-contain"
            />
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className="group relative text-xs font-semibold tracking-[0.2em] uppercase text-zinc-300 hover:text-amber-400 transition-colors py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 group-hover:w-full transition-all duration-300 ease-out"></span>
              </a>
            ))}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/booking")}
              className="bg-amber-500 hover:bg-amber-400 text-zinc-950 px-6 py-2.5 rounded-sm text-xs font-bold tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(251,191,36,0.2)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)]"
            >
              Book Now
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => navigate("/booking")}
              className="bg-amber-500 text-zinc-950 px-4 py-2 rounded-sm text-[10px] font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(251,191,36,0.3)]"
            >
              Book
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-300 hover:text-amber-400 transition-colors p-1"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "100vh" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute top-full left-0 w-full bg-zinc-950/95 backdrop-blur-2xl md:hidden overflow-hidden border-t border-white/5"
            >
              <div className="flex flex-col items-center justify-center h-[calc(100vh-80px)] space-y-8 pb-20">
                {navLinks.map((link, i) => (
                  <motion.a
                    custom={i}
                    variants={mobileLinkVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      handleNavClick(e, link);
                      setIsOpen(false);
                    }}
                    className="text-2xl font-light tracking-[0.3em] uppercase text-zinc-400 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="pt-8 flex flex-col items-center gap-4 text-zinc-500"
                >
                  <span className="flex items-center gap-2 text-sm">
                    <Phone size={16} /> +91 76002 85022
                  </span>
                  <span className="flex items-center gap-2 text-sm">
                    <MapPin size={16} /> Navrangpura, Ahmedabad
                  </span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;