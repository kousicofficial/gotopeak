import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectItem {
  title: string;
  category: string;
  image: string;
  description: string;
  tags: string[];
}

const ProjectCard: React.FC<ProjectItem> = ({ title, category, image, description, tags }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="group relative rounded-3xl overflow-hidden glass-panel border border-white/5 flex flex-col h-full hover:border-brandCyan/20 transition-all duration-500"
    >
      {/* Project Image Container */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        {/* Dark to transparent vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        {/* Category tag */}
        <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-950 bg-brandCyan shadow-[0_0_10px_#00F0FF]">
          {category}
        </span>
      </div>

      {/* Project Details */}
      <div className="p-8 flex flex-col flex-grow">
        {/* Title & Arrow Link */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-brandCyan transition-colors duration-300">
            {title}
          </h3>
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:bg-brandBlue group-hover:border-brandBlue transition-all duration-300 flex-shrink-0">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-400 font-light leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const Portfolio: React.FC = () => {
  const projects = [
    {
      title: "Apeiron SaaS Platform",
      category: "Web & SaaS Development",
      image: "/assets/portfolio-saas.png",
      description: "An advanced cloud-based analytics dashboard designed for enterprise operations. Features real-time telemetry streams, complex database structures, and high-performance charting systems.",
      tags: ["React", "TypeScript", "Node.js", "Tailwind CSS"],
    },
    {
      title: "Zenith Crypto Wallet App",
      category: "Mobile App Development",
      image: "/assets/portfolio-mobile.png",
      description: "A secure, biometric-enabled cryptocurrency cold wallet interface. Built with cross-platform frameworks, hardware security modules, and custom high-inertia financial charts.",
      tags: ["React Native", "Expo", "Web3", "Framer Motion"],
    },
    {
      title: "Synapse AI Visual Workflow",
      category: "AI & Automation",
      image: "/assets/portfolio-ai.png",
      description: "A futuristic visual playground mapping neural network node flows. Allows teams to drag-and-drop AI agents, API webhooks, and automated data processing steps.",
      tags: ["React Flow", "FastAPI", "OpenAI API", "Python"],
    },
  ];

  return (
    <section id="portfolio" className="relative py-24 bg-slate-950 overflow-hidden border-t border-white/5">
      {/* Background glow highlights */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-brandCyan/5 blur-[120px] top-1/2 left-[-150px] pointer-events-none" />
      <div className="absolute w-[600px] h-[600px] rounded-full bg-brandBlue/5 blur-[120px] bottom-[-200px] right-[-150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="text-xs font-bold tracking-widest uppercase text-brandCyan mb-3">
            Case Studies
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            Digital Products Built <br />
            To <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandCyan to-brandBlue">Command Authority</span>
          </h2>
          <p className="text-slate-400 font-light max-w-2xl leading-relaxed">
            We deliver state-of-the-art results for our global partners. Explore some of our latest software engineering and product design projects.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};
