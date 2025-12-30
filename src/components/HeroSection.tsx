import { useState, useEffect } from 'react';

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full bg-background flex items-center pt-36 lg:pt-32 overflow-hidden"
    >
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-wood-light/10 -skew-x-12 translate-x-1/4 z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] z-0" />

      <div className="container-custom px-6 lg:px-16 w-full h-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 h-full items-center">

          {/* Left Column: Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center items-start space-y-2 lg:space-y-6">
            <div className="overflow-hidden">
              <p className={`font-sans text-gold font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4 opacity-0 ${isLoaded ? 'animate-fade-up opacity-100' : ''}`} style={{ animationDelay: '0.2s' }}>
                Est. 2024 • Vizag & Hyderabad
              </p>
            </div>

            <div className="relative">
              <h1 className={`font-display font-medium text-[15vw] lg:text-[10vw] leading-[0.9] tracking-tighter text-wood-darkest opacity-0 ${isLoaded ? 'animate-slide-left-reveal opacity-100' : ''}`} style={{ animationDelay: '0.4s' }}>
                MVL
              </h1>
              <h1 className={`font-display font-medium text-[15vw] lg:text-[10vw] leading-[0.9] tracking-tighter text-wood-darkest ml-12 lg:ml-24 opacity-0 ${isLoaded ? 'animate-slide-left-reveal opacity-100' : ''}`} style={{ animationDelay: '0.6s' }}>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-wood-darkest to-wood-medium">INTERIO</span>
              </h1>
            </div>

            <p className={`font-sans text-muted-foreground text-lg md:text-xl max-w-lg mt-8 leading-relaxed opacity-0 ${isLoaded ? 'animate-fade-up opacity-100' : ''}`} style={{ animationDelay: '0.8s' }}>
              Crafting affordable premium interiors that tell your story. Transforming spaces into timeless experiences.
            </p>

            <div className={`pt-8 opacity-0 ${isLoaded ? 'animate-fade-up opacity-100' : ''}`} style={{ animationDelay: '1.0s' }}>
              <button
                onClick={() => {
                  const videosSection = document.getElementById('videos');
                  if (videosSection) {
                    videosSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group relative px-8 py-4 bg-wood-darkest text-white overflow-hidden rounded-full transition-all hover:w-full min-w-[200px]"
              >
                <span className="relative z-10 font-bold tracking-widest uppercase text-sm group-hover:text-gold transition-colors block text-center">View Our Work</span>
                <div className="absolute inset-0 bg-wood-medium transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              </button>
            </div>
          </div>

          {/* Right Column: Featured Image Card */}
          <div className="lg:col-span-5 relative h-[50vh] lg:h-[80vh] flex items-center justify-center">
            <div className={`relative w-full h-full rounded-[2rem] overflow-hidden shadow-strong transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`} style={{ transitionDelay: '0.5s' }}>
              <img
                src="/residential/GROND FLOOR DRAWING ROOM.webp"
                alt="Modern Interior"
                className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[2s]"
              />

              {/* Floating Badge */}
              <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl text-white">
                <p className="text-xs font-bold uppercase tracking-wider mb-1">Featured</p>
                <p className="font-display text-lg">Panorama Hills</p>
              </div>
            </div>

            {/* Decorative Element behind image */}
            <div className="absolute -z-10 -bottom-12 -left-12 w-full h-full border-2 border-gold/30 rounded-[2rem] hidden lg:block" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
