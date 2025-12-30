import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AboutSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const features = [
    { title: "Premium Quality", desc: "Top-tier materials & finishes." },
    { title: "Affordable Pricing", desc: "Luxury within your budget." },
    { title: "End-to-End Execution", desc: "From design to handover." },
    { title: "45-Day Delivery", desc: "On-time completion guarantee." }
  ];

  return (
    <section id="about" className="py-24 bg-cream relative overflow-hidden">
      <div className="container-custom px-6 lg:px-16" ref={containerRef}>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <p className="text-gold uppercase tracking-[0.2em] text-xs font-bold mb-4">Who We Are</p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-wood-darkest leading-tight">
                Transforming <br />
                <span className="italic text-gold">Dreams</span> Into Reality
              </h2>
            </div>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed mb-12">
              <p>
                <b>MVL Interio</b> is a premier interior design firm operating in <b>Vishakhapatnam</b> and <b>Hyderabad</b>. We specialize in creating affordable premium interiors that don't compromise on style or quality.
              </p>
              <p>
                Whether it's a celebrity home in Vizag or a modern apartment in Nallagandla, our team ensures every inch of your space is utilized effectively and aesthetically. We bring your vision to life with precision and passion.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {features.map((feat, i) => (
                <div key={i} className="border-l-2 border-gold/30 pl-4">
                  <h4 className="font-display text-xl text-wood-darkest mb-1">{feat.title}</h4>
                  <p className="text-sm text-muted-foreground">{feat.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Abstract Composition / Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[600px] w-full hidden lg:block"
          >
            {/* Main Image */}
            <div className="absolute inset-x-8 inset-y-0 rounded-full overflow-hidden border-2 border-gold/20 p-2">
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <img
                  src="/residential/IMG_4260.webp"
                  alt="Interior Detail"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-wood-darkest/10 mix-blend-multiply" />
              </div>
            </div>

            {/* Floating Stats Card */}
            <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white p-8 rounded-2xl shadow-strong max-w-[200px]">
              <p className="font-display text-5xl text-gold mb-2">50+</p>
              <p className="text-wood-darkest font-medium leading-snug">Projects Completed in Vizag & Hyd</p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
