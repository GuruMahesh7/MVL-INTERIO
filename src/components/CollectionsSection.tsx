import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const services = [
    { id: 1, title: 'Full Home Interiors', category: 'Design & Execution', image: "/residential/IMG_4264.webp", span: "md:col-span-2 md:row-span-2" },
    { id: 2, title: 'Modular Kitchens', category: 'Functionality', image: "/residential/KITCHEN -2.webp", span: "md:col-span-1 md:row-span-1" },
    { id: 3, title: 'Luxury Wardrobes', category: 'Storage', image: "/residential/MASTER BEDROOM.webp", span: "md:col-span-1 md:row-span-1" },
    { id: 4, title: 'Renovation', category: 'Transformation', image: "/residential/LIVING AND DINNING.webp", span: "md:col-span-1 md:row-span-2" },
    { id: 5, title: 'TV Units & Crockery', category: 'Bespoke Units', image: "/residential/IMG_4252.webp", span: "md:col-span-2 md:row-span-1" },
];

const CollectionsSection = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    return (
        <section id="services" className="py-24 bg-background relative overflow-hidden" ref={sectionRef}>
            <div className="container-custom px-4 md:px-8 lg:px-16">

                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <p className="text-gold uppercase tracking-[0.2em] text-xs font-bold mb-4">What We Do</p>
                        <h2 className="font-display text-4xl md:text-5xl lg:text-7xl text-foreground">
                            Our Services
                        </h2>
                    </div>
                    <p className="text-muted-foreground max-w-sm text-lg leading-relaxed">
                        Comprehensive interior solutions tailored to your lifestyle. From concept to completion.
                    </p>
                </div>

                {/* Masonry Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`group relative rounded-3xl overflow-hidden cursor-pointer bg-muted ${service.span}`}
                        >
                            {/* Image Background */}
                            <div className="absolute inset-0 w-full h-full">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                            </div>

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <p className="text-gold uppercase tracking-widest text-xs font-bold mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                        {service.category}
                                    </p>
                                    <div className="flex justify-between items-end">
                                        <h3 className="font-display text-2xl md:text-3xl lg:text-4xl leading-tight">
                                            {service.title}
                                        </h3>
                                        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold hover:text-wood-darkest">
                                            <ArrowUpRight size={20} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CollectionsSection;
