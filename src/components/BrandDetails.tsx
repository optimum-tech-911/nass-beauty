import { Reveal } from './Reveal';

export const BrandDetails = () => {
  return (
    <section className="py-24 lg:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Text Content */}
          <div className="w-full lg:w-5/12">
            <Reveal>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-taupe font-serif text-2xl italic">04</span>
                <div className="h-px bg-taupe/30 w-16"></div>
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif text-espresso mb-8 leading-tight">
                Le soin du détail
              </h2>
              <p className="text-lg text-espresso/70 leading-relaxed">
                Textures douces, gestes précis, ambiance chaleureuse : chaque détail participe à créer une expérience de soin agréable, élégante et personnalisée.
              </p>
            </Reveal>
          </div>

          {/* Dynamic Image Composition */}
          <div className="w-full lg:w-7/12 relative">
            <Reveal delay={0.2}>
              <div className="relative z-10 w-4/5 ml-auto">
                <div className="aspect-[4/3] rounded-[2rem] overflow-hidden">
                  <img
                    src="/images/nass-beauty/07-products-still-life.png"
                    alt="Produits de soin Nass Beauty"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
            
            <Reveal delay={0.4}>
              <div className="absolute top-1/2 -translate-y-1/2 left-0 w-2/5 z-20">
                <div className="aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl shadow-espresso/10 border-4 border-cream">
                  <img
                    src="/images/nass-beauty/13-branded-products.png"
                    alt="Détails de marque"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating label */}
                <div className="absolute -bottom-4 -right-4 bg-white px-6 py-3 rounded-full shadow-lg text-espresso font-serif italic text-lg z-30">
                  Nass Beauty
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
