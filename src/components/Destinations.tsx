import { motion } from 'framer-motion';
import { destinations } from '../data/mockData';

const typeColors: Record<string, string> = {
  Bus: 'bg-[#FFA500]',
  Train: 'bg-[#0D47A1]',
  Avion: 'bg-[#40E0D0]',
};

const Destinations = () => {
  return (
    <section id="destinations" className="py-20 md:py-28 bg-[#F5F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#40E0D0]/15 text-[#0D47A1] text-sm font-semibold mb-4">
            Destinations populaires
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#0D47A1] mb-4">
            Explorez l&apos;Afrique francophone
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Des milliers de trajets disponibles chaque jour vers les plus belles destinations du continent.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {destinations.map((dest, i) => (
            <motion.article
              key={dest.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-gray-200/50 cursor-pointer"
            >
              <div className="relative h-52 overflow-hidden">
                <motion.img
                  src={dest.image}
                  alt={`${dest.city}, ${dest.country}`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white ${typeColors[dest.type]}`}>
                  {dest.type}
                </span>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-2xl font-bold text-white">{dest.city}</h3>
                  <p className="text-white/80 text-sm">{dest.country}</p>
                </div>
              </div>
              <div className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">À partir de</p>
                  <p className="text-xl font-bold text-[#0D47A1]">
                    {dest.price} <span className="text-sm font-normal text-gray-500">FCFA</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Durée</p>
                  <p className="text-sm font-semibold text-gray-700">{dest.duration}</p>
                </div>
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 45 }}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFA500] to-[#FF8C00] flex items-center justify-center shadow-lg shadow-[#FFA500]/30"
                >
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
