import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Globe, Code2, Smartphone, Cpu, Users, BarChart3 } from "lucide-react";

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceItem> = ({ icon, title, description }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    // Ignore tilt on touch/mobile devices
    if (!window.matchMedia("(hover: hover)").matches) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Mouse position relative to the card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalized rotation angles (max 10 degrees)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (centerY - y) / 12; 
    const rotateY = (x - centerX) / 12;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transition: "transform 0.15s ease-out, border-color 0.3s ease",
        transformStyle: "preserve-3d",
      }}
      className="relative flex flex-col p-8 rounded-3xl glass-panel group cursor-pointer border border-white/5 hover:border-brandCyan/30 overflow-hidden select-none"
    >
      {/* Dynamic Cursor-Tracking Glow Effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: "radial-gradient(350px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(0, 240, 255, 0.1), transparent 80%)",
        }}
      />

      {/* Glow highlight spot behind icon */}
      <div className="absolute w-24 h-24 rounded-full bg-brandBlue/10 blur-2xl top-10 left-10 -z-10 group-hover:bg-brandCyan/15 transition-colors duration-500" />

      {/* Card Content (3D Translated) */}
      <div 
        style={{ transform: "translateZ(30px)" }}
        className="flex flex-col h-full"
      >
        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-brandCyan group-hover:text-white group-hover:bg-brandBlue group-hover:border-brandBlue shadow-[0_0_10px_rgba(0,240,255,0.05)] group-hover:shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all duration-500">
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold tracking-tight text-white mb-3 group-hover:text-brandCyan transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-400 font-light leading-relaxed mb-0 flex-grow">
          {description}
        </p>
      </div>
    </div>
  );
};

export const Services: React.FC = () => {
  const serviceList = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Web Development",
      description: "We build premium web platforms, dynamic marketing sites, and progressive web applications that captivate audiences and drive conversions.",
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Software Development",
      description: "Scale your operations with robust, secure, custom-tailored enterprise software systems designed to solve your unique business challenges.",
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "App Development",
      description: "Native and cross-platform mobile apps for iOS and Android built with sleek interfaces, frictionless performance, and premium animations.",
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "AI Automation",
      description: "Integrate next-gen Artificial Intelligence, LLM APIs, custom agents, and machine learning models to automate intelligence workflows.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "CRM Development",
      description: "Custom customer relationship management dashboards tailored to track leads, pipeline performance, sales data, and client lifecycles.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Business Process Automation",
      description: "Eliminate repetitive tasks and streamline workflows through API integrations, RPA bots, and automated operations pipelines.",
    },
  ];

  return (
    <section id="services" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background glow meshes */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-brandBlue/5 blur-[120px] top-[20%] right-[-100px] pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-brandCyan/5 blur-[120px] bottom-[20%] left-[-100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-xs font-bold tracking-widest uppercase text-brandCyan mb-3"
          >
            Core Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
          >
            Solutions Engineered <br />
            For <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandCyan to-brandBlue">High-Growth Impact</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-slate-400 font-light max-w-2xl leading-relaxed"
          >
            We align design excellence with technical precision. Explore our range of capabilities created to push your business toward its peak.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 tilt-card-container">
          {serviceList.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: idx * 0.05, ease: "easeOut" }}
            >
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
