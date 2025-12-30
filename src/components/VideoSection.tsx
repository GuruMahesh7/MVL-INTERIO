import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Carousel } from "@/components/ui/carousel";
import { Play } from 'lucide-react';

const videos = [
    {
        id: 1,
        title: "Luxury Villa Walkthrough",
        location: "Panorama Hills, Vizag",
        thumbnail: "/residential/GROND FLOOR DRAWING ROOM.webp",
        duration: "1:45"
    },
    {
        id: 2,
        title: "Modern Kitchen Tour",
        location: "Celebrity Towers, Vizag",
        thumbnail: "/residential/KITCHEN -2.webp",
        duration: "0:58"
    },
    {
        id: 3,
        title: "Master Bedroom Transformation",
        location: "Nallagandla, Hyderabad",
        thumbnail: "/residential/MASTER BEDROOM.webp",
        duration: "1:15"
    },
    {
        id: 4,
        title: "Spacious Living Room",
        location: "Augusta Residency, Hyd",
        thumbnail: "/residential/LIVING AND DINNING.webp",
        duration: "1:20"
    },
    {
        id: 5,
        title: "Elegant Wardrobe Design",
        location: "MVP Colony, Vizag",
        thumbnail: "/residential/IMG_4252.webp",
        duration: "0:45"
    }
];

const VideoCard = ({ video }: { video: typeof videos[0] }) => {
    return (
        <div className="relative h-[400px] md:h-[500px] w-full rounded-xl overflow-hidden cursor-pointer bg-slate-800">
            <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center group">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Play className="fill-white text-white ml-1" size={24} />
                </div>
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-gold uppercase tracking-widest text-xs font-bold mb-1">{video.location}</p>
                <h3 className="font-display text-white text-xl md:text-2xl mb-1">{video.title}</h3>
                <p className="text-white/60 text-xs">{video.duration}</p>
            </div>
        </div>
    );
};

const VideoSection = () => {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    return (
        <section id="videos" className="py-24 bg-wood-darkest relative">
            <div className="container-custom px-6 lg:px-16" ref={containerRef}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="mb-12"
                >
                    <p className="text-gold uppercase tracking-[0.2em] text-xs font-bold mb-4">Visual Stories</p>
                    <h2 className="font-display text-4xl md:text-6xl text-white">
                        Recent <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">Tours</span>
                    </h2>
                </motion.div>

                {/* Carousel Implementation */}
                <Carousel
                    options={{ align: 'start', loop: true }}
                    slides={videos.map((video) => (
                        <VideoCard key={video.id} video={video} />
                    ))}
                />
            </div>
        </section>
    );
};

export default VideoSection;
