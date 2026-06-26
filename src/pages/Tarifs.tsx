import { useState } from 'react';
import { pricingPrestations, pricingCures } from '../data/pricing';
import { Reveal } from '../components/Reveal';

export const Tarifs = () => {
  const [activeTab, setActiveTab] = useState<'prestations' | 'cures'>('prestations');
  const currentPricing = activeTab === 'prestations' ? pricingPrestations : pricingCures;

  return (
    <section className="pt-40 lg:pt-56 pb-24 lg:pb-40 bg-espresso min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-24">
            <h1 className="text-5xl lg:text-7xl font-serif text-cream mb-16">Tarifs</h1>
            
            <div className="inline-flex bg-white/5 p-2 rounded-full relative border border-white/5">
              <button
                onClick={() => setActiveTab('prestations')}
                className={`relative px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase transition-colors duration-500 z-10 ${
                  activeTab === 'prestations' ? 'text-espresso' : 'text-cream/50 hover:text-cream'
                }`}
              >
                Prestations
              </button>
              <button
                onClick={() => setActiveTab('cures')}
                className={`relative px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase transition-colors duration-500 z-10 ${
                  activeTab === 'cures' ? 'text-espresso' : 'text-cream/50 hover:text-cream'
                }`}
              >
                Cures
              </button>
              
              <div 
                className={`absolute top-2 bottom-2 bg-cream rounded-full transition-all duration-500 ease-[0.16,1,0.3,1]`}
                style={{
                  left: activeTab === 'prestations' ? '8px' : 'calc(50% + 4px)',
                  width: 'calc(50% - 12px)'
                }}
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="space-y-6 mb-20 min-h-[400px]">
            {currentPricing.map((item, index) => (
              <div 
                key={index}
                className="group flex flex-col sm:flex-row sm:items-center justify-between p-8 rounded-3xl hover:bg-white/5 transition-all duration-500 border border-transparent hover:border-white/5"
              >
                <div className="mb-4 sm:mb-0 pr-6">
                  <h3 className="font-serif text-2xl lg:text-3xl text-cream mb-2">{item.name}</h3>
                  <span className="text-sm tracking-widest uppercase text-taupe font-semibold">
                    {'duration' in item ? item.duration : item.sessions}
                  </span>
                </div>
                <div className="flex items-center gap-8">
                  <div className="hidden sm:block h-px w-24 bg-white/10 group-hover:bg-taupe/30 transition-colors duration-500"></div>
                  <span className="text-3xl lg:text-4xl font-serif text-cream whitespace-nowrap">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <a
              href="https://www.planity.com/nass-beauty-66000-perpignan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-cream text-espresso px-12 py-5 rounded-full font-bold tracking-widest uppercase text-sm hover:bg-taupe hover:text-white transition-all duration-500 shadow-2xl"
            >
              Réserver sur Planity
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
