/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Wind, Car, Coffee, ShieldCheck, Clock } from 'lucide-react';

const Amenities = () => {
    const amenities = [
        { icon: <Wifi size={24} />, title: "High-Speed Wi-Fi", desc: "Seamless, enterprise-grade connectivity for work or leisure." },
        { icon: <Wind size={24} />, title: "Climate Control", desc: "Smart air conditioning environments tailored to every room." },
        { icon: <Car size={24} />, title: "Secure Parking", desc: "Complimentary, surveillance-monitored on-site parking." },
        { icon: <Coffee size={24} />, title: "24/7 Room Service", desc: "Gourmet culinary experiences delivered to your doorstep." },
        { icon: <ShieldCheck size={24} />, title: "Electronic Safe", desc: "State-of-the-art security for your most valuable possessions." },
        { icon: <Clock size={24} />, title: "24h Concierge", desc: "Dedicated hospitality professionals at your service anytime." },
    ];

    // Framer Motion Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0, 
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
        }
    };

    return (
        <section id="amenities" className="py-24 md:py-32 bg-zinc-950 relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header Section */}
                <div className="text-center mb-20">
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center gap-3 mb-4"
                    >
                        <div className="h-px w-8 bg-amber-400/50" />
                        <span className="text-amber-400 tracking-[0.4em] uppercase text-[10px] font-bold">Our Facilities</span>
                        <div className="h-px w-8 bg-amber-400/50" />
                    </motion.div>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight"
                    >
                        Thoughtful <span className="font-semibold text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-600">Amenities</span>
                    </motion.h2>
                </div>

                {/* Amenities Grid */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {amenities.map((item, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            className="group relative bg-zinc-900/40 backdrop-blur-sm border border-zinc-800 hover:border-amber-500/40 rounded-lg p-8 transition-all duration-500 hover:shadow-[0_0_30px_rgba(251,191,36,0.05)] cursor-default overflow-hidden"
                        >
                            {/* Inner Hover Gradient */}
                            <div className="absolute inset-0 bg-linear-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            
                            <div className="relative z-10 flex flex-col h-full">
                                {/* Icon Wrapper */}
                                <div className="mb-6 inline-flex text-zinc-400 group-hover:text-amber-400 transition-colors duration-500 p-4 rounded-md bg-zinc-950/50 border border-zinc-800/50 shadow-inner group-hover:shadow-[inset_0_0_15px_rgba(251,191,36,0.1)] w-max">
                                    <div className="transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                                        {item.icon}
                                    </div>
                                </div>
                                
                                {/* Text Content */}
                                <h3 className="text-xl font-medium text-zinc-100 mb-3 group-hover:text-white transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-zinc-500 text-sm leading-relaxed font-light group-hover:text-zinc-400 transition-colors">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Amenities;