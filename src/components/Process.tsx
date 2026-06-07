import React from "react";
import { motion } from "framer-motion";
import { FileSearch, Layers, Code, CheckSquare, Rocket } from "lucide-react";

interface StepItem {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ProcessStep: React.FC<StepItem & { index: number }> = ({ number, icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 mb-16 last:mb-0 w-full"
    >
      {/* 1. Step Indicator Bubble */}
      <div className="flex-shrink-0 flex items-center justify-center z-10">
        <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-white/10 flex flex-col items-center justify-center text-brandCyan shadow-[0_0_15px_rgba(0,240,255,0.05)] relative group-hover:border-brandCyan/40 transition-colors duration-300">
          <div className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-brandBlue text-[10px] font-bold text-white flex items-center justify-center border border-slate-950 shadow-md">
            {number}
          </div>
          {icon}
        </div>
      </div>

      {/* 2. Step Details (Card) */}
      <div className="flex-grow p-6 md:p-8 rounded-3xl glass-panel border border-white/5 relative glass-panel-hover max-w-3xl w-full">
        {/* Glowing background hint */}
        <div className="absolute w-24 h-24 rounded-full bg-brandCyan/5 blur-xl bottom-4 right-4 pointer-events-none" />

        <h3 className="text-xl font-bold tracking-tight text-white mb-2 group-hover:text-brandCyan transition-colors">
          {title}
        </h3>
        <p className="text-sm text-slate-400 font-light leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export const Process: React.FC = () => {
  const steps = [
    {
      number: "01",
      icon: <FileSearch className="w-6 h-6" />,
      title: "Requirement Analysis",
      description: "We deep-dive into your business needs, project objectives, tech stack preferences, and scaling requirements to outline a robust scope of work, technical specifications, and milestones.",
    },
    {
      number: "02",
      icon: <Layers className="w-6 h-6" />,
      title: "Design & Planning",
      description: "Our UI/UX specialists craft high-fidelity interactive mockups and maps of system architecture, databases, and APIs. We establish the complete product roadmap before writing code.",
    },
    {
      number: "03",
      icon: <Code className="w-6 h-6" />,
      title: "Development",
      description: "Our engineers build the application using modern React, scalable databases, and cloud architectures. We write testable, highly performant code according to best industry practices.",
    },
    {
      number: "04",
      icon: <CheckSquare className="w-6 h-6" />,
      title: "Testing",
      description: "We execute strict QA pipelines: automated unit tests, manual compatibility sweeps across target screens, network load testing, and security checks to ensure zero-bug performance.",
    },
    {
      number: "05",
      icon: <Rocket className="w-6 h-6" />,
      title: "Launch & Support",
      description: "We deploy to production servers, configure DNS and SSL layers, optimize content delivery networks, and transition into continuous post-launch support and performance updates.",
    },
  ];

  return (
    <section id="process" className="relative py-24 bg-slate-950 overflow-hidden border-t border-white/5">
      {/* Background visual indicators */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-brandBlue/5 blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="text-xs font-bold tracking-widest uppercase text-brandCyan mb-3">
            Workflow Methodology
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            Our Proven Path <br />
            To <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandCyan to-brandBlue">Peak Performance</span>
          </h2>
          <p className="text-slate-400 font-light max-w-xl mx-auto leading-relaxed text-sm sm:text-base">
            From initial planning to deployment, we follow a rigorous, structured engineering process to deliver premium products.
          </p>
        </div>

        {/* Steps Timeline Container */}
        <div className="relative max-w-4xl mx-auto mt-16 pl-8 md:pl-24">
          
          {/* Vertical Connecting Line */}
          <div className="absolute left-[31px] md:left-[31px] top-8 bottom-8 w-[1px] bg-slate-800 pointer-events-none" />
          
          {/* Active scroll-triggered timeline bar */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 2.0, ease: "easeInOut" }}
            className="absolute left-[31px] md:left-[31px] top-8 w-[1px] bg-gradient-to-b from-brandCyan to-brandBlue origin-top pointer-events-none shadow-[0_0_8px_#00F0FF]"
          />

          {/* Steps */}
          <div className="flex flex-col">
            {steps.map((step, index) => (
              <ProcessStep key={index} {...step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
