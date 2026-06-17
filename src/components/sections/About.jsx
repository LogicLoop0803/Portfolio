import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Layout, Globe } from 'lucide-react';

export default function About() {
  const metrics = [
    { label: "Years Learning", value: "3+", icon: <Code2 /> },
    { label: "Projects Built", value: "15+", icon: <Layout /> },
    { label: "Technologies", value: "20+", icon: <Cpu /> },
    { label: "Domains Explored", value: "4+", icon: <Globe /> }
  ];

  return (
    <section className="py-24 relative" id="about">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-space font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F8CFF] to-[#00E5FF]">ABOUT</span> ME
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#4F8CFF] to-transparent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Timeline / Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-gray-300 text-lg leading-relaxed relative pl-6 border-l border-white/10"
          >
            <div className="absolute top-0 left-[-5px] w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
            <div className="absolute bottom-0 left-[-5px] w-2 h-2 rounded-full bg-[#4F8CFF] shadow-[0_0_10px_#4F8CFF]" />
            
            <p>
              I am a forward-thinking <span className="text-white font-medium">Computer Science and Engineering</span> student specializing in <span className="text-[#00E5FF]">Artificial Intelligence and Machine Learning</span>.
            </p>
            <p>
              My passion lies at the intersection of intelligent systems and beautiful user interfaces. I build digital experiences that are not only functionally robust but also visually spectacular.
            </p>
            
            <div className="pt-6">
              <h3 className="font-space text-white text-xl mb-4">Passionate about:</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["AI Systems", "Full Stack Development", "UI/UX Design", "Product Engineering", "Automation Workflows"].map((item, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4F8CFF]" />
                    <span className="text-sm font-space tracking-wide">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Metric Cards */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {metrics.map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card p-6 rounded-2xl border border-white/5 relative group overflow-hidden cursor-default"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#4F8CFF]/0 to-[#00E5FF]/0 group-hover:from-[#4F8CFF]/10 group-hover:to-[#00E5FF]/10 transition-colors duration-500" />
                <div className="text-[#4F8CFF] mb-4 group-hover:scale-110 transition-transform duration-300">
                  {metric.icon}
                </div>
                <div className="text-3xl font-space font-bold text-white mb-1 group-hover:neon-text transition-all duration-300">
                  {metric.value}
                </div>
                <div className="text-xs tracking-widest text-gray-400 uppercase">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
