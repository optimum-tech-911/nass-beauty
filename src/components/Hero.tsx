import { motion } from 'framer-motion';
import { Reveal } from './Reveal';

export const Hero = () => {
  return (
    <section id="accueil" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-cream">
      {/* Decorative desktop side label */}
      <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-espresso/40 tracking-widest text-xs uppercase z-10">
        Nass Beauty — Perpignan
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Content */}
        <div className="max-w-xl">
          <Reveal>
            <p className="text-taupe uppercase tracking-widest text-xs font-semibold mb-6">
              Institut de beauté à Perpignan
            </p>
          </Reveal>
          
          <Reveal delay={0.1}>
            <h1 className="text-5xl lg:text-7xl font-serif text-espresso leading-[1.1] mb-8">
              Votre parenthèse beauté & bien-être à Perpignan
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg text-espresso/80 leading-relaxed mb-10 max-w-md">
              Drainage lymphatique, madérothérapie et soins du visage dans un cadre doux, chaleureux et apaisant.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="https://www.planity.com/nass-beauty-66000-perpignan"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-espresso text-cream px-8 py-4 rounded-full text-center font-medium hover:bg-taupe transition-colors duration-300"
              >
                Prendre rendez-vous
              </a>
              <a
                href="#soins"
                className="border border-espresso text-espresso px-8 py-4 rounded-full text-center font-medium hover:bg-espresso/5 transition-colors duration-300"
              >
                Découvrir les soins
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="flex items-center gap-6 text-sm text-espresso/60 font-medium border-t border-espresso/10 pt-6">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-taupe"></span>
                Soins personnalisés
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-taupe"></span>
                Réservation en ligne
              </div>
              <div className="flex items-center gap-2 hidden sm:flex">
                <span className="w-1.5 h-1.5 rounded-full bg-taupe"></span>
                Cadre apaisant
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Image Composition */}
        <div className="relative h-[500px] lg:h-[700px] w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full rounded-[2rem] overflow-hidden relative"
          >
            <img
              src="/images/nass-beauty/01-hero-spa-room.png"
              alt="Intérieur de l'institut Nass Beauty"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-espresso/10 mix-blend-multiply"></div>
          </motion.div>

          {/* Floating mini cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-12 -left-6 lg:-left-12 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg border border-white/20"
          >
            <span className="text-espresso font-medium text-sm tracking-wide">Madérothérapie</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-32 -right-4 lg:-right-8 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg border border-white/20"
          >
            <span className="text-espresso font-medium text-sm tracking-wide">Drainage lymphatique</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg border border-white/20 hidden lg:block"
          >
            <span className="text-espresso font-medium text-sm tracking-wide">Hydraskin</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
