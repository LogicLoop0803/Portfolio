import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Skills() {
  const categories = [
    {
      id: "ai",
      title: "AI & Automation",
      skills: [
        { name: "Generative AI", desc: "LLMs, Transformers, Diffusion" },
        { name: "OpenAI API", desc: "GPT-4 integration, Embeddings" },
        { name: "Prompt Engineering", desc: "Zero-shot, Few-shot, Chain-of-Thought" },
        { name: "LangChain", desc: "Agents, Memory, RAG pipelines" }
      ]
    },
    {
      id: "core",
      title: "Core Programming",
      skills: [
        { name: "Python", desc: "Data processing, ML, Backend" },
        { name: "JavaScript", desc: "ES6+, Async, DOM manipulation" },
        { name: "TypeScript", desc: "Type-safe robust applications" }
      ]
    },
    {
      id: "web",
      title: "Web Development",
      skills: [
        { name: "React", desc: "Hooks, Context, Components" },
        { name: "Tailwind CSS", desc: "Utility-first styling, Animations" },
        { name: "HTML5 / CSS3", desc: "Semantic markup, Layouts" },
        { name: "Context API", desc: "Global state management" }
      ]
    },
    {
      id: "tools",
      title: "Tools & DevOps",
      skills: [
        { name: "Git", desc: "Version control" },
        { name: "GitHub", desc: "Actions, CI/CD, Collaboration" },
        { name: "VS Code", desc: "Extensions, Debugging" }
      ]
    },
    {
      id: "design",
      title: "Design & UI/UX",
      skills: [
        { name: "Figma", desc: "Prototyping, Component libraries" },
        { name: "Wireframing", desc: "User flows, Mockups" },
        { name: "Graphic Design", desc: "Visuals, Typography" },
        { name: "Design Systems", desc: "Tokens, Reusability" }
      ]
    }
  ];

  const [activeCategory, setActiveCategory] = useState(categories[0].id);

  return (
    <section className="py-24 relative" id="skills">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,140,255,0.05)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-space font-bold mb-4">
            SKILL <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F8CFF] to-[#00E5FF]">ECOSYSTEM</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">An interactive view of my technical proficiencies.</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start">
          {/* Category Selector */}
          <div className="w-full lg:w-1/3 flex flex-col gap-3">
            {categories.map((cat, i) => (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => setActiveCategory(cat.id)}
                className={`w-full text-left px-6 py-4 rounded-xl border transition-all duration-300 font-space tracking-wide cursor-pointer ${
                  activeCategory === cat.id 
                    ? "bg-[#4F8CFF]/20 border-[#00E5FF] neon-text" 
                    : "glass-card hover:bg-white/5 border-transparent text-gray-400"
                }`}
              >
                {cat.title}
              </motion.button>
            ))}
          </div>

          {/* Skill Bubbles */}
          <div className="w-full lg:w-2/3 relative min-h-[400px] flex items-center justify-center p-8 glass-card rounded-3xl border border-white/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                transition={{ duration: 0.4 }}
                className="flex flex-wrap justify-center gap-6"
              >
                {categories.find(c => c.id === activeCategory)?.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 100 }}
                    whileHover={{ scale: 1.05, zIndex: 10 }}
                    className="relative group cursor-pointer"
                  >
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full glass-card border border-white/10 flex flex-col items-center justify-center p-4 text-center transition-all duration-300 hover:border-[#00E5FF] hover:shadow-[0_0_30px_rgba(0,229,255,0.3)] hover:bg-[#4F8CFF]/10">
                      <h4 className="font-space font-semibold text-white group-hover:neon-text mb-2 text-sm md:text-base">{skill.name}</h4>
                      <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                        <p className="text-[10px] md:text-xs text-gray-300 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                          {skill.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
