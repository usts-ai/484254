import React, { useState } from "react";
import { motion } from "framer-motion";
import { mapPoints } from "../data/mockData";

const MapSection: React.FC = () => {
  const [activePoint, setActivePoint] = useState(1);

  return (
    <section id="carte" className="py-24 sm:py-32 bg-gradient-to-b from-[#FFC0CB]/10 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#4CAF50]/10 text-[#4CAF50] text-sm font-semibold mb-4">
            Carte interactive
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
            Rencontrez-vous pres de chez vous
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg">
            Localisez les membres a proximite et choisissez le lieu ideal
            pour votre echange en toute securite.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4 order-2 lg:order-1"
          >
            {mapPoints.map((point, i) => (
              <motion.button
                key={point.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 6 }}
                onClick={() => setActivePoint(point.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all border ${
                  activePoint === point.id
                    ? "bg-white border-[#E60023]/30 shadow-lg"
                    : "bg-white/60 border-gray-100 hover:bg-white"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                    activePoint === point.id
                      ? "bg-gradient-to-br from-[#E60023] to-[#FF6F00]"
                      : "bg-gray-300"
                  }`}
                >
                  {point.name[0]}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-black">{point.name}</h4>
                  <p className="text-sm text-gray-500">
                    {point.id === 1 ? "1,2 km · Disponible" : `${(point.id * 0.9 + 0.5).toFixed(1)} km · En ligne`}
                  </p>
                </div>
                {activePoint === point.id && (
                  <motion.div
                    layoutId="map-active-indicator"
                    className="w-3 h-3 rounded-full bg-[#4CAF50]"
                  />
                )}
              </motion.button>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="p-5 rounded-2xl bg-black text-white mt-6"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E60023]/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#E60023]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Point de rencontre suggere</h4>
                  <p className="text-gray-400 text-sm">Cafe des Arts · Canal Saint-Martin, Paris</p>
                  <p className="text-[#4CAF50] text-xs mt-2 font-medium">Lieu public · Echange securise</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-3 order-1 lg:order-2"
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl shadow-black/15 border border-gray-200">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80"
                alt="Carte de Paris"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#002D62]/20 mix-blend-multiply" />

              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {mapPoints.map((point) =>
                  mapPoints
                    .filter((p) => p.id !== point.id && p.id <= activePoint)
                    .map((target) =>
                      point.id === activePoint ? (
                        <motion.line
                          key={`${point.id}-${target.id}`}
                          x1={point.x}
                          y1={point.y}
                          x2={target.x}
                          y2={target.y}
                          stroke="#E60023"
                          strokeWidth="0.3"
                          strokeDasharray="2 1"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 0.5 }}
                          transition={{ duration: 1 }}
                        />
                      ) : null
                    )
                )}
              </svg>

              {mapPoints.map((point) => (
                <motion.button
                  key={point.id}
                  onClick={() => setActivePoint(point.id)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{ left: `${point.x}%`, top: `${point.y}%` }}
                  whileHover={{ scale: 1.2 }}
                  animate={activePoint === point.id ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                  transition={activePoint === point.id ? { duration: 2, repeat: Infinity } : {}}
                >
                  <div className="relative">
                    {activePoint === point.id && (
                      <motion.div
                        animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 rounded-full bg-[#E60023]"
                      />
                    )}
                    <div
                      className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white text-xs sm:text-sm font-bold ${
                        activePoint === point.id
                          ? "bg-gradient-to-br from-[#E60023] to-[#FF6F00]"
                          : "bg-gray-600"
                      }`}
                    >
                      {point.name[0]}
                    </div>
                  </div>
                </motion.button>
              ))}

              <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-64 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-black">
                      {mapPoints.find((p) => p.id === activePoint)?.name}
                    </p>
                    <p className="text-xs text-gray-500">3 pieces disponibles</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-2.5 rounded-xl bg-[#4CAF50] text-white text-sm font-semibold"
                >
                  Proposer un rendez-vous
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
