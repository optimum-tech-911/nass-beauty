export const Footer = () => {
  return (
    <footer className="bg-espresso text-cream py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start">
            <img 
              src="/images/nass-beauty/11-logo-nass-beauty.png" 
              alt="Nass Beauty" 
              className="h-20 object-contain mb-4 rounded-lg opacity-90"
            />
            <p className="text-cream/70 text-sm max-w-xs text-center md:text-left">
              Drainage lymphatique, madérothérapie & soins du visage à Perpignan.
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <a href="https://www.planity.com/nass-beauty-66000-perpignan" target="_blank" rel="noopener noreferrer" className="hover:text-taupe transition-colors">Planity</a>
            <a href="https://instagram.com/nas_sbeauty" target="_blank" rel="noopener noreferrer" className="hover:text-taupe transition-colors">Instagram</a>
            <a href="#contact" className="hover:text-taupe transition-colors">Contact</a>
            <a href="#tarifs" className="hover:text-taupe transition-colors">Tarifs</a>
          </div>
        </div>
        
        <div className="pt-8 border-t border-cream/10 text-center md:flex md:justify-between items-center text-xs text-cream/50">
          <p>&copy; {new Date().getFullYear()} Nass Beauty. Tous droits réservés.</p>
          <div className="mt-4 md:mt-0 flex gap-4 justify-center">
            <a href="#" className="hover:text-cream transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-cream transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
