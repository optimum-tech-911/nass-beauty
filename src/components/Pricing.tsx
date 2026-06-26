import { useState } from 'react';
import { pricingPrestations, pricingCures } from '../data/pricing';
import { Reveal } from './Reveal';

export const Pricing = () => {
  const [activeTab, setActiveTab] = useState<'prestations' | 'cures'>('prestations');

  const currentPricing = activeTab === 'prestations' ? pricingPrestations : pricingCures;

  return (
    <section id="tarifs" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif text-espresso mb-8">Tarifs</h2>
            
            {/* Segmented Control */}
            <div className="inline-flex bg-cream p-1.5 rounded-full relative">
              <button
                onClick={() => setActiveTab('prestations')}
                className={`relative px-8 py-3 rounded-full text-sm font-medium transition-colors duration-300 z-10 ${
                  activeTab === 'prestations' ? 'text-cream' : 'text-espresso/70 hover:text-espresso'
                }`}
              >
                Prestations
              </button>
              <button
                onClick={() => setActiveTab('cures')}
                className={`relative px-8 py-3 rounded-full text-sm font-medium transition-colors duration-300 z-10 ${
                  activeTab === 'cures' ? 'text-cream' : 'text-espresso/70 hover:text-espresso'
                }`}
              >
                Cures
              </button>
              
              {/* Active Tab Indicator */}
              <div 
                className={`absolute top-1.5 bottom-1.5 bg-espresso rounded-full transition-all duration-300 ease-out`}
                style={{
                  left: activeTab === 'prestations' ? '6px' : 'calc(50% + 3px)',
                  width: 'calc(50% - 9px)'
                }}
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="space-y-4 mb-12 min-h-[400px]">
            {currentPricing.map((item, index) => (
              <div 
                key={index}
                className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl hover:bg-cream transition-colors duration-300 border border-transparent hover:border-espresso/5"
              >
                <div className="mb-2 sm:mb-0 pr-4">
                  <h3 className="font-serif text-xl text-espresso">{item.name}</h3>
                  <span className="text-sm text-taupe font-medium">
                    {'duration' in item ? item.duration : item.sessions}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:block h-px w-12 bg-espresso/10 group-hover:bg-taupe/30 transition-colors"></div>
                  <span className="text-2xl font-serif text-espresso whitespace-nowrap">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <a
              href="https://www.planity.com/nass-beauty-66000-perpignan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-espresso text-cream px-10 py-4 rounded-full font-medium hover:bg-taupe transition-colors duration-300 shadow-lg shadow-espresso/20 hover:shadow-xl hover:shadow-taupe/20"
            >
              Réserver sur Planity
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
