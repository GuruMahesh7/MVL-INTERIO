import { useState, useEffect } from 'react';
import { Menu, X, Instagram, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Videos', href: '#videos' }, /* Replaced Portfolio with Videos as a suitable place */
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Floating Navbar Container */}
      <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">

        {/* The Navbar Pill */}
        <div className={`pointer-events-auto bg-wood-darkest/95 backdrop-blur-lg text-white rounded-full transition-all duration-500 shadow-strong border border-white/10 flex items-center justify-between
          ${scrolled ? 'py-3 px-6 w-[90%] md:w-auto gap-4 md:gap-8' : 'py-4 px-8 w-[95%] md:w-auto gap-8 md:gap-16'}
        `}>

          {/* Logo */}
          <a href="#" className="font-display font-bold text-xl md:text-2xl tracking-tighter hover:text-gold transition-colors whitespace-nowrap">
            MVL <span className="text-gold">.</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium uppercase tracking-widest text-white/70 hover:text-white hover:text-gold transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://www.instagram.com/mvlinterio/?igsh=MW5tbXM0MzkyM3dvNA%3D%3D#"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-wood-darkest transition-all"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#contact"
              className={`bg-gold text-wood-darkest px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors
                 ${scrolled ? 'hidden lg:block' : 'block'}
               `}
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-1"
            onClick={() => setIsOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-wood-darkest/98 backdrop-blur-xl transition-all duration-500 flex flex-col justify-center items-center gap-8
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
      >
        <button
          className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
          onClick={() => setIsOpen(false)}
        >
          <X size={32} />
        </button>

        <div className="text-center space-y-6">
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block font-display text-4xl md:text-5xl text-white hover:text-gold transition-colors"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex gap-6 mt-8">
          <a href="https://www.instagram.com/mvlinterio/?igsh=MW5tbXM0MzkyM3dvNA%3D%3D#" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-gold hover:text-wood-darkest transition-all">
            <Instagram size={24} />
          </a>
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-gold hover:text-wood-darkest transition-all">
            <Phone size={24} />
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
