import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail } from 'lucide-react';
import ParticleBackground from '../ui/ParticleBackground';
import HolographicCard from '../ui/HolographicCard';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden" id="hero">
      <ParticleBackground />
      
      {/* Subtle Aurora Gradient Background */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4F8CFF]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00E5FF]/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col space-y-6"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 w-fit glass-card">
              <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
              <span className="text-xs font-space tracking-widest text-[#4F8CFF] uppercase">System Online</span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-space font-bold leading-tight">
              MOHAMMAD <br/>
              <span className="neon-text text-transparent bg-clip-text bg-gradient-to-r from-[#4F8CFF] to-[#00E5FF]">MUSTAFA</span>
            </motion.h1>
            
            <motion.div variants={itemVariants} className="space-y-2">
              <h2 className="text-xl md:text-2xl text-gray-300 font-light tracking-wide">AI ENGINEER</h2>
              <h2 className="text-xl md:text-2xl text-gray-300 font-light tracking-wide">FULL-STACK PRODUCT DEVELOPER</h2>
            </motion.div>
            
            <motion.p variants={itemVariants} className="text-gray-400 max-w-lg leading-relaxed border-l-2 border-[#4F8CFF]/50 pl-4">
              Building intelligent products, beautiful interfaces, and scalable digital experiences.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="relative group px-6 py-3 bg-[#4F8CFF]/10 border border-[#4F8CFF]/50 rounded-lg overflow-hidden flex items-center gap-2 hover:bg-[#4F8CFF]/20 transition-all duration-300 cursor-pointer"
              >
                <span className="absolute inset-0 w-0 bg-gradient-to-r from-[#4F8CFF]/40 to-transparent group-hover:w-full transition-all duration-500 ease-out" />
                <span className="relative font-space text-sm tracking-wider">View Projects</span>
                <ArrowRight className="relative w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="relative group px-6 py-3 glass-card rounded-lg flex items-center gap-2 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                <span className="font-space text-sm tracking-wider text-gray-200">Resume</span>
                <Download className="w-4 h-4 text-[#00E5FF] group-hover:-translate-y-1 transition-transform" />
              </button>

              <a href="mailto:hero2zero786@gmail.com" className="p-3 glass-card rounded-lg hover:bg-white/10 transition-colors group cursor-pointer">
                 <Mail className="w-5 h-5 text-gray-300 group-hover:text-[#4F8CFF] transition-colors" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Holographic Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="hidden lg:flex justify-center items-center relative"
            style={{ perspective: "1000px" }}
          >
            <HolographicCard />
            
            {/* Floating Stats */}
            <FloatingStat delay={0} top="10%" left="0%" title="AI & Automation" value="98%" />
            <FloatingStat delay={0.2} top="80%" left="10%" title="Product Engineering" value="Pro" />
            <FloatingStat delay={0.4} top="20%" right="0%" title="Full Stack Dev" value="100%" />
            <FloatingStat delay={0.6} top="70%" right="-5%" title="UI/UX Design" value="Elite" />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

function FloatingStat({ top, left, right, bottom, title, value, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1 + delay }}
      className="absolute glass-card px-4 py-2 rounded-lg border border-white/10 flex items-center gap-3 backdrop-blur-md"
      style={{ top, left, right, bottom, zIndex: 30 }}
    >
      <div>
        <div className="text-[10px] text-gray-400 uppercase tracking-wider font-space">{title}</div>
        <div className="text-sm font-bold text-[#00E5FF]">{value}</div>
      </div>
    </motion.div>
  );
}
