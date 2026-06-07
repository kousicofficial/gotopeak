import React from "react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    "Web Development",
    "Software Development",
    "App Development",
    "AI Automation",
    "CRM Development",
    "Business Process Automation",
  ];

  const quickLinks = [
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#why-choose-us" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Process", href: "#process" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative bg-slate-950 pt-20 pb-10 overflow-hidden border-t border-white/5">
      {/* Background glow highlights */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-brandBlue/5 blur-[100px] bottom-0 left-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* Logo brand & text (colspan 5) */}
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-white/10 flex-shrink-0">
                <img
                  src="/assets/logo.jpeg"
                  alt="GotoPeak Logo"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-bold tracking-tight text-white">
                  GotoPeak
                </span>
                <span className="text-[10px] tracking-widest text-brandCyan uppercase font-medium -mt-1">
                  Technologies
                </span>
              </div>
            </a>
            
            <p className="text-slate-400 font-light text-sm leading-relaxed max-w-sm mt-2">
              GotoPeak Technologies is a premier software engineering firm. We design and build world-class websites, mobile apps, custom software, and AI-powered automation platforms that take high-growth businesses to the peak.
            </p>
          </div>

          {/* Quick links (colspan 2) */}
          <div className="lg:col-span-2 flex flex-col items-start gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Company</h4>
            <div className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-slate-400 hover:text-brandCyan transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Services list (colspan 3) */}
          <div className="lg:col-span-3 flex flex-col items-start gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Services</h4>
            <div className="flex flex-col gap-2.5">
              {services.map((service) => (
                <a
                  key={service}
                  href="#services"
                  className="text-sm text-slate-400 hover:text-brandCyan transition-colors"
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details (colspan 2) */}
          <div className="lg:col-span-2 flex flex-col items-start gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col text-sm">
                <span className="text-slate-500 font-medium uppercase text-[10px] tracking-wider">Call Us</span>
                <a href="tel:+918778589938" className="text-slate-300 hover:text-brandCyan transition-colors mt-0.5">8778589938</a>
              </div>
              <div className="flex flex-col text-sm">
                <span className="text-slate-500 font-medium uppercase text-[10px] tracking-wider">Email Us</span>
                <a href="mailto:gotopeaktechnologies@gmail.com" className="text-slate-300 hover:text-brandCyan transition-colors mt-0.5 truncate max-w-[180px]">gotopeaktechnologies@gmail.com</a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <span className="text-xs text-slate-500 font-light">
            &copy; {currentYear} GotoPeak Technologies. All rights reserved.
          </span>
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-brandCyan transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brandCyan transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
