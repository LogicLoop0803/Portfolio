import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function HolographicCard() {
  const ref = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="relative h-96 w-72 rounded-2xl glass-card neon-border flex flex-col items-center justify-center overflow-hidden cursor-crosshair"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#4F8CFF]/10 to-[#00E5FF]/20 z-0 pointer-events-none"
      />
      
      <motion.div 
        style={{ transform: "translateZ(75px)" }}
        className="z-10 text-center pointer-events-none"
      >
        <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-[#4F8CFF] to-[#00E5FF] p-1 mb-6 shadow-[0_0_30px_rgba(0,229,255,0.3)]">
          <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center overflow-hidden relative">
             <div className="absolute inset-0 bg-[url('https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=transparent')] bg-cover bg-center opacity-80 mix-blend-screen" />
          </div>
        </div>
        <h3 className="font-space text-xl font-bold tracking-wider text-white">MM</h3>
        <p className="text-sm text-[#4F8CFF] tracking-widest mt-2 uppercase text-xs">AI Engineer</p>
      </motion.div>
      
      {/* Holographic scanning lines effect */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,229,255,0.05)_50%)] bg-[length:100%_4px] z-20 pointer-events-none" />
    </motion.div>
  );
}
