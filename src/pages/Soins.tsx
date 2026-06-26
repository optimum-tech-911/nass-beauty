import { services } from '../data/services';
import { Reveal } from '../components/Reveal';

export const Soins = () => {
  return (
    <>
      <section className="pt-40 lg:pt-56 pb-24 lg:pb-32 bg-espresso">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-32">
              <h1 className="text-5xl lg:text-7xl font-serif text-cream mb-8">
                Des soins ciblés pour le corps et le visage
              </h1>
              <p className="text-xl text-cream/60 font-light leading-relaxed">
                Découvrez nos techniques signature pour stimuler les tissus, favoriser la sensation de légèreté et raviver l'éclat de votre peau.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.1}>
                <div className="group cursor-pointer bg-white/5 rounded-[3rem] overflow-hidden transition-all duration-700 hover:bg-white/10 border border-white/5 flex flex-col h-full">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                    />
                  </div>
                  <div className="p-10 lg:p-12 flex flex-col flex-grow">
                    <h3 className="text-3xl font-serif text-cream mb-6">
                      {service.title}
                    </h3>
                    <p className="text-lg text-cream/60 mb-10 leading-relaxed font-light flex-grow">
                      {service.description}
                    </p>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-auto gap-6 pt-8 border-t border-white/10">
                      <span className="text-lg font-serif text-taupe">
                        {service.priceLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-espresso relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-taupe/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            <div className="w-full lg:w-1/2 order-2 lg:order-1 relative z-10">
              <Reveal>
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
                  <img
                    src="/images/nass-beauty/10-skin-glow.png"
                    alt="Éclat naturel de la peau"
                    loading="lazy"
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
              </Reveal>
            </div>

            <div className="w-full lg:w-1/2 order-1 lg:order-2 relative z-10">
              <Reveal>
                <div className="flex items-center gap-6 mb-8">
                  <span className="text-taupe font-serif text-3xl italic">02</span>
                  <div className="h-px bg-taupe/30 w-24"></div>
                </div>
                <h2 className="text-5xl lg:text-7xl font-serif text-cream mb-10 leading-tight">
                  Révéler l'éclat naturel de votre peau
                </h2>
                <p className="text-xl text-cream/60 leading-relaxed font-light mb-12">
                  Le soin profond du visage aide à nettoyer, hydrater et raviver l'éclat du teint dans une atmosphère douce et relaxante. Idéal pour retrouver un teint lumineux.
                </p>
                
                <a
                  href="https://www.planity.com/nass-beauty-66000-perpignan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border border-taupe text-taupe px-10 py-5 rounded-full font-semibold uppercase tracking-widest text-sm hover:bg-taupe hover:text-espresso transition-all duration-500"
                >
                  Réserver Hydraskin
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
