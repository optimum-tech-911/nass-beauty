import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Soins', href: '/soins' },
    { name: 'Cures', href: '/cures' },
    { name: 'Tarifs', href: '/tarifs' },
    { name: 'À propos', href: '/a-propos' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          isScrolled ? 'bg-espresso/95 backdrop-blur-md shadow-lg shadow-black/10 py-4' : 'bg-transparent py-8 lg:py-10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex flex-col items-center gap-1 z-50 group">
            {/* Logo is much bigger now and centered visually when scrolled */}
            <img 
              src="/images/nass-beauty/11-logo-nass-beauty.png" 
              alt="Nass Beauty Logo" 
              className={`object-contain transition-all duration-700 rounded-lg ${
                isScrolled ? 'h-16 lg:h-20' : 'h-24 lg:h-32'
              }`} 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-sm tracking-widest uppercase text-cream/70 hover:text-white transition-colors relative group"
              >
                {link.name}
                {location.pathname === link.href && (
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-taupe"></span>
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="https://www.planity.com/nass-beauty-66000-perpignan"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cream text-espresso px-8 py-3 rounded-full text-sm font-semibold tracking-wide hover:bg-taupe hover:text-white transition-all duration-500 shadow-xl"
            >
              Réserver
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-cream p-2 z-50 relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Menu */}
      <div
        className={`fixed inset-0 bg-espresso z-40 transition-transform duration-700 ease-[0.16,1,0.3,1] flex flex-col justify-center px-8 ${
          isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="flex flex-col gap-8 mb-16">
          {navLinks.map((link, i) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-4xl font-serif text-cream text-center"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {link.name}
            </Link>
          ))}
        </div>
        
        <a
          href="https://www.planity.com/nass-beauty-66000-perpignan"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-cream text-espresso text-center px-8 py-5 rounded-full font-semibold tracking-widest uppercase text-sm mx-auto w-full max-w-sm hover:bg-taupe transition-colors"
        >
          Prendre rendez-vous
        </a>
      </div>
    </>
  );
};
