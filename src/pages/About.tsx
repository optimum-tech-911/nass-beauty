import { MapPin, Calendar } from 'lucide-react';
import { Reveal } from '../components/Reveal';

export const About = () => {
  return (
    <>
      <section className="pt-40 lg:pt-56 pb-24 lg:pb-32 bg-espresso overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 lg:gap-32 items-center">
            <div className="w-full lg:w-5/12">
              <Reveal>
                <div className="flex items-center gap-6 mb-8">
                  <span className="text-taupe font-serif text-3xl italic">04</span>
                  <div className="h-px bg-taupe/30 w-24"></div>
                </div>
                <h1 className="text-5xl lg:text-7xl font-serif text-cream mb-10 leading-tight">
                  Le soin du détail
                </h1>
                <p className="text-xl text-cream/60 font-light leading-relaxed mb-8">
                  Textures douces, gestes précis, ambiance chaleureuse : chaque détail participe à créer une expérience de soin agréable, élégante et personnalisée.
                </p>
                <p className="text-lg text-cream/40 font-light leading-relaxed">
                  L'institut a été pensé comme un cocon où le temps s'arrête. Tout est mis en œuvre pour que vous vous sentiez unique, écoutée et choyée.
                </p>
              </Reveal>
            </div>

            <div className="w-full lg:w-7/12 relative">
              <Reveal delay={0.2}>
                <div className="relative z-10 w-4/5 ml-auto">
                  <div className="aspect-[4/3] rounded-[3rem] overflow-hidden">
                    <img
                      src="/images/nass-beauty/07-products-still-life.png"
                      alt="Produits de soin Nass Beauty"
                      loading="lazy"
                      className="w-full h-full object-cover opacity-80"
                    />
                  </div>
                </div>
              </Reveal>
              
              <Reveal delay={0.4}>
                <div className="absolute top-1/2 -translate-y-1/2 left-0 w-1/2 z-20">
                  <div className="aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-espresso">
                    <img
                      src="/images/nass-beauty/13-branded-products.png"
                      alt="Détails de marque"
                      loading="lazy"
                      className="w-full h-full object-cover opacity-90"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-cream px-10 py-5 rounded-full shadow-2xl text-espresso font-serif text-xl z-30">
                    Nass Beauty
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-espresso">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 lg:gap-32">
            <div>
              <Reveal>
                <h2 className="text-5xl lg:text-7xl font-serif text-cream mb-16">
                  Nous trouver
                </h2>
                
                <div className="space-y-12 mb-16">
                  <div className="flex items-start gap-6">
                    <MapPin className="text-taupe mt-2" size={32} />
                    <div>
                      <h3 className="font-serif text-3xl text-cream mb-2">Nass Beauty</h3>
                      <p className="text-xl text-cream/50 font-light">11 Rue Frédéric<br/>66000 Perpignan</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-taupe"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                    <a href="https://instagram.com/nas_sbeauty" target="_blank" rel="noopener noreferrer" className="text-xl text-cream/50 font-light hover:text-cream transition-colors">
                      @nas_sbeauty
                    </a>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <Calendar className="text-taupe" size={32} />
                    <span className="text-xl text-cream/50 font-light">Réservation via Planity</span>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-6">
                  <a
                    href="https://www.planity.com/nass-beauty-66000-perpignan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cream text-espresso px-10 py-4 rounded-full text-center font-bold tracking-widest uppercase text-sm hover:bg-taupe hover:text-white transition-all duration-500"
                  >
                    Réserver
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Nass+Beauty,+11+Rue+Frédéric,+66000+Perpignan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-white/20 text-cream px-10 py-4 rounded-full text-center font-bold tracking-widest uppercase text-sm hover:bg-white/10 transition-all duration-500"
                  >
                    Itinéraire
                  </a>
                </div>
              </Reveal>
            </div>
            
            <div className="h-96 lg:h-full min-h-[500px] w-full bg-white/5 rounded-[3rem] overflow-hidden relative border border-white/5">
              <Reveal>
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=11+Rue+Frédéric,+66000+Perpignan&zoom=15&size=800x800&scale=2&maptype=roadmap&style=feature:all|element:all|color:0x2A211B&style=feature:water|element:geometry|color:0x1a1411')] bg-cover bg-center opacity-70"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <MapPin className="text-taupe mb-6" size={56} />
                  <span className="text-espresso font-serif text-xl px-8 py-3 bg-cream/95 backdrop-blur-md rounded-full shadow-2xl">
                    11 Rue Frédéric, Perpignan
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
