import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Shield, Zap } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    { title: "AI Product Development", icon: <Zap className="w-8 h-8" />, glow: "#00E5FF" },
    { title: "Full Stack Engineering Projects", icon: <Star className="w-8 h-8" />, glow: "#4F8CFF" },
    { title: "UI/UX Design Systems", icon: <Shield className="w-8 h-8" />, glow: "#00E5FF" },
    { title: "Automation Workflow Development", icon: <Trophy className="w-8 h-8" />, glow: "#4F8CFF" }
  ];

  return (
    <section className="py-24 relative" id="achievements">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center lg:text-left"
        >
          <h2 className="text-3xl md:text-5xl font-space font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F8CFF] to-[#00E5FF]">ACHIEVEMENTS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#4F8CFF] to-transparent rounded-full mx-auto lg:mx-0" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="relative p-6 md:p-8 rounded-2xl glass-card border border-white/10 group overflow-hidden cursor-default flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6"
            >
              {/* Animated Glow Overlay */}
              <motion.div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at right center, ${item.glow}20 0%, transparent 70%)` }}
              />
              
              <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-[#00E5FF]/50 transition-colors duration-300 relative z-10">
                <div className="text-gray-300 group-hover:text-[#00E5FF] transition-colors duration-300 drop-shadow-[0_0_10px_rgba(0,229,255,0.5)]">
                  {item.icon}
                </div>
              </div>

              <div className="relative z-10 flex items-center min-h-[64px]">
                <h3 className="text-xl md:text-2xl font-space font-bold text-white group-hover:neon-text transition-all duration-300">
                  {item.title}
                </h3>
              </div>
              
              {/* Neon Line Right */}
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#4F8CFF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
