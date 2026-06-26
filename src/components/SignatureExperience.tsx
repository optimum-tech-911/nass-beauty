import { motion } from 'framer-motion';
import { Reveal } from './Reveal';

export const SignatureExperience = () => {
  return (
    <section className="relative bg-espresso">
      {/* Immersive Background Banner */}
      <div className="h-[60vh] lg:h-[80vh] w-full relative overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="/images/nass-beauty/09-relaxation-banner.png"
          alt="Expérience relaxante"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-transparent opacity-90"></div>
      </div>

      {/* Sticky Text Block on Desktop */}
      <div className="relative -mt-32 lg:-mt-48 pb-24 z-10 max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="bg-cream p-10 lg:p-16 rounded-[2rem] shadow-2xl max-w-3xl lg:sticky lg:top-32">
            <h2 className="text-4xl lg:text-5xl font-serif text-espresso leading-tight mb-10">
              Une expérience douce, experte et profondément apaisante.
            </h2>

            <div className="space-y-6">
              {[
                { title: 'Douceur', desc: 'Un toucher attentif pour un relâchement total.' },
                { title: 'Expertise', desc: 'Des techniques maitrisées pour des soins efficaces.' },
                { title: 'Résultats visibles', desc: 'Une sensation de légèreté et d\'éclat dès la première séance.' }
              ].map((pillar, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-taupe mt-2.5 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-serif text-xl text-espresso mb-1">{pillar.title}</h3>
                    <p className="text-sm text-espresso/70">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
