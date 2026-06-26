import { motion } from 'framer-motion';
import { Reveal } from '../components/Reveal';

export const Home = () => {
  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-espresso">
        <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-cream/30 tracking-widest text-xs uppercase z-10">
          Nass Beauty — Perpignan
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-8 items-center relative z-10">
          <div className="max-w-xl">
            <Reveal>
              <p className="text-taupe uppercase tracking-widest text-xs font-semibold mb-6">
                Institut de beauté à Perpignan
              </p>
            </Reveal>
            
            <Reveal delay={0.2}>
              <h1 className="text-5xl lg:text-7xl xl:text-8xl font-serif text-cream leading-tight mb-8">
                Votre parenthèse beauté & bien-être
              </h1>
            </Reveal>

            <Reveal delay={0.4}>
              <p className="text-xl text-cream/70 leading-relaxed mb-12 max-w-md font-light">
                Drainage lymphatique, madérothérapie et soins du visage dans un cadre doux, chaleureux et apaisant.
              </p>
            </Reveal>
          </div>

          <div className="relative h-[600px] lg:h-[800px] w-full mt-10 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full rounded-[2rem] overflow-hidden relative"
            >
              <img
                src="/images/nass-beauty/01-hero-spa-room.png"
                alt="Intérieur de l'institut Nass Beauty"
                className="w-full h-full object-cover scale-105"
              />
              <div className="absolute inset-0 bg-espresso/20 mix-blend-overlay"></div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 -left-6 lg:-left-16 bg-espresso/80 backdrop-blur-xl px-8 py-4 rounded-2xl shadow-2xl border border-white/5"
            >
              <span className="text-cream font-medium text-sm tracking-widest uppercase">Madérothérapie</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-40 -right-4 lg:-right-12 bg-espresso/80 backdrop-blur-xl px-8 py-4 rounded-2xl shadow-2xl border border-white/5"
            >
              <span className="text-cream font-medium text-sm tracking-widest uppercase">Drainage lymphatique</span>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 lg:py-48 bg-espresso" id="apropos">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-center">
            <div className="w-full lg:w-5/12 order-2 lg:order-1 relative">
              <Reveal>
                <div className="aspect-[3/4] rounded-[2rem] overflow-hidden relative">
                  <img
                    src="/images/nass-beauty/02-room-experience.png"
                    alt="Atmosphère relaxante chez Nass Beauty"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-espresso/10 mix-blend-overlay"></div>
                </div>
              </Reveal>
            </div>

            <div className="w-full lg:w-7/12 order-1 lg:order-2">
              <Reveal>
                <div className="flex items-center gap-6 mb-10">
                  <span className="text-taupe font-serif text-3xl italic">01</span>
                  <div className="h-px bg-taupe/30 w-24"></div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <h2 className="text-5xl lg:text-7xl font-serif text-cream leading-tight mb-10">
                  Un moment pour ralentir et respirer.
                </h2>
              </Reveal>

              <Reveal delay={0.4}>
                <p className="text-xl lg:text-2xl text-cream/60 leading-relaxed font-light">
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

      <section className="relative bg-espresso">
        <div className="h-[70vh] lg:h-[90vh] w-full relative overflow-hidden">
          <motion.img
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut" }}
            src="/images/nass-beauty/09-relaxation-banner.png"
            alt="Expérience relaxante"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-transparent"></div>
        </div>

        <div className="relative -mt-40 lg:-mt-64 z-10 max-w-7xl mx-auto px-6 mb-32">
          <Reveal>
            <div className="bg-espresso/80 backdrop-blur-3xl p-12 lg:p-20 rounded-[3rem] shadow-2xl border border-white/5 max-w-4xl mx-auto">
              <h2 className="text-4xl lg:text-6xl font-serif text-cream leading-tight mb-16 text-center">
                Une expérience douce, experte et profondément apaisante.
              </h2>

              <div className="grid md:grid-cols-3 gap-12 text-center">
                {[
                  { title: 'Douceur', desc: 'Un toucher attentif pour un relâchement total.' },
                  { title: 'Expertise', desc: 'Des techniques maitrisées pour des soins efficaces.' },
                  { title: 'Résultats', desc: 'Une sensation de légèreté et d\'éclat dès la première séance.' }
                ].map((pillar, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-taupe mb-6"></div>
                    <h3 className="font-serif text-3xl text-cream mb-4">{pillar.title}</h3>
                    <p className="text-lg text-cream/50 font-light">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
