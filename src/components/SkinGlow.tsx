import { Reveal } from './Reveal';

export const SkinGlow = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <Reveal>
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden">
                <img
                  src="/images/nass-beauty/10-skin-glow.png"
                  alt="Éclat naturel de la peau"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Text */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <Reveal>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-taupe font-serif text-2xl italic">05</span>
                <div className="h-px bg-taupe/30 w-16"></div>
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif text-espresso mb-8 leading-tight">
                Révéler l'éclat naturel de votre peau
              </h2>
              <p className="text-lg text-espresso/70 leading-relaxed mb-10">
                Le soin profond du visage aide à nettoyer, hydrater et raviver l'éclat du teint dans une atmosphère douce et relaxante.
              </p>
              
              <a
                href="#soins"
                className="inline-block border border-espresso text-espresso px-8 py-4 rounded-full font-medium hover:bg-espresso hover:text-cream transition-colors duration-300"
              >
                Découvrir Hydraskin
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
