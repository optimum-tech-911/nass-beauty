import { cures } from '../data/services';
import { Reveal } from './Reveal';

export const Cures = () => {
  return (
    <section id="cures" className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <Reveal>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-taupe font-serif text-2xl italic">03</span>
                <div className="h-px bg-taupe/30 w-16"></div>
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif text-espresso mb-8 leading-tight">
                Les cures, pour accompagner vos objectifs dans la durée
              </h2>
              <p className="text-lg text-espresso/70 leading-relaxed mb-10">
                Pour des objectifs plus réguliers, Nass Beauty propose des cures de 6 séances adaptées à vos besoins : corps entier, zone ciblée, drainage ou madérothérapie.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="space-y-4 mb-10">
                {cures.map((cure, index) => (
                  <div key={index} className="bg-white p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-espresso/5 shadow-sm hover:shadow-md transition-shadow">
                    <div>
                      <h4 className="font-serif text-xl text-espresso mb-1">{cure.title}</h4>
                      <p className="text-sm text-taupe font-medium">{cure.sessions}</p>
                    </div>
                    <div className="text-2xl font-serif text-espresso shrink-0">
                      {cure.price}
                    </div>
                  </div>
                ))}
              </div>
              
              <a
                href="https://www.planity.com/nass-beauty-66000-perpignan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-espresso text-cream px-8 py-4 rounded-full font-medium hover:bg-taupe transition-colors duration-300"
              >
                Réserver une cure
              </a>
            </Reveal>
          </div>

          {/* Image */}
          <div className="w-full lg:w-1/2">
            <Reveal delay={0.3}>
              <div className="relative">
                <div className="absolute inset-0 bg-taupe/20 rounded-[2rem] translate-x-6 translate-y-6"></div>
                <img
                  src="/images/nass-beauty/06-body-care-cure.png"
                  alt="Soin corps"
                  loading="lazy"
                  className="rounded-[2rem] relative z-10 w-full object-cover aspect-[4/5]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
