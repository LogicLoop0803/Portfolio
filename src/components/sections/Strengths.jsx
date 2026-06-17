import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Code, BrainCircuit, Layers, Server, Users } from 'lucide-react';

export default function Strengths() {
  const strengths = [
    { title: "Creative Problem Solving", icon: <Lightbulb className="w-8 h-8" /> },
    { title: "Design-to-Code Execution", icon: <Code className="w-8 h-8" /> },
    { title: "AI Adaptability", icon: <BrainCircuit className="w-8 h-8" /> },
    { title: "Product Thinking", icon: <Layers className="w-8 h-8" /> },
    { title: "Full Stack Development", icon: <Server className="w-8 h-8" /> },
    { title: "Team Collaboration", icon: <Users className="w-8 h-8" /> }
  ];

  return (
    <section className="py-24 relative overflow-hidden" id="strengths">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4F8CFF]/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-space font-bold mb-4">
            CORE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F8CFF] to-[#00E5FF]">STRENGTHS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#4F8CFF] to-transparent rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {strengths.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 flex flex-col items-center text-center group cursor-default relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#4F8CFF]/20 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out pointer-events-none" />
              <div className="text-gray-400 group-hover:text-[#00E5FF] mb-4 transition-colors duration-300 relative z-10">
                {s.icon}
              </div>
              <h3 className="text-white font-space font-semibold text-sm md:text-lg relative z-10 group-hover:neon-text transition-all duration-300">
                {s.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
