import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  ArrowLeft,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

const Contact = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 79 XXXX XXXX", "+91 79 XXXX XXXX"],
      color: "text-blue-400",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["book@hotelprivilon.com", "info@hotelprivilon.com"],
      color: "text-purple-400",
    },
    {
      icon: MapPin,
      title: "Location",
      details: ["CG Road, Navrangpura", "Ahmedabad, Gujarat 380009"],
      color: "text-red-400",
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["24/7 Available", "Always Open for You"],
      color: "text-green-400",
    },
  ];

  return (
    <section className="min-h-screen bg-zinc-950 pt-32 pb-20 relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
          whileTap={{ scale: 0.95 }}
        >
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors mb-12 group cursor-pointer bg-transparent border-none"
          >
            <ArrowLeft
              size={20}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Home
          </button>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-light text-white mb-4">
            Contact Us
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Have a question or need more information? We're here to help. Reach
            out to us and we'll respond as soon as possible.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20"
        >
          {/* Contact Information Cards */}
          {contactInfo.map((info, index) => {
            const IconComponent = info.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-lg p-8 hover:border-amber-400/50 transition-all"
              >
                <div className={`${info.color} mb-4`}>
                  <IconComponent size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {info.title}
                </h3>
                <div className="space-y-2">
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-zinc-400 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Contact Form & Map */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-lg p-8"
          >
            <h2 className="text-2xl font-semibold text-white mb-6">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none transition-colors"
                    placeholder="+91 79 XXXX XXXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none transition-colors"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none transition-colors resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full px-6 py-4 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold tracking-wide uppercase text-sm rounded-lg transition-all shadow-[0_0_20px_rgba(251,191,36,0.2)] hover:shadow-[0_0_30px_rgba(251,191,36,0.4)] flex items-center justify-center gap-2"
              >
                <Send size={18} />
                Send Message
              </motion.button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center"
                >
                  ✓ Message sent successfully! We'll contact you soon.
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Details & Hours */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Quick Links */}
            <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-lg p-8">
              <h3 className="text-xl font-semibold text-white mb-6">
                Connect With Us
              </h3>
              <div className="flex gap-4 mb-8">
                {[
                  { icon: Facebook, label: "Facebook" },
                  { icon: Instagram, label: "Instagram" },
                  { icon: Twitter, label: "Twitter" },
                ].map((social, i) => {
                  const SocialIcon = social.icon;
                  return (
                    <motion.a
                      key={i}
                      href="#"
                      whileHover={{ scale: 1.2, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 hover:text-amber-300 transition-colors"
                      title={social.label}
                    >
                      <SocialIcon size={20} />
                    </motion.a>
                  );
                })}
              </div>

              <p className="text-zinc-400 text-sm leading-relaxed">
                Follow us on social media for the latest updates, offers, and
                beautiful photos from Hotel Privilon. Join our community and
                stay connected!
              </p>
            </div>

            {/* Business Hours */}
            <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-lg p-8">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <Clock size={24} className="text-green-400" />
                Business Hours
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-zinc-700">
                  <span className="text-zinc-400">Monday - Friday</span>
                  <span className="text-white font-medium">24/7</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-zinc-700">
                  <span className="text-zinc-400">Saturday</span>
                  <span className="text-white font-medium">24/7</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Sunday</span>
                  <span className="text-white font-medium">24/7</span>
                </div>
              </div>
              <p className="text-amber-400 text-sm mt-6 font-medium">
                We're always available for your inquiries!
              </p>
            </div>

            {/* Map Section */}
            <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-lg p-8 overflow-hidden">
              <h3 className="text-xl font-semibold text-white mb-4">Find Us</h3>
              <div className="w-full h-64 bg-zinc-800 rounded-lg flex items-center justify-center border border-zinc-700">
                <div className="text-center">
                  <MapPin size={40} className="text-amber-400 mx-auto mb-2" />
                  <p className="text-zinc-400 text-sm">CG Road, Navrangpura</p>
                  <p className="text-zinc-400 text-sm">
                    Ahmedabad, Gujarat 380009
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
