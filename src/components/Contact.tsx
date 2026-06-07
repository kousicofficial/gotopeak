import React from "react";
import { Phone, Mail } from "lucide-react";
import { motion as m } from "framer-motion";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 bg-slate-950 overflow-hidden border-t border-white/5">
      {/* Background radial spotlights */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-brandBlue/5 blur-[120px] top-1/2 left-[-150px] pointer-events-none" />
      <div className="absolute w-[600px] h-[600px] rounded-full bg-brandCyan/5 blur-[120px] bottom-[-150px] right-[-150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold tracking-widest uppercase text-brandCyan mb-3">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            Let's Engineer Something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandCyan to-brandBlue">Exceptional Together</span>
          </h2>
          <p className="text-slate-400 font-light max-w-xl mx-auto leading-relaxed">
            Have a project in mind or want to automate your business operations? Reach out to us directly through any of the channels below.
          </p>
        </div>

        {/* Contact Layout Grid (3-column layout) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full items-stretch">
          
          {/* Phone Card */}
          <m.a
            href="tel:+918778589938"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center text-center p-8 rounded-3xl glass-panel glass-panel-hover border border-white/5 group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-brandBlue/10 border border-brandBlue/20 text-brandCyan flex items-center justify-center mb-6 group-hover:bg-brandBlue group-hover:border-brandBlue group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(0,102,255,0.15)]">
              <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Call Us Directly</span>
            <span className="text-lg font-bold text-white group-hover:text-brandCyan transition-colors">+91 8778589938</span>
          </m.a>

          {/* Email Card */}
          <m.a
            href="mailto:gotopeaktechnologies@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="flex flex-col items-center text-center p-8 rounded-3xl glass-panel glass-panel-hover border border-white/5 group cursor-pointer overflow-hidden"
          >
            <div className="w-14 h-14 rounded-2xl bg-brandBlue/10 border border-brandBlue/20 text-brandCyan flex items-center justify-center mb-6 group-hover:bg-brandBlue group-hover:border-brandBlue group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(0,102,255,0.15)]">
              <Mail className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Email Address</span>
            <span className="text-base sm:text-lg font-bold text-white group-hover:text-brandCyan transition-colors truncate max-w-full">gotopeaktechnologies@gmail.com</span>
          </m.a>

          {/* Instagram Social Card */}
          <m.a
            href="https://wa.me/918778589938"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col items-center text-center p-8 rounded-3xl glass-panel glass-panel-hover border border-white/5 group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-brandBlue/10 border border-brandBlue/20 text-brandCyan flex items-center justify-center mb-6 group-hover:bg-brandBlue group-hover:border-brandBlue group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(0,102,255,0.15)]">
              <InstagramIcon className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Instagram Handle</span>
            <span className="text-base sm:text-lg font-bold text-white group-hover:text-brandCyan transition-colors">@gotopeaktechnologies</span>
          </m.a>

        </div>
      </div>
    </section>
  );
};
