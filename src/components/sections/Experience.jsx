import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, BookOpen } from 'lucide-react';

export default function Experience() {
  return (
    <section className="py-24 relative" id="experience">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-space font-bold mb-4">
            EXPERIENCE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F8CFF] to-[#00E5FF]">TIMELINE</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#4F8CFF] to-transparent rounded-full mx-auto" />
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#4F8CFF] via-[#00E5FF] to-transparent opacity-30 transform md:-translate-x-1/2" />

          {/* Timeline Item */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative pl-20 md:pl-0 w-full flex flex-col md:flex-row md:items-center justify-between group"
          >
            {/* Center Node */}
            <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-[#050505] border-2 border-[#00E5FF] shadow-[0_0_15px_#00E5FF] transform -translate-x-1/2 mt-6 md:mt-0 z-20 group-hover:scale-150 transition-transform duration-300" />
            
            {/* Left Side (Empty on mobile) */}
            <div className="hidden md:block w-[45%] text-right pr-12">
              <h3 className="text-2xl font-space font-bold text-white mb-2">Newtown School of Technology</h3>
              <p className="text-[#4F8CFF] font-medium">(ADYPU)</p>
            </div>

            {/* Right Side / Content */}
            <div className="md:w-[45%] w-full md:pl-12">
              <div className="glass-card p-8 rounded-2xl border border-white/10 group-hover:border-[#00E5FF]/50 transition-colors duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4F8CFF]/5 to-[#00E5FF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                {/* Mobile Title */}
                <div className="md:hidden mb-4">
                  <h3 className="text-xl font-space font-bold text-white">Newtown School of Technology</h3>
                  <p className="text-[#4F8CFF] text-sm">(ADYPU)</p>
                </div>

                <div className="flex items-center gap-3 text-[#00E5FF] mb-4">
                  <GraduationCap className="w-5 h-5" />
                  <h4 className="font-space font-semibold tracking-wide text-white">Bachelor of Technology</h4>
                </div>
                
                <p className="text-gray-300 mb-6">Computer Science & Engineering (AI/ML)</p>
                
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
                  <Calendar className="w-4 h-4" />
                  <span>Expected Graduation: June 2027</span>
                </div>

                <div className="border-t border-white/10 pt-4 mt-4">
                  <div className="flex items-center gap-2 text-sm text-[#4F8CFF] mb-3">
                    <BookOpen className="w-4 h-4" />
                    <span>Relevant Coursework:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Data Structures", "Algorithms", "Database Systems", "Machine Learning", "Web Development"].map((course, i) => (
                      <span key={i} className="text-xs font-medium text-gray-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
