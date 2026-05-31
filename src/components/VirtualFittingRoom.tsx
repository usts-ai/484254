import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fittingItems } from "../data/mockData";

const VirtualFittingRoom: React.FC = () => {
  const [selected, setSelected] = useState(0);
  const [rotation, setRotation] = useState(0);

  return (
    <section id="essayage" className="py-24 sm:py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#E60023]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FF6F00]/15 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#FFC0CB] text-sm font-semibold mb-4">
            Cabine d&apos;essayage virtuelle
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Essayez avant de rencontrer
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Visualisez les pieces sur votre silhouette grace a notre cabine
            immersive en realite augmentee.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[3/4] max-w-lg mx-auto w-full"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 border border-white/10 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80"
                alt="Silhouette"
                className="w-full h-full object-cover opacity-60"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={selected}
                  initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                  animate={{ opacity: 0.85, scale: 1, rotateY: rotation }}
                  exit={{ opacity: 0, scale: 0.8, rotateY: 30 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center justify-center p-8"
                  style={{ perspective: 800 }}
                >
                  <img
                    src={fittingItems[selected].image}
                    alt={fittingItems[selected].name}
                    className="max-h-[70%] max-w-[80%] object-contain drop-shadow-2xl mix-blend-lighten"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-white text-xs font-medium">Essayage en direct</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                <div className="flex gap-2">
                  {["360", "Zoom", "Partager"].map((label) => (
                    <button
                      key={label}
                      className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-md text-white text-xs font-medium hover:bg-white/20 transition-colors"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -right-4 w-24 h-24 border border-dashed border-[#E60023]/30 rounded-full pointer-events-none hidden sm:block"
            />
          </motion.div>

          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {fittingItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setSelected(i);
                    setRotation((prev) => prev + 15);
                  }}
                  className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                    selected === i
                      ? "border-[#E60023] shadow-lg shadow-[#E60023]/30"
                      : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  {selected === i && (
                    <motion.div
                      layoutId="fitting-active"
                      className="absolute inset-0 border-2 border-[#E60023] rounded-2xl"
                    />
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-white text-xs font-medium">{item.name}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <h3 className="text-white font-semibold mb-4">Ajustement en temps reel</h3>
              <div className="space-y-4">
                {[
                  { label: "Taille", value: 75 },
                  { label: "Couleur", value: 60 },
                  { label: "Style", value: 90 },
                ].map((slider) => (
                  <div key={slider.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">{slider.label}</span>
                      <span className="text-[#FFC0CB] font-medium">{slider.value}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${slider.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 15px 40px rgba(230,0,35,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white font-bold text-base shadow-xl"
            >
              Proposer un echange
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualFittingRoom;
