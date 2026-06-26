import { MapPin, Calendar } from 'lucide-react';
import { Reveal } from './Reveal';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Info */}
          <div>
            <Reveal>
              <h2 className="text-4xl lg:text-5xl font-serif text-espresso mb-10">
                Nous trouver
              </h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <MapPin className="text-taupe mt-1" size={24} />
                  <div>
                    <h3 className="font-serif text-xl text-espresso mb-1">Nass Beauty</h3>
                    <p className="text-espresso/70">11 Rue Frédéric<br/>66000 Perpignan</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-taupe"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  <a href="https://instagram.com/nas_sbeauty" target="_blank" rel="noopener noreferrer" className="text-espresso/70 hover:text-espresso transition-colors">
                    @nas_sbeauty
                  </a>
                </div>
                
                <div className="flex items-center gap-4">
                  <Calendar className="text-taupe" size={24} />
                  <span className="text-espresso/70">Réservation via Planity</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://www.planity.com/nass-beauty-66000-perpignan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-espresso text-cream px-8 py-3 rounded-full text-center font-medium hover:bg-taupe transition-colors duration-300"
                >
                  Réserver sur Planity
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Nass+Beauty,+11+Rue+Frédéric,+66000+Perpignan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-espresso text-espresso px-8 py-3 rounded-full text-center font-medium hover:bg-espresso/5 transition-colors duration-300"
                >
                  Itinéraire
                </a>
                <a
                  href="https://instagram.com/nas_sbeauty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-espresso text-espresso px-8 py-3 rounded-full text-center font-medium hover:bg-espresso/5 transition-colors duration-300"
                >
                  Instagram
                </a>
              </div>
            </Reveal>
          </div>
          
          {/* Map Placeholder */}
          <div className="h-80 lg:h-full min-h-[400px] w-full bg-cream rounded-[2rem] overflow-hidden relative border border-espresso/10">
            <Reveal>
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=11+Rue+Frédéric,+66000+Perpignan&zoom=15&size=800x800&scale=2&maptype=roadmap&style=feature:all|element:all|color:0xf7f1e8&style=feature:water|element:geometry|color:0xe3d9cb')] bg-cover bg-center opacity-50 grayscale"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <MapPin className="text-espresso mb-4" size={48} />
                <span className="text-espresso font-medium px-6 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm">
                  11 Rue Frédéric, Perpignan
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
