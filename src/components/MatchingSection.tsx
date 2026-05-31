import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clothingItems } from "../data/mockData";

const MatchingSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % clothingItems.length);
  };

  const prev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + clothingItems.length) % clothingItems.length);
  };

  const item = clothingItems[activeIndex];

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0, rotateY: d > 0 ? 15 : -15 }),
    center: { x: 0, opacity: 1, rotateY: 0 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0, rotateY: d > 0 ? -15 : 15 }),
  };

  return (
    <section id="matching" className="py-24 sm:py-32 bg-gradient-to-b from-white to-[#FFC0CB]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#E60023]/10 text-[#E60023] text-sm font-semibold mb-4">
            Matching intelligent
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
            Trouvez votre prochain coup de coeur
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg">
            Notre algorithme analyse vos preferences et vous propose les pieces
            les plus compatibles avec votre style et votre garde-robe.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative perspective-1000">
            <div className="relative aspect-[3/4] max-w-md mx-auto">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={item.id}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl shadow-black/20"
                >
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="px-4 py-2 rounded-full bg-[#4CAF50] text-white font-bold text-sm shadow-lg"
                    >
                      {item.match}% match
                    </motion.div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-white/70 text-sm">
                      {item.brand} · Taille {item.size} · {item.distance}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prev}
                  className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-700 hover:text-[#E60023] transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={next}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] shadow-lg flex items-center justify-center text-white"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-12">
              {clothingItems.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > activeIndex ? 1 : -1);
                    setActiveIndex(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex ? "w-8 bg-[#E60023]" : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {clothingItems.map((card, i) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 8, boxShadow: "0 10px 40px rgba(0,0,0,0.1)" }}
                onClick={() => {
                  setDirection(i > activeIndex ? 1 : -1);
                  setActiveIndex(i);
                }}
                className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all border ${
                  i === activeIndex
                    ? "bg-white border-[#E60023]/30 shadow-lg shadow-[#E60023]/10"
                    : "bg-white/60 border-gray-100 hover:bg-white"
                }`}
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-black truncate">{card.title}</h4>
                  <p className="text-sm text-gray-500">Propose par {card.owner}</p>
                </div>
                <div className="flex flex-col items-end flex-shrink-0">
                  <span className="text-[#4CAF50] font-bold text-sm">{card.match}%</span>
                  <span className="text-xs text-gray-400">{card.distance}</span>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 py-3.5 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold text-sm hover:border-[#E60023] hover:text-[#E60023] transition-colors"
              >
                Passer
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(76,175,80,0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 py-3.5 rounded-xl bg-[#4CAF50] text-white font-semibold text-sm shadow-lg shadow-[#4CAF50]/30"
              >
                J&apos;aime
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MatchingSection;
