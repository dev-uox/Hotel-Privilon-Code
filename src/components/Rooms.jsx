/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Wind, Tv, Coffee, Shield, Maximize, ArrowRight } from 'lucide-react';

const Rooms = ({ defaultRoomImage = "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }) => {
    const roomTypes = [
        { 
            name: "Super Deluxe Room", 
            size: "100 sq.ft.", 
            price: "₹2,499", 
            features: [
                { name: "AC", icon: <Wind size={12} /> }, 
                { name: "Wi-Fi", icon: <Wifi size={12} /> }, 
                { name: "Flat TV", icon: <Tv size={12} /> }
            ],
            image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        { 
            name: "Deluxe Room", 
            size: "171 sq.ft.", 
            price: "₹2,999", 
            features: [
                { name: "AC", icon: <Wind size={12} /> }, 
                { name: "Wi-Fi", icon: <Wifi size={12} /> }, 
                { name: "King Bed", icon: <Maximize size={12} /> }
            ],
            image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        { 
            name: "Superior Room", 
            size: "172 sq.ft.", 
            price: "₹3,499", 
            features: [
                { name: "AC", icon: <Wind size={12} /> }, 
                { name: "Safe", icon: <Shield size={12} /> }, 
                { name: "Premium", icon: <Coffee size={12} /> }
            ],
            image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
    ];

    return (
        <section id="rooms" className="py-24 md:py-32 bg-zinc-950 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-2xl">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-4"
                        >
                            <div className="h-px w-8 bg-amber-400/50" />
                            <span className="text-amber-400 tracking-[0.3em] uppercase text-[10px] font-bold">Curated Spaces</span>
                        </motion.div>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-light leading-tight text-white tracking-tight"
                        >
                            Uncompromising <br className="hidden md:block"/>
                            <span className="font-semibold text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-600">Comfort & Elegance</span>
                        </motion.h2>
                    </div>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-zinc-400 max-w-sm text-sm leading-relaxed mb-2 font-light"
                    >
                        Each of our 7 rooms is a sanctuary of peace, designed with modern sensibilities and local touches to ensure your absolute comfort.
                    </motion.p>
                </div>

                {/* Rooms Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {roomTypes.map((room, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="group cursor-pointer flex flex-col h-full"
                        >
                            {/* Image Container */}
                            <div className="relative overflow-hidden mb-6 rounded-sm aspect-4/5 bg-zinc-900 border border-zinc-800 group-hover:border-amber-500/30 transition-colors duration-500 group-hover:shadow-[0_0_30px_rgba(251,191,36,0.1)]">
                                <img
                                    src={room.image || defaultRoomImage}
                                    alt={room.name}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                                />
                                {/* Dynamic Gradient Overlays */}
                                <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80" />
                                <div className="absolute inset-0 bg-linear-to-t from-amber-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
                                
                                {/* Hover Reveal Info */}
                                <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <div>
                                        <span className="text-white font-bold text-2xl tracking-tight block drop-shadow-md">{room.price}</span>
                                        <span className="text-[10px] text-amber-400 uppercase tracking-widest font-semibold">/ night</span>
                                    </div>
                                    <div className="w-10 h-10 rounded-sm bg-amber-500/10 backdrop-blur-md border border-amber-500/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                        <ArrowRight size={18} className="text-amber-400 group-hover:-rotate-45 transition-transform duration-500" />
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 flex flex-col">
                                <div className="flex justify-between items-center mb-3">
                                    <h3 className="text-xl md:text-2xl font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors duration-300">
                                        {room.name}
                                    </h3>
                                    <span className="text-xs text-zinc-500 font-mono bg-zinc-900 px-2 py-1 rounded-sm border border-zinc-800">
                                        {room.size}
                                    </span>
                                </div>
                                
                                {/* Feature Pills */}
                                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-zinc-900">
                                    {room.features.map((f, i) => (
                                        <span 
                                            key={i} 
                                            className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-zinc-400 bg-zinc-900/50 border border-zinc-800 px-3 py-1.5 rounded-sm group-hover:border-zinc-700 transition-colors"
                                        >
                                            <span className="text-amber-500/70">{f.icon}</span>
                                            {f.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Rooms;