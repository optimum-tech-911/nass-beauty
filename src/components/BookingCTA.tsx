import { Reveal } from './Reveal';

export const BookingCTA = () => {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-xl shadow-espresso/5 flex flex-col md:flex-row items-stretch">
            {/* Image Side */}
            <div className="w-full md:w-5/12 h-64 md:h-auto relative">
              <img
                src="/images/nass-beauty/08-booking-phone.png"
                alt="Réservation en ligne via Planity"
                loading="lazy"
                className="w-full h-full object-cover absolute inset-0"
              />
            </div>
            
            {/* Text Side */}
            <div className="w-full md:w-7/12 p-10 lg:p-16 flex flex-col justify-center">
              <h2 className="text-3xl lg:text-4xl font-serif text-espresso leading-tight mb-6">
                Réservez votre moment bien-être en quelques clics
              </h2>
              <p className="text-espresso/70 mb-10 leading-relaxed">
                Choisissez votre soin, votre créneau et réservez directement en ligne via Planity.
              </p>
              
              <div>
                <a
                  href="https://www.planity.com/nass-beauty-66000-perpignan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-espresso text-cream px-8 py-4 rounded-full font-medium hover:bg-taupe transition-colors duration-300"
                >
                  Prendre rendez-vous
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
