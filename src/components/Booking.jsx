import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Users, ArrowLeft, Phone, Mail, MapPin } from "lucide-react";
import emailjs from "@emailjs/browser"; // Import EmailJS

const Booking = () => {
  const navigate = useNavigate();
  // Add loading state for the button
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingData, setBookingData] = useState({
    checkIn: "",
    checkOut: "",
    adults: 1,
    children: 0,
    rooms: 1,
    roomType: "deluxe",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // REPLACE THESE STRINGS WITH YOUR ACTUAL EMAILJS IDS
      const serviceId = "YOUR_SERVICE_ID";
      const templateId = "YOUR_TEMPLATE_ID";
      const publicKey = "YOUR_PUBLIC_KEY";

      // Send the email
      await emailjs.send(
        serviceId,
        templateId,
        {
          firstName: bookingData.firstName,
          lastName: bookingData.lastName,
          email: bookingData.email,
          phone: bookingData.phone,
          roomType: bookingData.roomType,
          checkIn: bookingData.checkIn,
          checkOut: bookingData.checkOut,
          adults: bookingData.adults,
          children: bookingData.children,
          rooms: bookingData.rooms,
          specialRequests: bookingData.specialRequests,
          // You can also add a destination email variable if your template uses it to route emails
          to_email: "hotelprivilon@gmail.com",
        },
        publicKey,
      );

      console.log("Booking submitted successfully:", bookingData);
      alert("Booking request submitted! We will contact you soon.");

      // Optional: Clear form or redirect user after successful booking
      navigate("/");
    } catch (error) {
      console.error("Failed to send booking email:", error);
      alert(
        "There was an error submitting your booking. Please try again or contact us directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const roomTypes = [
    { id: "super-deluxe", name: "Super Deluxe Room", price: "₹2,499/night" },
    { id: "deluxe", name: "Deluxe Room", price: "₹2,999/night" },
    { id: "superior", name: "Superior Room", price: "₹3,499/night" },
  ];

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

  return (
    <section className="min-h-screen bg-zinc-950 pt-32 pb-20 relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Button */}
        <motion.button
          type="button"
          onClick={() => navigate("/")}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="relative z-50 flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors mb-12 group cursor-pointer bg-transparent border-none"
        >
          <ArrowLeft
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Home
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-light text-white mb-4">
            Book Your Stay
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Experience luxury at Hotel Privilon. Reserve your perfect room with
            just a few clicks.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Booking Form */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-lg p-8 space-y-6"
            >
              {/* Room Selection */}
              <div>
                <label className="block text-sm font-semibold text-white mb-4">
                  Select Room Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {roomTypes.map((room) => (
                    <div
                      key={room.id}
                      onClick={() =>
                        setBookingData((prev) => ({
                          ...prev,
                          roomType: room.id,
                        }))
                      }
                      className={`p-4 rounded-lg cursor-pointer border-2 transition-all ${
                        bookingData.roomType === room.id
                          ? "border-amber-400 bg-amber-400/10"
                          : "border-zinc-700 bg-zinc-800/30 hover:border-amber-400/50"
                      }`}
                    >
                      <p className="text-white font-semibold mb-1">
                        {room.name}
                      </p>
                      <p className="text-amber-400 text-sm">{room.price}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date & Guest Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    <Calendar size={16} className="inline mr-2" />
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    name="checkIn"
                    value={bookingData.checkIn}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    <Calendar size={16} className="inline mr-2" />
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    name="checkOut"
                    value={bookingData.checkOut}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Guests */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    <Users size={16} className="inline mr-2" />
                    Adults
                  </label>
                  <select
                    name="adults"
                    value={bookingData.adults}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-amber-400 focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Children
                  </label>
                  <select
                    name="children"
                    value={bookingData.children}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-amber-400 focus:outline-none"
                  >
                    {[0, 1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Rooms
                  </label>
                  <select
                    name="rooms"
                    value={bookingData.rooms}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-amber-400 focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guest Information */}
              <div className="border-t border-zinc-700 pt-6">
                <h3 className="text-white font-semibold mb-4">
                  Guest Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={bookingData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={bookingData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
                      placeholder="Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      <Mail size={16} className="inline mr-2" />
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={bookingData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      <Phone size={16} className="inline mr-2" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={bookingData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
                      placeholder="+91 79 XXXX XXXX"
                    />
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  Special Requests
                </label>
                <textarea
                  name="specialRequests"
                  value={bookingData.specialRequests}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none resize-none"
                  placeholder="Any special requests or preferences? (e.g., high floor, city view, etc.)"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-4 bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-700 disabled:text-zinc-500 text-zinc-950 font-bold tracking-wide uppercase text-sm rounded-lg transition-all shadow-[0_0_20px_rgba(251,191,36,0.2)] hover:shadow-[0_0_30px_rgba(251,191,36,0.4)] disabled:shadow-none flex justify-center items-center"
              >
                {isSubmitting ? "Processing..." : "Complete Booking"}
              </button>
            </form>
          </motion.div>

          {/* Booking Summary */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-lg p-8 sticky top-32">
              <h3 className="text-xl font-semibold text-white mb-6">
                Booking Summary
              </h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-zinc-700">
                <div className="flex justify-between text-zinc-300">
                  <span>Room Type:</span>
                  <span className="text-amber-400">
                    {roomTypes.find((r) => r.id === bookingData.roomType)?.name}
                  </span>
                </div>
                {bookingData.checkIn && (
                  <div className="flex justify-between text-zinc-300">
                    <span>Check-in:</span>
                    <span className="text-white">
                      {new Date(bookingData.checkIn).toLocaleDateString()}
                    </span>
                  </div>
                )}
                {bookingData.checkOut && (
                  <div className="flex justify-between text-zinc-300">
                    <span>Check-out:</span>
                    <span className="text-white">
                      {new Date(bookingData.checkOut).toLocaleDateString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-300">
                  <span>Guests:</span>
                  <span className="text-white">
                    {bookingData.adults} Adult
                    {bookingData.adults > 1 ? "s" : ""}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span>Rooms:</span>
                  <span className="text-white">{bookingData.rooms}</span>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-4">
                <h4 className="text-white font-semibold mb-4">Need Help?</h4>
                <div className="flex items-center gap-3 text-zinc-300">
                  <Phone size={18} className="text-amber-400" />
                  <div>
                    <p className="text-xs text-zinc-400">Call us</p>
                    <p className="text-white">+91 79 XXXX XXXX</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <Mail size={18} className="text-amber-400" />
                  <div>
                    <p className="text-xs text-zinc-400">Email us</p>
                    <p className="text-white">hotelprivilon@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-zinc-300">
                  <MapPin size={18} className="text-amber-400 mt-1" />
                  <div>
                    <p className="text-xs text-zinc-400">Visit us</p>
                    <p className="text-white text-sm">
                      CG Road, Navrangpura
                      <br />
                      Ahmedabad, Gujarat
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Booking;
