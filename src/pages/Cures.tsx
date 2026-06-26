import { cures } from '../data/services';
import { Reveal } from '../components/Reveal';

export const Cures = () => {
  return (
    <section className="pt-40 lg:pt-56 pb-24 lg:pb-40 bg-espresso overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 lg:gap-32 items-center">
          <div className="w-full lg:w-1/2">
            <Reveal>
              <div className="flex items-center gap-6 mb-8">
                <span className="text-taupe font-serif text-3xl italic">03</span>
                <div className="h-px bg-taupe/30 w-24"></div>
              </div>
              <h1 className="text-5xl lg:text-7xl font-serif text-cream mb-10 leading-tight">
                Les cures, pour accompagner vos objectifs dans la durée
              </h1>
              <p className="text-xl text-cream/60 leading-relaxed font-light mb-16">
                Pour des objectifs plus réguliers, Nass Beauty propose des cures de 6 séances adaptées à vos besoins : corps entier, zone ciblée, drainage ou madérothérapie.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="space-y-6 mb-16">
                {cures.map((cure, index) => (
                  <div key={index} className="bg-white/5 p-8 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-white/5 hover:bg-white/10 transition-colors duration-500">
                    <div>
                      <h4 className="font-serif text-2xl text-cream mb-2">{cure.title}</h4>
                      <p className="text-sm text-taupe font-semibold tracking-widest uppercase">{cure.sessions}</p>
                    </div>
                    <div className="text-3xl font-serif text-cream shrink-0">
                      {cure.price}
                    </div>
                  </div>
                ))}
              </div>
              
              <a
                href="https://www.planity.com/nass-beauty-66000-perpignan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-cream text-espresso px-10 py-5 rounded-full font-semibold uppercase tracking-widest text-sm hover:bg-taupe hover:text-white transition-all duration-500 shadow-xl"
              >
                Réserver une cure
              </a>
            </Reveal>
          </div>

          <div className="w-full lg:w-1/2">
            <Reveal delay={0.4}>
              <div className="relative">
                <div className="absolute inset-0 bg-taupe/10 rounded-[3rem] translate-x-8 translate-y-8 blur-lg"></div>
                <img
                  src="/images/nass-beauty/06-body-care-cure.png"
                  alt="Soin corps"
                  loading="lazy"
                  className="rounded-[3rem] relative z-10 w-full object-cover aspect-[4/5] opacity-90"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
