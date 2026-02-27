/* eslint-disable no-dupe-keys */
import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Maximize2, ArrowUpRight } from 'lucide-react';
import grandFacade from '../assets/grand_facade.png';

// eslint-disable-next-line no-unused-vars
const Gallery = ({ defaultImage = "https://images.unsplash.com/photo-1542314831-c6a4d27ece10?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" }) => {

    // Extended gallery data for the bento grid
    const galleryItems = [
        {
            id: 1,
            title: "Grand Facade",
            category: "Exterior",
            image: grandFacade,
            className: "col-span-1 md:col-span-2 md:row-span-2 h-[400px] md:h-full"
        },
        {
            id: 2,
            title: "The Amber Lounge",
            category: "Interior",
            image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            className: "col-span-1 md:col-span-2 h-[300px]"
        },
        {
            id: 3,
            title: "Gourmet Dining",
            category: "Culinary",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            className: "col-span-1 h-[300px]"
        },
        {
            id: 4,
            title: "Wellness Spa",
            category: "Amenities",
            image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            className: "col-span-1 h-[300px]"
        }
    ];

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section id="gallery" className="py-24 md:py-32 bg-zinc-950 relative border-t border-zinc-900">
            {/* Ambient Background Glow */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-linear-to-t from-amber-900/10 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-4"
                        >
                            <div className="h-px w-8 bg-amber-400/50" />
                            <span className="text-amber-400 tracking-[0.4em] uppercase text-[10px] font-bold">Visual Tour</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight"
                        >
                            The <span className="font-semibold text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-600">Privilon</span> Experience
                        </motion.h2>
                    </div>

                    <motion.button
                        initial={{ opacity: 0, opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-amber-400 transition-colors"
                    >
                        View Full Gallery
                        <span className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800 group-hover:border-amber-400/50 transition-colors">
                            <ArrowUpRight size={14} className="group-hover:rotate-45 transition-transform" />
                        </span>
                    </motion.button>
                </div>

                {/* Bento Box Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 md:grid-rows-2"
                >
                    {galleryItems.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={itemVariants}
                            className={`group relative overflow-hidden rounded-sm bg-zinc-900 ${item.className}`}
                        >
                            {/* Image with slow zoom */}
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 opacity-70 group-hover:opacity-100"
                            />

                            {/* Multi-layered dark overlay */}
                            <div className="absolute inset-0 bg-zinc-950/40 group-hover:bg-transparent transition-colors duration-700" />
                            <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-700" />

                            {/* Glassmorphic Hover Content */}
                            <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                    <span className="inline-block px-3 py-1 mb-3 text-[9px] tracking-widest uppercase font-bold text-amber-400 bg-amber-400/10 backdrop-blur-md border border-amber-400/20 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                        {item.category}
                                    </span>
                                    <div className="flex justify-between items-end">
                                        <h3 className="text-xl md:text-2xl font-medium text-white tracking-wide">
                                            {item.title}
                                        </h3>
                                        <button className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm flex items-center justify-center border border-white/10 hover:bg-amber-500 hover:border-amber-500 hover:text-zinc-950 text-white transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0">
                                            <Maximize2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Gallery;