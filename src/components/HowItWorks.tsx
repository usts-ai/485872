import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Recherchez',
    description: 'Trouvez le trajet idéal parmi des centaines d\'offres de transport à travers l\'Afrique.',
    color: 'from-[#00BFFF] to-[#40E0D0]',
  },
  {
    number: '02',
    title: 'Réservez',
    description: 'Choisissez votre siège, ajoutez vos bagages et confirmez en quelques secondes.',
    color: 'from-[#FFA500] to-[#FF8C00]',
  },
  {
    number: '03',
    title: 'Voyagez',
    description: 'Recevez votre billet numérique et suivez votre trajet en temps réel jusqu\'à destination.',
    color: 'from-[#0D47A1] to-[#1565C0]',
  },
];

const HowItWorks = () => {
  return (
    <section id="comment" className="py-20 md:py-28 bg-gradient-to-br from-[#0D47A1] to-[#1565C0] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 border border-white rounded-full" />
        <div className="absolute bottom-20 right-10 w-96 h-96 border border-white rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#40E0D0] text-sm font-semibold mb-4">
            Comment ça marche
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Trois étapes, zéro stress
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-lg">
            Réserver un billet de transport n&apos;a jamais été aussi simple.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-6 relative">
          <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-[#40E0D0] via-[#FFA500] to-[#00BFFF] opacity-30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="relative text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl`}
              >
                <span className="text-2xl font-black text-white">{step.number}</span>
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-white/70 leading-relaxed max-w-xs mx-auto">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
