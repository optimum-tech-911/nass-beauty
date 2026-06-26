import { Reveal } from './Reveal';

export const Intro = () => {
  return (
    <section className="py-24 lg:py-32 bg-cream" id="apropos">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div className="w-full lg:w-5/12 order-2 lg:order-1 relative">
            <Reveal>
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative">
                <img
                  src="/images/nass-beauty/02-room-experience.png"
                  alt="Atmosphère relaxante chez Nass Beauty"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-7/12 order-1 lg:order-2">
            <Reveal>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-taupe font-serif text-2xl italic">01</span>
                <div className="h-px bg-taupe/30 w-16"></div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-4xl lg:text-6xl font-serif text-espresso leading-tight mb-8">
                Un moment pour ralentir, respirer, et prendre soin de vous.
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg lg:text-xl text-espresso/70 leading-relaxed font-light">
                Chez Nass Beauty, chaque séance est pensée comme une vraie parenthèse. 
                L'institut vous accueille dans une atmosphère douce et apaisante pour 
                prendre soin du corps, révéler l'éclat du visage et vous offrir un 
                moment de détente complet.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
