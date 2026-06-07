import React from "react";
import { motion } from "framer-motion";
import { Zap, Paintbrush, Target, Activity, HeartHandshake } from "lucide-react";

interface TimelineItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ icon, title, description, index }) => {
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between mb-16 md:mb-24 last:mb-0 w-full pl-12 md:pl-0">
      {/* 1. Left side (Content for even index, empty for odd in desktop) */}
      <div className={`w-full md:w-[45%] flex ${isEven ? "md:justify-end md:text-right text-left justify-start" : "justify-start text-left md:order-2"}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="p-6 md:p-8 rounded-3xl glass-panel glass-panel-hover border border-white/5 relative max-w-lg w-full"
        >
          {/* Subtle Accent Glow */}
          <div className="absolute w-20 h-20 rounded-full bg-brandBlue/5 blur-xl top-4 right-4 pointer-events-none" />

          {/* Mobile Icon (Header inline) */}
          <div className="flex md:hidden items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-brandBlue/10 border border-brandBlue/30 text-brandCyan flex items-center justify-center flex-shrink-0">
              {icon}
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
          </div>

          {/* Desktop Title & Icon */}
          <div className={`hidden md:flex items-center gap-4 mb-4 ${isEven ? "flex-row-reverse" : "flex-row"}`}>
            <div className="w-12 h-12 rounded-xl bg-brandBlue/10 border border-brandBlue/20 text-brandCyan flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(0,102,255,0.15)]">
              {icon}
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
          </div>

          <p className="text-sm text-slate-400 font-light leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>

      {/* 2. Middle Central Pulse / Timeline Node */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10 top-0 md:top-1/2 -translate-y-1/2 md:order-1">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-10 h-10 rounded-full bg-slate-950 border-2 border-brandCyan flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.4)]"
        >
          <div className="w-3.5 h-3.5 rounded-full bg-brandBlue animate-pulse" />
        </motion.div>
      </div>

      {/* 3. Right side (Empty spacing for even index, content for odd in desktop) */}
      <div className="hidden md:block w-[45%]" />
    </div>
  );
};

export const WhyChooseUs: React.FC = () => {
  const points = [
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Fast Delivery",
      description: "Time to market is critical. We use robust modular workflows, modern agile practices, and rapid sprints to deliver your product on schedule without sacrificing engineering standards.",
    },
    {
      icon: <Paintbrush className="w-5 h-5" />,
      title: "Premium UI/UX",
      description: "First impressions are lasting. Our team designs highly interactive, responsive, and aesthetically striking interfaces with smooth micro-animations that represent your premium brand values.",
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Business Focused",
      description: "We don't just write code. We align technical design with your business goals, target ROI metrics, customer conversion pipelines, and scale strategy, ensuring your software drives real growth.",
    },
    {
      icon: <Activity className="w-5 h-5" />,
      title: "Scalable Solutions",
      description: "Built for tomorrow. Our systems use modular architectures, cloud serverless structures, database optimization patterns, and clean codebases that scale smoothly as your operations double.",
    },
    {
      icon: <HeartHandshake className="w-5 h-5" />,
      title: "Ongoing Support",
      description: "A partnership, not a transaction. We offer SLA support agreements, continuous server monitoring, analytics monitoring, optimization updates, and responsive support whenever you need it.",
    },
  ];

  return (
    <section id="why-choose-us" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Grid Overlay background */}
      <div className="absolute inset-0 grid-bg-overlay opacity-20 pointer-events-none" />

      {/* Glowing Accents */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-brandBlue/5 blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-widest uppercase text-brandCyan mb-3"
          >
            Why Choose Us
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
          >
            Engineering Excellence <br />
            Designed For <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandCyan to-brandBlue">Your Success</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 font-light max-w-xl mx-auto leading-relaxed text-sm sm:text-base"
          >
            We blend top-tier interface aesthetics with reliable engineering systems to elevate your digital operations.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto mt-12 md:mt-20 px-4">
          
          {/* Vertical Connecting Progress Bar */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-brandBlue/20 via-brandCyan/20 to-brandBlue/20 -translate-x-1/2 pointer-events-none" />
          
          {/* Scrolling active progress bar indicator */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
            className="absolute left-4 md:left-1/2 top-4 w-[2px] bg-gradient-to-b from-brandCyan via-brandBlue to-brandCyan -translate-x-1/2 origin-top pointer-events-none shadow-[0_0_10px_#00F0FF]"
          />

          {/* Timeline Items */}
          <div className="flex flex-col">
            {points.map((point, index) => (
              <TimelineItem key={index} {...point} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
