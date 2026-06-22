import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Loader2, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';

export default function Contact() {
  const [formState, setFormState] = useState('idle'); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  return (
    <section className="py-24 relative overflow-hidden" id="contact">
      {/* Background Aurora */}
      <div className="absolute bottom-0 left-1/4 w-[800px] h-[500px] bg-[#00E5FF]/10 rounded-[100%] blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#4F8CFF]/10 rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-space font-bold mb-4">
            INITIATE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F8CFF] to-[#00E5FF]">CONTACT</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#4F8CFF] to-transparent rounded-full mx-auto" />
          <p className="text-gray-400 mt-6 max-w-xl mx-auto font-light">Open for collaborations, interesting projects, and discussions on how AI can transform your product.</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-5xl mx-auto">
          {/* Socials / Direct Contact */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/3 space-y-6"
          >
            <div className="glass-card p-8 rounded-3xl border border-white/5 h-full flex flex-col justify-center space-y-8">
              <a href="mailto:hero2zero786@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#00E5FF]/50 transition-colors">
                  <Mail className="w-5 h-5 text-gray-400 group-hover:text-[#00E5FF] transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-space">Email</p>
                  <p className="text-gray-200 group-hover:text-white transition-colors">hero2zero786@gmail.com</p>
                </div>
              </a>
              
              <a href="https://github.com/LogicLoop0803" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#00E5FF]/50 transition-colors">
                  <GithubIcon className="w-5 h-5 text-gray-400 group-hover:text-[#00E5FF] transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-space">GitHub</p>
                  <p className="text-gray-200 group-hover:text-white transition-colors">LogicLoop0803</p>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/mohd-mustafa-b45270365/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#00E5FF]/50 transition-colors">
                  <LinkedinIcon className="w-5 h-5 text-gray-400 group-hover:text-[#00E5FF] transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-space">LinkedIn</p>
                  <p className="text-gray-200 group-hover:text-white transition-colors">Mohd Mustafa</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-2/3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#4F8CFF]/5 to-[#00E5FF]/5 pointer-events-none" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-xs font-space tracking-wider text-gray-400 uppercase ml-1">Name</label>
                  <input required type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#4F8CFF] transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-space tracking-wider text-gray-400 uppercase ml-1">Email</label>
                  <input required type="email" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#4F8CFF] transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="space-y-2 mb-8 relative z-10">
                <label className="text-xs font-space tracking-wider text-gray-400 uppercase ml-1">Message</label>
                <textarea required rows="5" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#4F8CFF] transition-colors resize-none" placeholder="Let's build something amazing..." />
              </div>

              <button 
                type="submit" 
                disabled={formState !== 'idle'}
                className="w-full relative group px-6 py-4 bg-[#4F8CFF]/10 border border-[#4F8CFF]/50 rounded-xl overflow-hidden flex items-center justify-center gap-2 hover:bg-[#4F8CFF]/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <span className="absolute inset-0 w-0 bg-gradient-to-r from-[#4F8CFF]/40 to-transparent group-hover:w-full transition-all duration-500 ease-out" />
                
                {formState === 'idle' && (
                  <>
                    <span className="relative font-space font-semibold tracking-wider text-white">Transmit Message</span>
                    <Send className="relative w-4 h-4 text-[#00E5FF] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
                {formState === 'submitting' && (
                  <Loader2 className="relative w-5 h-5 text-white animate-spin" />
                )}
                {formState === 'success' && (
                  <>
                    <CheckCircle2 className="relative w-5 h-5 text-green-400" />
                    <span className="relative font-space font-semibold tracking-wider text-green-400">Transmitted Successfully</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
