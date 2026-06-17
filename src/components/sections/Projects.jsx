import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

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

  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={`flex flex-col lg:flex-row gap-8 items-center ${isEven ? '' : 'lg:flex-row-reverse'} mb-32`}
    >
      {/* Image Preview with 3D Tilt */}
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="w-full lg:w-3/5 aspect-video relative rounded-2xl overflow-hidden glass-card group cursor-crosshair border border-white/5 hover:border-[#4F8CFF]/50 transition-colors duration-500"
      >
        <div className="absolute inset-0 bg-[#050505]/40 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
        <motion.img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000 ease-out"
        />
        {/* Glow behind image on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80 z-20 pointer-events-none" />
      </motion.div>

      {/* Project Details */}
      <div className={`w-full lg:w-2/5 flex flex-col ${isEven ? 'lg:items-start' : 'lg:items-end text-right'}`}>
        <h3 className="text-3xl font-space font-bold text-white mb-2 group-hover:text-[#00E5FF] transition-colors cursor-default">{project.title}</h3>
        
        <div className={`bg-[#050505]/60 border border-white/10 rounded-xl p-6 glass-card backdrop-blur-xl relative z-30 mb-6 mt-4 ${isEven ? 'lg:-ml-12 lg:mr-0' : 'lg:ml-0 lg:-mr-12'}`}>
          <p className="text-gray-300 leading-relaxed text-left">{project.description}</p>
        </div>
        
        <div className={`flex flex-wrap gap-2 mb-6 ${isEven ? '' : 'justify-end'}`}>
          {project.tech.map((t, i) => (
            <span key={i} className="text-xs font-space tracking-wider text-[#00E5FF] bg-[#00E5FF]/10 px-3 py-1 rounded-full border border-[#00E5FF]/20">
              {t}
            </span>
          ))}
        </div>

        <ul className={`space-y-2 mb-8 ${isEven ? '' : 'text-right'}`}>
          {project.features.map((f, i) => (
            <li key={i} className={`flex items-center gap-2 text-gray-400 text-sm ${isEven ? '' : 'justify-end flex-row-reverse'}`}>
              <CheckCircle2 className="w-4 h-4 text-[#4F8CFF]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className={`flex gap-4 ${isEven ? '' : 'justify-end'}`}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-2.5 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors cursor-pointer">
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-2.5 border border-white/20 text-white rounded-lg hover:bg-white/10 transition-colors group cursor-pointer">
              <span>Live Demo</span>
              <ExternalLink className="w-4 h-4 text-[#00E5FF] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  const projects = [
    {
      title: "NASA Mission Explorer",
      description: "Interactive space exploration application leveraging NASA public APIs to provide real-time data and stunning visualizations of space missions.",
      tech: ["React", "JavaScript", "Tailwind CSS", "REST APIs"],
      features: ["Mission Visualization", "Space Data Exploration", "Dynamic Filtering", "Responsive Design"],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000",
      github: "https://github.com/LogicLoop0803/NASA-Mission-Explorer",
      demo: "https://nasa-explorer-eta-three.vercel.app/"
    },
    {
      title: "Hostel Inventory & Resource Management",
      description: "A comprehensive system designed for tracking and auditing institutional assets, providing automated organization and audit support workflows.",
      tech: ["Python", "Django", "Component Arch"],
      features: ["Asset Tracking", "Inventory Management", "Automated Organization", "Audit Support"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000",
      github: "https://github.com/LogicLoop0803/Hostel_inventory",
      demo: null
    },
    {
      title: "Automated Invoice Generator",
      description: "An advanced invoice generation system with real-time calculations, automated billing, and seamless printable exports for businesses.",
      tech: ["JavaScript", "HTML5", "CSS3"],
      features: ["Automated Billing", "Live Calculations", "Printable Exports", "Responsive UI"],
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2000",
      github: "https://github.com/LogicLoop0803/Invoice-Generator",
      demo: "https://pranav00076.github.io/Invoice-Generator/"
    },
    {
      title: "Nike E-Commerce Platform",
      description: "A highly polished, modern e-commerce frontend inspired by Nike. Focuses on premium product showcases and smooth UI interactions.",
      tech: ["React", "Tailwind CSS"],
      features: ["Responsive Storefront", "Component Architecture", "Product Showcase", "Smooth UI"],
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2000",
      github: "https://github.com/LogicLoop0803/NIKE-WEBSITE-GROUP-PROJECT-",
      demo: "https://nike-clone-website-kappa.vercel.app/"
    },
    {
      title: "Todo App (Task Orchestration)",
      description: "A modern task coordination application focused on maximizing productivity through intuitive state management and workflow organization.",
      tech: ["React", "Tailwind CSS", "Vercel"],
      features: ["Task Management", "State Management", "Productivity Tools", "Vercel Deployment"],
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=2000",
      github: "https://github.com/LogicLoop0803/Todo-App",
      demo: "https://todo-app-lemon-six-29.vercel.app/"
    }
  ];

  return (
    <section className="py-24 relative" id="projects">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-space font-bold mb-4">
            FEATURED <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F8CFF] to-[#00E5FF]">PROJECTS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#4F8CFF] to-transparent rounded-full" />
        </motion.div>

        <div className="flex flex-col">
          {projects.map((proj, index) => (
            <ProjectCard key={index} project={proj} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
