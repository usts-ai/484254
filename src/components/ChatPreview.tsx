import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { chatMessages } from "../data/mockData";

const ChatPreview: React.FC = () => {
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    let index = 0;
    const showNext = () => {
      if (index < chatMessages.length) {
        if (!chatMessages[index].isMe) {
          setTyping(true);
          setTimeout(() => {
            setTyping(false);
            setVisibleMessages((prev) => [...prev, chatMessages[index].id]);
            index++;
            setTimeout(showNext, 1200);
          }, 1000);
        } else {
          setVisibleMessages((prev) => [...prev, chatMessages[index].id]);
          index++;
          setTimeout(showNext, 800);
        }
      }
    };

    const timer = setTimeout(showNext, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="chat" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#FFC0CB]/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF6F00]/10 text-[#FF6F00] text-sm font-semibold mb-4">
              Chat integre
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
              Discutez et organisez vos rencontres
            </h2>
            <p className="text-gray-500 text-base sm:text-lg mb-8 leading-relaxed">
              Echangez directement avec les membres, negociez les details
              et planifiez votre rendez-vous en quelques messages.
            </p>

            <div className="space-y-4">
              {[
                "Messages en temps reel",
                "Partage de localisation securise",
                "Historique des conversations",
              ].map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-[#4CAF50]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-[#4CAF50]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative max-w-md mx-auto w-full"
          >
            <div className="bg-gray-50 rounded-3xl shadow-2xl shadow-black/10 border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] px-5 py-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/30">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
                    alt="Camille"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-semibold text-sm">Camille</h4>
                  <p className="text-white/70 text-xs">En ligne</p>
                </div>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-3 h-72 sm:h-80 overflow-y-auto">
                <AnimatePresence>
                  {chatMessages
                    .filter((m) => visibleMessages.includes(m.id))
                    .map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                            msg.isMe
                              ? "bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white rounded-br-md"
                              : "bg-white text-gray-700 shadow-sm border border-gray-100 rounded-bl-md"
                          }`}
                        >
                          <p>{msg.text}</p>
                          <span className={`text-[10px] mt-1 block ${msg.isMe ? "text-white/60" : "text-gray-400"}`}>
                            {msg.time}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                </AnimatePresence>

                <AnimatePresence>
                  {typing && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex justify-start"
                    >
                      <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm border border-gray-100 flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                            className="w-2 h-2 rounded-full bg-gray-300"
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="p-4 border-t border-gray-100 flex gap-2">
                <input
                  type="text"
                  placeholder="Ecrivez votre message..."
                  readOnly
                  className="flex-1 px-4 py-3 rounded-xl bg-gray-100 text-sm text-gray-500 outline-none"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#E60023] to-[#FF6F00] flex items-center justify-center flex-shrink-0"
                >
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </motion.button>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-4 sm:-right-8 bg-white rounded-2xl shadow-xl p-3 border border-gray-100 hidden sm:block"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#4CAF50]/10 flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#4CAF50]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-black">RDV confirme</p>
                  <p className="text-[10px] text-gray-400">Samedi 15h</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChatPreview;
