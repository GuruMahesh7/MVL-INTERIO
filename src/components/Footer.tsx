import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-wood-darkest text-white pt-24 pb-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

      <div className="container-custom px-6 lg:px-16 relative z-10">

        {/* Large Call to Action */}
        <div className="mb-24 border-b border-white/10 pb-24">
          <h2 className="font-display text-5xl md:text-7xl lg:text-[9vw] leading-[0.8] tracking-tighter text-white/90 mb-8">
            Let's build <br />
            <span className="text-white/30 transition-colors hover:text-gold cursor-default duration-500">something iconic.</span>
          </h2>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <p className="text-lg text-white/60 max-w-md">
              Ready to start your project? Contact us today for a consultation.
            </p>
            <a href="#contact" className="inline-flex items-center gap-4 group">
              <div className="h-[1px] w-12 bg-gold group-hover:w-24 transition-all duration-300" />
              <span className="uppercase tracking-widest text-sm font-bold group-hover:text-gold transition-colors">Start a Project</span>
            </a>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">

          <div className="md:col-span-4">
            <h3 className="font-display text-2xl mb-6">MVL Interio</h3>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Premier interior design and execution services in Vishakhapatnam and Hyderabad. Transforming spaces since 2024.
            </p>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <h4 className="text-gold uppercase tracking-widest text-xs font-bold mb-6">Sitemap</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-gold uppercase tracking-widest text-xs font-bold mb-6">Connect</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="https://www.instagram.com/mvlinterio/?igsh=MW5tbXM0MzkyM3dvNA%3D%3D#" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="mailto:contact@mvlinterio.com" className="hover:text-white transition-colors">Email</a></li>
              <li><a href="tel:+919391022433" className="hover:text-white transition-colors">Phone</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col justify-end">
            <button
              onClick={scrollToTop}
              className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-wood-darkest hover:border-gold transition-all duration-300 group"
            >
              <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-white/30 pt-8 border-t border-white/5">
          <p>&copy; {new Date().getFullYear()} MVL Interio. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
