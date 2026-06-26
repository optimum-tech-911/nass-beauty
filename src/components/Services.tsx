import { services } from '../data/services';
import { Reveal } from './Reveal';

export const Services = () => {
  return (
    <section id="soins" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-taupe font-serif text-2xl italic">02</span>
            <div className="h-px bg-taupe/30 w-16"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif text-espresso mb-16">
            Des soins ciblés pour le corps et le visage
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.1}>
              <div className="group cursor-pointer bg-cream rounded-[2rem] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-espresso/5 flex flex-col h-full">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-serif text-espresso mb-4">
                    {service.title}
                  </h3>
                  <p className="text-sm text-espresso/70 mb-8 leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-sm font-medium text-espresso bg-white px-4 py-2 rounded-full">
                      {service.priceLabel}
                    </span>
                    <a
                      href="#tarifs"
                      className="text-sm font-medium text-taupe hover:text-espresso transition-colors"
                    >
                      Voir les tarifs
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
